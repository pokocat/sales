import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import {
  Users,
  CheckCircle,
  Clock,
  DollarSign,
  TrendingUp,
  UserPlus,
  Package,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Calendar,
  ChevronRight,
  ChevronLeft,
  Eye,
  CheckCheck,
  XCircle,
  Star,
  ShoppingBag,
  Filter,
  Search,
  MoreVertical,
  Building2,
  X,
  TrendingDown,
  Layers,
  Tag,
  Box,
  Image as ImageIcon,
  Truck,
  RotateCcw,
  BarChart3,
  Activity,
  Percent,
  Globe,
  Copy,
  QrCode,
  Bot,
  MessageSquare,
  Link2,
  Download,
  Sparkles,
  Smartphone,
  Layout,
  Palette,
  Maximize2,
  Send,
  Paperclip,
  Smile,
  LayoutList,
  LayoutGrid,
  MessagesSquare,
  Upload,
  FileText,
  Trash2,
  Loader2,
  File,
  GitCompare,
  CreditCard,
  Wallet,
  Receipt,
  CornerUpLeft,
  RefreshCw,
  Printer
} from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { SupplierCard } from './SupplierCard';
import { SupplierAuditWorkflow } from './SupplierAuditWorkflow';
import { SupplierProductsDetail } from './SupplierProductsDetail';
import { normalizePlatformSupplierRecords } from '../../data/platformSupplierContract';
import { getPlatformSupplierMetrics, getPlatformSuppliers, reviewPlatformSupplier, type PlatformSupplierMetrics } from '@aiopc/supply-workflow';
import type { PlatformSupplierRecord } from '@aiopc/supply-domain';

interface Product {
  id: string;
  name: string;
  articleNumber: string; // 货号
  supplierCode: string; // 供货商品编号
  image: string;
  price: number;
  stock: number;
  status: 'active' | 'inactive';
  category: string;
  sales: number;
  addedDate: string;
}

export interface Supplier {
  id: string;
  // Mini-program compatibility fields. API responses may provide these directly.
  supplierId?: string;
  name: string;
  companyName: string;
  shortName?: string; // 供应商简称
  contactPerson: string;
  contact?: string;
  phone: string;
  email: string;
  address: string;
  // Keep this aligned with the mini-program supplier lifecycle.
  status: 'pending' | 'approved' | 'rejected' | 'blacklist';
  auditStage?: 'referrer' | 'superior' | 'company';
  submittedDate: string;
  approvedDate?: string;
  referrer?: string;
  productCount: number;
  uploadCount?: number;
  supplyCount?: number;
  listedCount?: number;
  onSaleCount?: number;
  totalRevenue: number;
  rating: number;
  category: string;
  productType?: string; // 商品类型
  purchaseType?: string[]; // 进货类型 - 支持多选
  rejectionReason?: string; // 拒绝原因
  rejectedBy?: string; // 拒绝操作人
  rejectedAt?: string; // 拒绝时间
  // 微信信息
  wechatName?: string;
  wechatId?: string;
  wechatAvatar?: string;
  // 推荐人微信信息
  referrerWechatName?: string;
  referrerWechatId?: string;
  referrerWechatAvatar?: string;
  // 社交关系详细信息
  wechatAccounts?: { // 添加到的微信账号列表
    id: string;
    name: string;
    accountType: '个人微信' | '企业微信';
    addedDate: string;
    isFriend: boolean;
  }[];
  groupMemberships?: { // 所在群组列表
    groupId: string;
    groupName: string;
    joinedDate: string;
    qrCode?: string;
  }[];
  // 审核流程详细信息
  auditHistory?: {
    referrer?: {
      auditor: string;
      auditorAvatar: string;
      phone?: string;
      status: 'pending' | 'approved' | 'rejected';
      time?: string;
      pendingDays?: number;
    };
    superior?: {
      auditor: string;
      auditorAvatar: string;
      phone?: string;
      status: 'pending' | 'approved' | 'rejected';
      time?: string;
      pendingDays?: number;
    };
    company?: {
      auditor: string;
      auditorAvatar: string;
      phone?: string;
      status: 'pending' | 'approved' | 'rejected';
      time?: string;
      pendingDays?: number;
    };
  };
  // 申请版本（记录被拒绝后重新提交的次数）
  version?: number;
  // 版本历史记录
  versionHistory?: {
    version: number;
    submittedDate: string;
    data: {
      companyName: string;
      shortName?: string;
      contactPerson: string;
      phone: string;
      email: string;
      address: string;
      category: string;
      productType?: string;
      purchaseType?: string[]; // 支持多选
    };
    status: 'pending' | 'approved' | 'rejected';
    rejectionReason?: string;
    rejectedBy?: string;
    rejectedAt?: string;
  }[];
}

function toPcSupplier(record: PlatformSupplierRecord): Supplier {
  const auditStage = record.auditStage === '推荐人' || record.auditStage === '申请'
    ? 'referrer'
    : record.auditStage === '公司' || record.auditStage === '风控'
      ? 'company'
      : 'superior';
  const purchaseType = Array.isArray(record.purchaseType)
    ? record.purchaseType
    : record.purchaseType?.split(/[+、,，]/).filter(Boolean) ?? [];

  return {
    id: record.id,
    name: record.id,
    supplierId: record.id,
    companyName: record.companyName,
    shortName: record.shortName,
    contactPerson: record.contact,
    contact: record.contact,
    phone: record.phone,
    email: record.email,
    address: record.address,
    status: record.status,
    auditStage,
    submittedDate: record.submittedDate,
    approvedDate: record.approvedDate,
    referrer: record.referrerName,
    productCount: record.uploadCount ?? 0,
    uploadCount: record.uploadCount,
    supplyCount: record.supplyCount,
    listedCount: record.listedCount,
    onSaleCount: record.onSaleCount,
    totalRevenue: 0,
    rating: 0,
    category: record.category,
    productType: record.productType,
    purchaseType,
    rejectionReason: record.rejectReason,
    wechatName: record.wechatName,
    wechatId: record.wechatId,
    wechatAvatar: record.wechatAvatar,
    referrerWechatName: record.referrerName,
    referrerWechatId: record.referrerId,
    referrerWechatAvatar: record.referrerAvatar,
  };
}

export function UnifiedSupplierManagement() {
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected' | 'wechat' | 'blacklist'>('pending');
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [showAuditWorkflow, setShowAuditWorkflow] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'capacity' | 'risk'>('newest');
  const [selectedSupplierForProducts, setSelectedSupplierForProducts] = useState<Supplier | null>(null);
  const [showProductDetail, setShowProductDetail] = useState(false);
  const [productDetailInitialTab, setProductDetailInitialTab] = useState<'products' | 'supply' | 'sale' | 'orders' | 'statements' | 'bot-reconciliation' | 'details' | 'logs'>('products');
  const [showProductList, setShowProductList] = useState(false);
  const [productSearchQuery, setProductSearchQuery] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(10); // 每页显示数量
  const [currentPage, setCurrentPage] = useState(1);
  const [syncedSuppliers, setSyncedSuppliers] = useState<Supplier[] | null>(null);
  const [supplierMetrics, setSupplierMetrics] = useState<PlatformSupplierMetrics | null>(null);

  useEffect(() => {
    let cancelled = false;
    getPlatformSuppliers('demo-platform')
      .then(({ suppliers }) => {
        if (!cancelled) setSyncedSuppliers(suppliers.map(toPcSupplier));
      })
      .catch(() => {
        // Keep the existing PC sample data visible while the local API is unavailable.
      });
    getPlatformSupplierMetrics('demo-platform')
      .then(({ metrics }) => {
        if (!cancelled) setSupplierMetrics(metrics);
      })
      .catch(() => {
        // Retain the existing aggregate cards until a supplier metrics source is available.
      });
    return () => { cancelled = true; };
  }, []);

  const handleSupplierReview = async (input: { action: 'approve' | 'return' | 'blacklist'; comment: string }) => {
    if (!selectedSupplier || !syncedSuppliers) {
      toast.error('供应商数据尚未连接，暂不能提交审核');
      return;
    }

    try {
      const { supplier } = await reviewPlatformSupplier({
        tenantId: 'demo-platform',
        supplierId: selectedSupplier.id,
        decision: input.action === 'return' ? 'reject' : input.action,
        reason: input.comment || undefined,
      });
      const nextSupplier = toPcSupplier(supplier);
      setSyncedSuppliers((current) => current?.map((item) => item.id === nextSupplier.id ? nextSupplier : item) ?? current);
      getPlatformSupplierMetrics('demo-platform').then(({ metrics }) => setSupplierMetrics(metrics)).catch(() => undefined);
      setSelectedSupplier(nextSupplier);
      toast.success(input.action === 'approve' ? '供应商审核已通过' : input.action === 'return' ? '供应商已驳回' : '供应商已加入黑名单');
      setShowAuditWorkflow(false);
      setTimeout(() => setSelectedSupplier(null), 300);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '供应商审核提交失败');
    }
  };
  
  // 邀请弹窗状态
  const [h5QrSize, setH5QrSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [miniQrSize, setMiniQrSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [posterQrType, setPosterQrType] = useState<'h5' | 'mini'>('h5');
  const [botPushType, setBotPushType] = useState<'h5' | 'mini' | 'poster'>('h5');
  
  // AI海报生成状态
  const [posterTemplate, setPosterTemplate] = useState<'template1' | 'template2' | 'template3' | 'ai-design'>('template1');
  const [posterSize, setPosterSize] = useState<'square' | 'banner' | 'poster' | 'mobile' | 'custom'>('square');
  const [posterScene, setPosterScene] = useState<'wechat' | 'print' | 'exhibition' | 'social'>('wechat');
  
  // 用户角色权限管理
  type UserRole = 'employee' | 'manager' | 'admin';
  const [userRole, setUserRole] = useState<UserRole>('employee'); // 默认普通员工
  
  // 操作日志记录
  interface OperationLog {
    id: string;
    timestamp: string;
    operator: string;
    operatorRole: UserRole;
    supplierId: string;
    supplierName: string;
    action: string;
    oldValue?: string;
    newValue?: string;
    botVerification?: boolean; // 机器人验证结果
  }
  const [operationLogs, setOperationLogs] = useState<OperationLog[]>([]);
  
  // 添加好友次数跟踪（格式：`${supplierId}-${accountId}` -> 次数）
  const [addAttemptCounts, setAddAttemptCounts] = useState<Record<string, number>>({});
  
  // 邀请入群次数跟踪（格式：`${supplierId}-${groupId}` -> 次数）
  const [inviteGroupCounts, setInviteGroupCounts] = useState<Record<string, number>>({});
  
  // 日志查看模态框状态
  const [showLogModal, setShowLogModal] = useState(false);
  const [selectedLogAccount, setSelectedLogAccount] = useState<{
    supplierId: string;
    supplierName: string;
    accountId: string;
    accountName: string;
    wechatId: string;
  } | null>(null);
  
  // 聊天视图状态
  const [viewMode, setViewMode] = useState<'list' | 'chat'>('list');
  const [displayMode, setDisplayMode] = useState<'card' | 'list'>('list');
  const [selectedChatSupplier, setSelectedChatSupplier] = useState<Supplier | null>(null);

  // 获取产品类型的样式和emoji（与双源选品中心保持一致）
  const getProductTypeStyle = (type: string) => {
    const typeMap: Record<string, { emoji: string; bgClass: string; textClass: string; shadowClass: string }> = {
      '跨境电商': { emoji: '🌏', bgClass: 'bg-blue-500', textClass: 'text-white', shadowClass: 'shadow-blue-200' },
      'CPS分销': { emoji: '💰', bgClass: 'bg-purple-500', textClass: 'text-white', shadowClass: 'shadow-purple-200' },
      '知识付费': { emoji: '📚', bgClass: 'bg-indigo-500', textClass: 'text-white', shadowClass: 'shadow-indigo-200' },
      '药品保健': { emoji: '💊', bgClass: 'bg-green-500', textClass: 'text-white', shadowClass: 'shadow-green-200' },
      '普通商品': { emoji: '📦', bgClass: 'bg-gray-600', textClass: 'text-white', shadowClass: 'shadow-gray-200' },
      '本地生��': { emoji: '🏪', bgClass: 'bg-orange-500', textClass: 'text-white', shadowClass: 'shadow-orange-200' },
      '企业服务': { emoji: '🏢', bgClass: 'bg-teal-500', textClass: 'text-white', shadowClass: 'shadow-teal-200' },
    };
    return typeMap[type] || { emoji: '📦', bgClass: 'bg-gray-600', textClass: 'text-white', shadowClass: 'shadow-gray-200' };
  };
  const [selectedWechatAccount, setSelectedWechatAccount] = useState<'personal' | 'enterprise'>('personal');
  const [chatMessage, setChatMessage] = useState('');
  
  // 聊天弹窗状态
  const [showChatModal, setShowChatModal] = useState(false);
  const [isChatModalFullscreen, setIsChatModalFullscreen] = useState(false);
  
  // 重新提交审核弹窗状态
  const [showResubmitModal, setShowResubmitModal] = useState(false);
  const [resubmitSupplier, setResubmitSupplier] = useState<Supplier | null>(null);
  const [resubmitData, setResubmitData] = useState({
    companyName: '',
    shortName: '',
    contactPerson: '',
    phone: '',
    email: '',
    address: '',
    category: '',
    productType: '',
    purchaseType: [] as string[] // 改为数组支持多选
  });
  
  // 文件上传状态
  interface UploadedFile {
    id: string;
    name: string;
    type: string;
    url: string;
    uploadedAt: string;
    ocrData?: any; // AI OCR识别的数据
  }
  const [uploadedFiles, setUploadedFiles] = useState<{
    businessLicense?: UploadedFile;
    taxCertificate?: UploadedFile;
    creditReport?: UploadedFile;
    otherDocuments?: UploadedFile[];
  }>({});
  const [uploadingFile, setUploadingFile] = useState<string | null>(null);
  const [ocrProcessing, setOcrProcessing] = useState(false);
  
  // 审核历史版本对比
  const [showVersionCompare, setShowVersionCompare] = useState(false);
  const [selectedVersions, setSelectedVersions] = useState<number[]>([]);
  
  // 记录操作日志
  const logOperation = (
    supplierId: string,
    supplierName: string,
    action: string,
    oldValue?: string,
    newValue?: string
  ) => {
    const log: OperationLog = {
      id: `LOG-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      operator: userRole === 'admin' ? '系统管理员' : userRole === 'manager' ? '部门负责人张伟' : '员工李明',
      operatorRole: userRole,
      supplierId,
      supplierName,
      action,
      oldValue,
      newValue,
    };
    setOperationLogs(prev => [log, ...prev]);
    console.log('📝 操作日志:', log);
  };
  
  // 生成特定账号的日志数据（包括人工操作和AI机器人日志）
  const generateAccountLogs = (supplierId: string, accountId: string) => {
    const logs = [];
    const now = new Date();
    
    // 生成过去7天的日志
    for (let i = 0; i < 15; i++) {
      const logDate = new Date(now.getTime() - (Math.random() * 7 * 24 * 60 * 60 * 1000));
      const isAILog = Math.random() > 0.5;
      
      if (isAILog) {
        // AI机器人日志
        const aiActions = [
          { action: 'AI监测到好友状态变化', detail: '从"已邀请"变更为"已通过"', verified: true },
          { action: 'AI自动验证添加状态', detail: '验证成功，确认已添加', verified: true },
          { action: 'AI监测到删除行为', detail: '检测到该账号已被删除', verified: true },
          { action: 'AI验证失败', detail: '无法验证当前状态，建议人工确认', verified: false },
          { action: 'AI监测入群状态', detail: '检测到已加入供应商交流群', verified: true },
        ];
        const aiLog = aiActions[Math.floor(Math.random() * aiActions.length)];
        logs.push({
          id: `AI-${Date.now()}-${i}`,
          timestamp: logDate.toISOString(),
          type: 'ai',
          operator: 'AI机器人',
          action: aiLog.action,
          detail: aiLog.detail,
          verified: aiLog.verified,
        });
      } else {
        // 人工操作日志
        const humanActions = [
          { action: '手动添加好友', detail: '点击添加按钮，发送好友请求' },
          { action: '更新好友状态', detail: '从"未添加"更改为"已邀请"' },
          { action: '更新好友状态', detail: '从"已邀请"更改为"已通过"' },
          { action: '更新入群状态', detail: '从"未入群"更改为"已入群"' },
          { action: '查看操作日志', detail: '查看该账号的历史记录' },
        ];
        const humanLog = humanActions[Math.floor(Math.random() * humanActions.length)];
        logs.push({
          id: `HUMAN-${Date.now()}-${i}`,
          timestamp: logDate.toISOString(),
          type: 'human',
          operator: userRole === 'admin' ? '系统管理员' : userRole === 'manager' ? '部门负责人张伟' : '员工李明',
          action: humanLog.action,
          detail: humanLog.detail,
        });
      }
    }
    
    // 按时间倒序排列
    return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  };
  
  // 文件上传处理函数
  const handleFileUpload = async (file: File, fileType: 'businessLicense' | 'taxCertificate' | 'creditReport' | 'other') => {
    setUploadingFile(fileType);
    
    // 模拟文件上传
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const uploadedFile: UploadedFile = {
      id: `FILE-${Date.now()}`,
      name: file.name,
      type: file.type,
      url: URL.createObjectURL(file),
      uploadedAt: new Date().toISOString()
    };
    
    // 如果是营业执照或税务证明，进行AI OCR识别
    if (fileType === 'businessLicense' || fileType === 'taxCertificate') {
      setOcrProcessing(true);
      toast.info('🤖 AI正在识别文件内容...', { duration: 2000 });
      
      // 模拟OCR识别
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (fileType === 'businessLicense') {
        // 模拟营业执照OCR数据
        uploadedFile.ocrData = {
          companyName: '深圳创新科技有限公司',
          legalPerson: '李华',
          registrationNumber: '91440300XXXXXXXX',
          registeredCapital: '500万元人民币',
          establishDate: '2020-03-15',
          businessScope: '电子产品研发、销售'
        };
        
        // 自动填充表单
        setResubmitData(prev => ({
          ...prev,
          companyName: uploadedFile.ocrData.companyName
        }));
        
        toast.success('✨ AI识别成功！已自动填充公司名称', { duration: 3000 });
      } else if (fileType === 'taxCertificate') {
        uploadedFile.ocrData = {
          taxNumber: '91440300XXXXXXXX',
          taxpayerName: '深圳创新科技有限公司',
          taxType: '一般纳税人'
        };
        toast.success('✨ AI识别成功！税务信息已验证', { duration: 3000 });
      }
      
      setOcrProcessing(false);
    }
    
    // 保存文件
    if (fileType === 'other') {
      setUploadedFiles(prev => ({
        ...prev,
        otherDocuments: [...(prev.otherDocuments || []), uploadedFile]
      }));
    } else {
      setUploadedFiles(prev => ({
        ...prev,
        [fileType]: uploadedFile
      }));
    }
    
    setUploadingFile(null);
    toast.success(`📎 ${file.name} 上传成功！`);
  };
  
  // 删除文件
  const handleFileDelete = (fileType: 'businessLicense' | 'taxCertificate' | 'creditReport', fileId?: string) => {
    if (fileId) {
      // 删除其他文档
      setUploadedFiles(prev => ({
        ...prev,
        otherDocuments: prev.otherDocuments?.filter(f => f.id !== fileId)
      }));
    } else {
      // 删除指定类型文件
      setUploadedFiles(prev => ({
        ...prev,
        [fileType]: undefined
      }));
    }
    toast.success('文件已删除');
  };

  // 生成供应商的模拟商品数据
  const generateSupplierProducts = (supplierId: string, count: number): Product[] => {
    const productNames = [
      '无线蓝牙耳机', '智能手表', 'USB-C数据线', '充电宝20000mAh', '手机支架',
      '机械键盘', '游戏鼠标', '显示器支架', 'HDMI线材', '笔记本散热器',
      '运动水杯', '瑜伽垫', '健身手套', '跳绳', '哑铃套装',
      '办公文件夹', '笔记本', '中性笔套装', '订书机', '文件袋',
      'LED台灯', '收纳盒', '手机壳', '屏幕保护膜', '清洁套装'
    ];
    
    const categories = ['电子配件', '运动健身', '办公用品', '家居生活', '数码周边'];
    
    return Array.from({ length: count }, (_, i) => ({
      id: `${supplierId}-P${String(i + 1).padStart(3, '0')}`,
      name: productNames[Math.floor(Math.random() * productNames.length)],
      articleNumber: `HH${Math.floor(100000 + Math.random() * 900000)}`,
      supplierCode: `SUP${supplierId}-${String(i + 1).padStart(4, '0')}`,
      image: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=300&h=300&fit=crop`,
      price: Math.floor(Math.random() * 500) + 20,
      stock: Math.floor(Math.random() * 1000) + 10,
      status: Math.random() > 0.2 ? 'active' : 'inactive',
      category: categories[Math.floor(Math.random() * categories.length)],
      sales: Math.floor(Math.random() * 5000),
      addedDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0]
    }));
  };

  /**
   * 🔢 供应商编号生成规则：平台编号 + 供应商身份编号
   * 
   * 📋 格式：PLT{平台编号}-SUP{供应商序号}
   * 📌 示例：PLT001-SUP001 (平台001的第1个供应商)
   * 
   * 📖 编号规则说明：
   * ├─ PLT001: 平台编号（固定为PLT001，代表当前平台）
   * └─ SUP001: 供应商身份编号（按注册顺序递增）
   * 
   * 🏷️ 编号范围分配：
   * ├─ 待审核供应商: SUP001-SUP099 (最多99个)
   * ├─ 已批准供应商: SUP101-SUP899 (最多799个)
   * └─ 已拒绝供应商: SUP201-SUP299 (最多99个)
   * 
   * 💡 使用示例：
   * - 添加第4个待审核供应商: generateSupplierNumber('pending', 4) → 'PLT001-SUP004'
   * - 添加第5个已批准供应商: generateSupplierNumber('approved', 5) → 'PLT001-SUP105'
   * - 添加第3个已拒绝供应商: generateSupplierNumber('rejected', 3) → 'PLT001-SUP203'
   */
  const generateSupplierNumber = (category: 'pending' | 'approved' | 'rejected', sequenceNum: number): string => {
    const platformCode = 'PLT001'; // 平台编号（可根据实际平台修改）
    let supplierPrefix = '';
    
    if (category === 'pending') {
      supplierPrefix = 'SUP'; // 待审核 001-099
    } else if (category === 'approved') {
      supplierPrefix = 'SUP'; // 已批准 101-899
      sequenceNum += 100; // 从101开始
    } else if (category === 'rejected') {
      supplierPrefix = 'SUP'; // 已拒绝 201-299
      sequenceNum += 200; // 从201开始
    }
    
    const supplierNum = String(sequenceNum).padStart(3, '0');
    return `${platformCode}-${supplierPrefix}${supplierNum}`;
  };

  // Keep the existing card layout and non-supplier KPIs; replace matching values with the supplier aggregate API.
  const stats = {
    totalSuppliers: supplierMetrics?.totalSuppliers ?? 156,
    pendingAudit: supplierMetrics?.pendingAudit ?? 12,
    activeSuppliers: supplierMetrics?.activeSuppliers ?? 128,
    totalRevenue: 2456789,
    rejectedSuppliers: 16,
    totalCommission: 245678,
    monthlyGrowth: 23.5,
    avgRating: 4.6,
    // 新增业务指标
    listedSuppliers: supplierMetrics?.listedSuppliers ?? 98, // 已上架供应商数量（已有商品上架的）
    sellingSuppliers: supplierMetrics?.sellingSuppliers ?? 76, // 在售供应商数（有商品在销售状态的）
    totalProducts: supplierMetrics?.totalProducts ?? 1243, // 供应商上传商品总数
    sellingProducts: supplierMetrics?.sellingProducts ?? 987, // 在售商品数（已选中销售的）
    activeSalesProducts: 645, // 动销商品数（有销量的）
    totalPurchaseAmount: 5678900, // 总进货额度
    totalSalesAmount: 8456789, // 总销售额度
    totalShipments: 12456, // 总发货量
    refundCount: 234, // 退款售后数量
    refundRate: 1.9, // 退款率
    avgProfit: 32.8, // 平均利润率
    // 邀请统计
    invitedCount: 45, // 已邀请人数
    completedCount: 32, // 已填写人数
    completionRate: 71.1, // 填写率
  };

  const pendingSuppliers: Supplier[] = [
    {
      id: '1',
      name: 'PLT001-SUP001',
      companyName: '深圳市优品供应链有限公司',
      shortName: '优品供应链',
      contactPerson: '张伟',
      phone: '138-0000-1234',
      email: 'zhangwei@youpin.com',
      address: '广东省深圳市南山区科技园',
      status: 'pending',
      auditStage: 'referrer',
      submittedDate: '2024-12-10',
      referrer: '李明（业务员）',
      productCount: 0,
      totalRevenue: 0,
      rating: 0,
      category: '电子产品',
      productType: '跨境电商',
      purchaseType: ['一件代发', '云仓批发'],
      wechatName: '优品张总',
      wechatId: 'youpin_zhang',
      wechatAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      referrerWechatName: '业务李明',
      referrerWechatId: 'liming_sales',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      version: 1,
      auditHistory: {
        referrer: {
          auditor: '李明',
          auditorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          phone: '138-0000-1111',
          status: 'pending',
          pendingDays: 5
        },
        superior: {
          auditor: '王经理',
          auditorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
          phone: '139-0000-2222',
          status: 'pending'
        },
        company: {
          auditor: '审核部',
          auditorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
          phone: '400-888-8888',
          status: 'pending'
        }
      }
    },
    {
      id: '2',
      name: 'PLT001-SUP002',
      companyName: '广州创新科技供应商',
      shortName: '创新科技',
      contactPerson: '王芳',
      phone: '139-0000-5678',
      email: 'wangfang@cxtech.com',
      address: '广东省广州市天河区',
      status: 'pending',
      auditStage: 'superior',
      submittedDate: '2024-12-08',
      referrer: '陈晨（业务员）',
      productCount: 0,
      totalRevenue: 0,
      rating: 0,
      category: '家居用品',
      productType: '本地生活',
      purchaseType: ['实体批发', '一件代发'],
      wechatName: '创新王芳',
      wechatId: 'wangfang_cx',
      wechatAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      referrerWechatName: '陈晨',
      referrerWechatId: 'chenchen_business',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      version: 2,
      auditHistory: {
        referrer: {
          auditor: '陈晨',
          auditorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
          phone: '137-0000-3333',
          status: 'approved',
          time: '12-09 14:30'
        },
        superior: {
          auditor: '张主管',
          auditorAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
          phone: '136-0000-4444',
          status: 'pending',
          pendingDays: 3
        },
        company: {
          auditor: '审核部',
          auditorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
          phone: '400-888-8888',
          status: 'pending'
        }
      }
    },
    {
      id: '3',
      name: 'PLT001-SUP003',
      companyName: '杭州品质生活供应链',
      shortName: '品质生活',
      contactPerson: '刘强',
      phone: '136-0000-9012',
      email: 'liuqiang@pzlife.com',
      address: '浙江省杭州市西湖区',
      status: 'pending',
      auditStage: 'company',
      submittedDate: '2024-12-05',
      referrer: '周杰（业务员）',
      productCount: 0,
      totalRevenue: 0,
      rating: 0,
      category: '服装配饰',
      productType: 'CPS分销',
      purchaseType: ['淘宝CPS', '抖店CPS'],
      wechatName: '品质刘总',
      wechatId: 'liuqiang_quality',
      wechatAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      referrerWechatName: '周杰Jay',
      referrerWechatId: 'zhoujie_jay',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
      version: 1,
      auditHistory: {
        referrer: {
          auditor: '周杰',
          auditorAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
          phone: '135-0000-5555',
          status: 'approved',
          time: '12-06 10:15'
        },
        superior: {
          auditor: '李总监',
          auditorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
          phone: '138-0000-6666',
          status: 'approved',
          time: '12-07 16:45'
        },
        company: {
          auditor: '刘总',
          auditorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
          phone: '400-888-9999',
          status: 'pending',
          pendingDays: 1
        }
      }
    }
  ];

  const approvedSuppliers: Supplier[] = [
    {
      id: '101',
      name: 'PLT001-SUP101',
      companyName: '东莞精品制造有限公司',
      shortName: '精品制造',
      contactPerson: '赵敏',
      phone: '135-0000-1111',
      email: 'zhaomin@jpmanuf.com',
      address: '广东省东莞市',
      status: 'approved',
      submittedDate: '2024-11-15',
      approvedDate: '2024-11-20',
      referrer: '李明（业务员）',
      productCount: 45,
      totalRevenue: 356789,
      rating: 4.8,
      category: '电子产品',
      productType: '跨境电商',
      purchaseType: ['独家授权', 'OEM'],
      wechatName: '精品赵总',
      wechatId: 'zhaomin_jp',
      wechatAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      referrerWechatName: '业务李明',
      referrerWechatId: 'liming_sales',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      wechatAccounts: [
        {
          id: 'wechat_001',
          name: '销售A微信',
          accountType: '个人微信',
          addedDate: '2024-11-16',
          isFriend: true
        },
        {
          id: 'wechat_002',
          name: '企业客服',
          accountType: '企业微信',
          addedDate: '2024-11-17',
          isFriend: true
        },
        {
          id: 'wechat_003',
          name: '销售B微信',
          accountType: '个人微信',
          addedDate: '2024-11-20',
          isFriend: false
        }
      ],
      groupMemberships: [
        {
          groupId: 'group_001',
          groupName: '精品制造-VIP采购群',
          joinedDate: '2024-11-18'
        },
        {
          groupId: 'group_002',
          groupName: '3C数码供应商交流群',
          joinedDate: '2024-11-22'
        }
      ],
      auditHistory: {
        referrer: {
          auditor: '李明',
          auditorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          phone: '138-0000-1111',
          status: 'approved',
          time: '11-16 09:30'
        },
        superior: {
          auditor: '王经理',
          auditorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
          phone: '139-0000-2222',
          status: 'approved',
          time: '11-17 14:20'
        },
        company: {
          auditor: '刘总',
          auditorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
          phone: '400-888-9999',
          status: 'approved',
          time: '11-20 10:15'
        }
      }
    },
    {
      id: '102',
      name: 'PLT001-SUP102',
      companyName: '上海优选供应链',
      shortName: '优选供应链',
      contactPerson: '孙丽',
      phone: '137-0000-2222',
      email: 'sunli@shyouxuan.com',
      address: '上海市浦东新区',
      status: 'approved',
      submittedDate: '2024-11-10',
      approvedDate: '2024-11-18',
      referrer: '陈晨（业务员）',
      productCount: 68,
      totalRevenue: 523456,
      rating: 4.6,
      category: '家居用品',
      productType: '本地生活',
      purchaseType: ['云仓批发', '实体批发'],
      wechatName: '优选孙丽',
      wechatId: 'sunli_youxuan',
      wechatAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      referrerWechatName: '陈晨',
      referrerWechatId: 'chenchen_business',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      wechatAccounts: [
        {
          id: 'wechat_101',
          name: '运营微信',
          accountType: '个人微信',
          addedDate: '2024-11-12',
          isFriend: true
        }
      ],
      groupMemberships: [
        {
          groupId: 'group_101',
          groupName: '优选供应商服务群',
          joinedDate: '2024-11-15'
        },
        {
          groupId: 'group_102',
          groupName: '家居用品采购商群',
          joinedDate: '2024-11-19'
        },
        {
          groupId: 'group_103',
          groupName: '全国供应商大会',
          joinedDate: '2024-11-25'
        }
      ],
      auditHistory: {
        referrer: {
          auditor: '陈晨',
          auditorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
          phone: '137-0000-3333',
          status: 'approved',
          time: '11-11 11:00'
        },
        superior: {
          auditor: '张主管',
          auditorAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
          phone: '136-0000-4444',
          status: 'approved',
          time: '11-13 15:45'
        },
        company: {
          auditor: '审核部',
          auditorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
          phone: '400-888-8888',
          status: 'approved',
          time: '11-18 16:30'
        }
      }
    },
    {
      id: '103',
      name: 'PLT001-SUP103',
      companyName: '北京时尚供应商',
      shortName: '时尚供应商',
      contactPerson: '周杰伦',
      phone: '138-0000-3333',
      email: 'zhoujie@bjfashion.com',
      address: '北京市朝阳区',
      status: 'approved',
      submittedDate: '2024-11-05',
      approvedDate: '2024-11-12',
      referrer: '周杰（业务员）',
      productCount: 92,
      totalRevenue: 687234,
      rating: 4.9,
      category: '服装配饰',
      productType: 'CPS分销',
      purchaseType: ['京东CPS', '拼多多CPS', '小红��CPS'],
      wechatName: '时尚周总',
      wechatId: 'zhoujie_fashion',
      wechatAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      referrerWechatName: '周杰Jay',
      referrerWechatId: 'zhoujie_jay',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
      wechatAccounts: [
        {
          id: 'wechat_201',
          name: '客服A',
          accountType: '企业微信',
          addedDate: '2024-11-06',
          isFriend: true
        },
        {
          id: 'wechat_202',
          name: '销售总监微信',
          accountType: '个人微信',
          addedDate: '2024-11-08',
          isFriend: true
        }
      ],
      groupMemberships: [],
      auditHistory: {
        referrer: {
          auditor: '周杰',
          auditorAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
          phone: '135-0000-5555',
          status: 'approved',
          time: '11-06 10:15'
        },
        superior: {
          auditor: '李总监',
          auditorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
          phone: '138-0000-6666',
          status: 'approved',
          time: '11-08 14:30'
        },
        company: {
          auditor: '刘总',
          auditorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
          phone: '400-888-9999',
          status: 'approved',
          time: '11-12 09:00'
        }
      }
    },
    {
      id: '104',
      name: 'PLT001-SUP104',
      companyName: '知识星球教育科技有限公司',
      shortName: '知识星球',
      contactPerson: '王教授',
      phone: '139-0000-4444',
      email: 'wangjiaoshou@zhishixq.com',
      address: '北京市海淀区中关村',
      status: 'approved',
      submittedDate: '2024-10-20',
      approvedDate: '2024-10-28',
      referrer: '李明（业务员）',
      productCount: 35,
      totalRevenue: 456789,
      rating: 4.7,
      category: '在线教育',
      productType: '知识付费',
      purchaseType: ['在线服务', '微信小店CPS'],
      wechatName: '知识王教授',
      wechatId: 'wangprof_edu',
      wechatAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
      referrerWechatName: '业务李明',
      referrerWechatId: 'liming_sales',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      wechatAccounts: [
        {
          id: 'wechat_301',
          name: '教育顾问',
          accountType: '企业微信',
          addedDate: '2024-10-22',
          isFriend: true
        }
      ],
      groupMemberships: [
        {
          groupId: 'group_301',
          groupName: '知识星球-VIP学员群',
          joinedDate: '2024-10-25'
        }
      ],
      auditHistory: {
        referrer: {
          auditor: '李明',
          auditorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          phone: '138-0000-1111',
          status: 'approved',
          time: '10-21 10:00'
        },
        superior: {
          auditor: '王经理',
          auditorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
          phone: '139-0000-2222',
          status: 'approved',
          time: '10-23 14:20'
        },
        company: {
          auditor: '刘总',
          auditorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
          phone: '400-888-9999',
          status: 'approved',
          time: '10-28 09:15'
        }
      }
    },
    {
      id: '105',
      name: 'PLT001-SUP105',
      companyName: '康健药业连锁有限公司',
      shortName: '康健药业',
      contactPerson: '张医师',
      phone: '137-0000-5555',
      email: 'zhangys@kangjian.com',
      address: '上海市浦东新区张江高科',
      status: 'approved',
      submittedDate: '2024-10-15',
      approvedDate: '2024-10-25',
      referrer: '陈晨（业务员）',
      productCount: 78,
      totalRevenue: 823456,
      rating: 4.8,
      category: '医疗健康',
      productType: '药品保健',
      purchaseType: ['独家授权', '云仓批发'],
      wechatName: '康健张医师',
      wechatId: 'zhangys_health',
      wechatAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      referrerWechatName: '陈晨',
      referrerWechatId: 'chenchen_business',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      wechatAccounts: [
        {
          id: 'wechat_401',
          name: '健康顾问',
          accountType: '个人微信',
          addedDate: '2024-10-17',
          isFriend: true
        }
      ],
      groupMemberships: [
        {
          groupId: 'group_401',
          groupName: '康健药业-会员服务群',
          joinedDate: '2024-10-20'
        }
      ],
      auditHistory: {
        referrer: {
          auditor: '陈晨',
          auditorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
          phone: '137-0000-3333',
          status: 'approved',
          time: '10-16 11:30'
        },
        superior: {
          auditor: '张主管',
          auditorAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
          phone: '136-0000-4444',
          status: 'approved',
          time: '10-19 15:45'
        },
        company: {
          auditor: '审核部',
          auditorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
          phone: '400-888-8888',
          status: 'approved',
          time: '10-25 10:30'
        }
      }
    },
    {
      id: '106',
      name: 'PLT001-SUP106',
      companyName: '云端企业服务科技有限公司',
      shortName: '云端服务',
      contactPerson: '刘CTO',
      phone: '136-0000-6666',
      email: 'liucto@cloudservice.com',
      address: '杭州市滨江区网商路',
      status: 'approved',
      submittedDate: '2024-10-10',
      approvedDate: '2024-10-20',
      referrer: '周杰（业务员）',
      productCount: 25,
      totalRevenue: 956780,
      rating: 4.9,
      category: 'SaaS服务',
      productType: '企业服务',
      purchaseType: ['在线服务', '自营平台CPS'],
      wechatName: '云端刘CTO',
      wechatId: 'liucto_cloud',
      wechatAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
      referrerWechatName: '周杰Jay',
      referrerWechatId: 'zhoujie_jay',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
      wechatAccounts: [
        {
          id: 'wechat_501',
          name: '企业服务顾问',
          accountType: '企业微信',
          addedDate: '2024-10-12',
          isFriend: true
        }
      ],
      groupMemberships: [
        {
          groupId: 'group_501',
          groupName: '云端服务-企业客户群',
          joinedDate: '2024-10-15'
        }
      ],
      auditHistory: {
        referrer: {
          auditor: '周杰',
          auditorAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
          phone: '135-0000-5555',
          status: 'approved',
          time: '10-11 09:20'
        },
        superior: {
          auditor: '李总监',
          auditorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
          phone: '138-0000-6666',
          status: 'approved',
          time: '10-14 16:30'
        },
        company: {
          auditor: '刘总',
          auditorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
          phone: '400-888-9999',
          status: 'approved',
          time: '10-20 11:00'
        }
      }
    },
    {
      id: '107',
      name: 'PLT001-SUP107',
      companyName: '万家日用品批发中心',
      shortName: '万家日用',
      contactPerson: '赵经理',
      phone: '135-0000-7777',
      email: 'zhaojl@wanjia.com',
      address: '广州市白云区批发市场',
      status: 'approved',
      submittedDate: '2024-10-05',
      approvedDate: '2024-10-15',
      referrer: '李明（业务员）',
      productCount: 156,
      totalRevenue: 342567,
      rating: 4.5,
      category: '日用品',
      productType: '普通商品',
      purchaseType: ['云仓批发', '一件代发'],
      wechatName: '万家赵经理',
      wechatId: 'zhaojl_wanjia',
      wechatAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      referrerWechatName: '业务李明',
      referrerWechatId: 'liming_sales',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      wechatAccounts: [
        {
          id: 'wechat_601',
          name: '批发顾问',
          accountType: '个人微信',
          addedDate: '2024-10-07',
          isFriend: true
        }
      ],
      groupMemberships: [
        {
          groupId: 'group_601',
          groupName: '万家日用-批发商群',
          joinedDate: '2024-10-10'
        }
      ],
      auditHistory: {
        referrer: {
          auditor: '李明',
          auditorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          phone: '138-0000-1111',
          status: 'approved',
          time: '10-06 14:00'
        },
        superior: {
          auditor: '王经理',
          auditorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
          phone: '139-0000-2222',
          status: 'approved',
          time: '10-09 10:30'
        },
        company: {
          auditor: '审核部',
          auditorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
          phone: '400-888-8888',
          status: 'approved',
          time: '10-15 16:45'
        }
      }
    }
  ];

  const rejectedSuppliers: Supplier[] = [
    {
      id: '201',
      name: 'PLT001-SUP201',
      companyName: '深圳创新科技有限��司',
      shortName: '创新科技',
      contactPerson: '李华',
      phone: '138-0000-4444',
      email: 'lihua@cxtech.com',
      address: '广东省深圳市南山区',
      status: 'rejected',
      auditStage: 'referrer',
      submittedDate: '2024-11-25',
      referrer: '李明（业务员）',
      productCount: 0,
      totalRevenue: 0,
      rating: 0,
      category: '电子产品',
      productType: '跨境电商',
      purchaseType: ['OEM', '独家授权'],
      wechatName: '创新李华',
      wechatId: 'lihua_innovation',
      wechatAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      referrerWechatName: '业务李明',
      referrerWechatId: 'liming_sales',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      version: 1,
      rejectionReason: '资质审核未通过，请补充完整的营业执照和税务登记证明材料。',
      rejectedBy: '李明（推荐人）',
      rejectedAt: '2024-11-26 10:30',
      versionHistory: [
        {
          version: 1,
          submittedDate: '2024-11-25 14:30:00',
          data: {
            companyName: '深圳创新科技有限公司',
            shortName: '创新科技',
            contactPerson: '李华',
            phone: '138-0000-4444',
            email: 'lihua@cxtech.com',
            address: '广东省深圳市南山区',
            category: '电子产品',
            productType: '跨境电商',
            purchaseType: ['OEM', '独家授权']
          },
          status: 'rejected',
          rejectionReason: '资质审核未通过，请补充完整的营业执照和税务登记证明材料。',
          rejectedBy: '李明（推荐人）',
          rejectedAt: '2024-11-26 10:30:00'
        }
      ],
      auditHistory: {
        referrer: {
          auditor: '李明',
          auditorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          phone: '138-0000-1111',
          status: 'rejected',
          time: '11-26 10:30'
        },
        superior: {
          auditor: '王经理',
          auditorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
          phone: '139-0000-2222',
          status: 'pending'
        },
        company: {
          auditor: '审核部',
          auditorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
          phone: '400-888-8888',
          status: 'pending'
        }
      }
    },
    {
      id: '202',
      name: 'PLT001-SUP202',
      companyName: '广州品质生活供应链',
      shortName: '品质生活',
      contactPerson: '刘强',
      phone: '136-0000-9012',
      email: 'liuqiang@pzlife.com',
      address: '广东省广州市天河区',
      status: 'rejected',
      auditStage: 'superior',
      submittedDate: '2024-11-20',
      referrer: '周杰（业务员）',
      productCount: 0,
      totalRevenue: 0,
      rating: 0,
      category: '家居用品',
      productType: '本地生活',
      purchaseType: ['实体批发', '一件代发'],
      wechatName: '品质刘总',
      wechatId: 'liuqiang_quality',
      wechatAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      referrerWechatName: '周杰Jay',
      referrerWechatId: 'zhoujie_jay',
      referrerWechatAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
      version: 2,
      rejectionReason: '供应商信誉存在问题，多次投诉记录未处理，建议完善售后服务体系后重新申请。',
      rejectedBy: '张主管（上级）',
      rejectedAt: '2024-11-23 14:30',
      versionHistory: [
        {
          version: 2,
          submittedDate: '2024-11-20 10:00:00',
          data: {
            companyName: '广州品质生活供应链',
            shortName: '品质生活',
            contactPerson: '刘强',
            phone: '136-0000-9012',
            email: 'liuqiang@pzlife.com',
            address: '广东省广州市天河区',
            category: '家居用品',
            productType: '本地生活',
            purchaseType: ['实体批发']
          },
          status: 'rejected',
          rejectionReason: '供应商信誉存在问题，多次投诉记录未处理，建议完善售后服务体系后重新申请。',
          rejectedBy: '张主管（上级）',
          rejectedAt: '2024-11-23 14:30:00'
        },
        {
          version: 1,
          submittedDate: '2024-11-10 15:30:00',
          data: {
            companyName: '广州品质生活有限公司',
            shortName: '品质生活',
            contactPerson: '刘强',
            phone: '136-0000-9012',
            email: 'lq@pzlife.com',
            address: '广东省广州市',
            category: '日用品',
            productType: '普通商品',
            purchaseType: ['云仓批发']
          },
          status: 'rejected',
          rejectionReason: '公司名称与营业执照不符，请提供准确的营业执照信��。',
          rejectedBy: '周杰（推荐人）',
          rejectedAt: '2024-11-12 16:00:00'
        }
      ],
      auditHistory: {
        referrer: {
          auditor: '周杰',
          auditorAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
          phone: '135-0000-5555',
          status: 'approved',
          time: '11-21 09:15'
        },
        superior: {
          auditor: '张主管',
          auditorAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
          phone: '136-0000-4444',
          status: 'rejected',
          time: '11-23 14:30'
        },
        company: {
          auditor: '审核部',
          auditorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
          phone: '400-888-8888',
          status: 'pending'
        }
      }
    }
  ];

  const getAuditStageText = (stage?: string) => {
    switch (stage) {
      case 'referrer':
        return '推荐人审核中';
      case 'superior':
        return '上级审核中';
      case 'company':
        return '公��审核中';
      default:
        return '待审核';
    }
  };

  const getAuditStageColor = (stage?: string) => {
    switch (stage) {
      case 'referrer':
        return 'bg-blue-100 text-blue-700';
      case 'superior':
        return 'bg-purple-100 text-purple-700';
      case 'company':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* 快速操作区 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 待审核供应商 */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Clock className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">待审核供应商</h3>
                  <p className="text-sm text-gray-500">{pendingSuppliers.length} 个供应商待处理</p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('pending')}
                className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1"
              >
                查看全部 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {pendingSuppliers.slice(0, 3).map((supplier) => (
              <div
                key={supplier.id}
                className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => {
                  setSelectedSupplier(supplier);
                  setShowAuditWorkflow(true);
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium text-gray-900">{supplier.companyName}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${getAuditStageColor(supplier.auditStage)}`}>
                        {getAuditStageText(supplier.auditStage)}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {supplier.contactPerson}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {supplier.submittedDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <UserPlus className="w-4 h-4" />
                        {supplier.referrer}
                      </span>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Eye className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 收益统计 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">收益概览</h3>
                <p className="text-sm text-gray-500">本月数据</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">总收益</div>
                <div className="text-2xl font-bold text-green-600">¥45,678</div>
                <div className="text-xs text-green-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  较上月 +18.5%
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">推荐佣金</span>
                  <span className="font-semibold text-gray-900">¥12,345</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">交易分成</span>
                  <span className="font-semibold text-gray-900">¥23,456</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">绩效奖励</span>
                  <span className="font-semibold text-gray-900">¥9,877</span>
                </div>
              </div>
            </div>
          </div>
          <div className="p-4">
            <button className="w-full py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg hover:shadow-lg transition-all">
              查看详细报表
            </button>
          </div>
        </div>
      </div>

      {/* 优质供应商推荐 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Star className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">优质合作供应商</h3>
                <p className="text-sm text-gray-500">高评分 · 高产出</p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('approved')}
              className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1"
            >
              查看全部 <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
          {approvedSuppliers.slice(0, 3).map((supplier) => (
            <div
              key={supplier.id}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 mb-1">{supplier.companyName}</h4>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium text-gray-700">{supplier.rating}</span>
                    </div>
                    <span className="text-xs text-gray-400">·</span>
                    <span className="text-xs text-gray-500">{supplier.category}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-1">
                    <Package className="w-4 h-4" />
                    商品数
                  </span>
                  <span className="font-medium text-gray-900">{supplier.productCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    交易额
                  </span>
                  <span className="font-medium text-green-600">
                    ¥{(supplier.totalRevenue / 10000).toFixed(1)}万
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const blacklistedSuppliers: Supplier[] = [
    {
      id: '301',
      name: 'PLT001-SUP301',
      companyName: '华南优选贸易有限公司',
      shortName: '华南优选',
      contactPerson: '赵敏',
      phone: '136-0000-3344',
      email: 'zhaomin@huanan.com',
      address: '广东省广州市白云区',
      status: 'blacklist',
      submittedDate: '2024-11-12',
      referrer: '风控中心',
      productCount: 0,
      totalRevenue: 0,
      rating: 0,
      category: '日用百货',
      productType: '普通商品',
      purchaseType: ['一件代发'],
      wechatName: '华南赵敏',
      wechatId: 'huanan_zm',
      rejectionReason: '资质信息与风险库记录不一致，已冻结合作与上架权限。'
    }
  ];

  type SupplierTab = 'all' | 'pending' | 'approved' | 'rejected' | 'blacklist';

  const supplierDataByTab = (tab: SupplierTab): Supplier[] => {
    const all = syncedSuppliers ?? [...pendingSuppliers, ...approvedSuppliers, ...rejectedSuppliers, ...blacklistedSuppliers];
    return tab === 'all' ? all : all.filter((supplier) => supplier.status === tab);
  };

  const supplierStatusLabel: Record<Supplier['status'], string> = {
    pending: '待审核',
    approved: '已准入',
    rejected: '已驳回',
    blacklist: '已冻结'
  };

  const supplierStatusClass: Record<Supplier['status'], string> = {
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
    approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    rejected: 'bg-rose-50 text-rose-700 border-rose-200',
    blacklist: 'bg-slate-900 text-white border-slate-900'
  };

  const auditStageLabel = (supplier: Supplier) => {
    if (supplier.status !== 'pending') return supplierStatusLabel[supplier.status];
    return {
      referrer: '推荐人审核',
      superior: '上级审核',
      company: '平台审核'
    }[supplier.auditStage || 'company'];
  };

  const getSupplierRows = (tab: SupplierTab) => {
    const query = searchQuery.trim().toLowerCase();
    return supplierDataByTab(tab)
      .filter((supplier) => {
        const matchesSearch = !query || [
          supplier.name,
          supplier.companyName,
          supplier.shortName,
          supplier.contactPerson,
          supplier.phone,
          supplier.wechatName,
          supplier.wechatId,
          supplier.category
        ].filter(Boolean).join(' ').toLowerCase().includes(query);

        const matchesFilter = filterStatus === 'all'
          || filterStatus === supplier.status
          || (filterStatus === 'pending_recommender' && supplier.status === 'pending' && supplier.auditStage === 'referrer')
          || (filterStatus === 'pending_manager' && supplier.status === 'pending' && supplier.auditStage === 'superior')
          || (filterStatus === 'pending_company' && supplier.status === 'pending' && supplier.auditStage === 'company');

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => {
        if (sortBy === 'capacity') return b.productCount - a.productCount;
        if (sortBy === 'risk') {
          const riskWeight: Record<Supplier['status'], number> = { blacklist: 3, rejected: 2, pending: 1, approved: 0 };
          return riskWeight[b.status] - riskWeight[a.status];
        }
        return b.submittedDate.localeCompare(a.submittedDate);
      });
  };

  const selectedTabSuppliers = getSupplierRows(activeTab === 'wechat' ? 'all' : activeTab);
  const countByStatus = (status: SupplierTab) => supplierDataByTab(status).length;
  const totalPages = Math.max(1, Math.ceil(selectedTabSuppliers.length / itemsPerPage));
  const pageStart = (Math.min(currentPage, totalPages) - 1) * itemsPerPage;
  const selectedMetrics = {
    total: selectedTabSuppliers.length,
    materialsReady: selectedTabSuppliers.filter((supplier) => supplier.status === 'pending' && supplier.auditStage === 'company').length,
    productCount: selectedTabSuppliers.reduce((total, supplier) => total + supplier.productCount, 0),
    relatedCount: selectedTabSuppliers.reduce((total, supplier) => total + (supplier.wechatAccounts?.length || 0) + (supplier.groupMemberships?.length || 0), 0)
  };

  const renderSupplierRegister = (suppliers: Supplier[]) => (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {displayMode === 'card' ? (
        <div className="space-y-3 p-4">
          {suppliers.slice(pageStart, pageStart + itemsPerPage).map((supplier, index) => (
            <SupplierCard
              key={supplier.id}
              supplier={supplier}
              index={index}
              type={supplier.status === 'blacklist' ? 'blacklist' : supplier.status}
              onAudit={(current) => { setSelectedSupplier(current); setShowAuditWorkflow(true); }}
              onView={(current) => { setSelectedSupplier(current); setShowAuditWorkflow(true); }}
              onProduct={(current) => { setSelectedSupplierForProducts(current); setShowProductDetail(true); }}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px]">
            <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">供应商</th>
                <th className="px-4 py-3 font-medium">准入状态与 SLA</th>
                <th className="px-4 py-3 font-medium">资料与风险</th>
                <th className="px-4 py-3 font-medium">货品生命周期</th>
                <th className="px-4 py-3 font-medium">关系运营</th>
                <th className="px-4 py-3 text-right font-medium">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {suppliers.slice(pageStart, pageStart + itemsPerPage).map((supplier) => {
                const uploaded = supplier.productCount;
                const supplied = Math.round(uploaded * 0.72);
                const listed = Math.round(supplied * 0.68);
                const onSale = Math.round(listed * 0.64);
                const wechatCount = supplier.wechatAccounts?.filter((account) => account.isFriend).length || 0;
                const groupCount = supplier.groupMemberships?.length || 0;
                const riskText = supplier.status === 'blacklist'
                  ? '合作已冻结'
                  : supplier.status === 'rejected'
                    ? '可补资料重提'
                    : '资质待核验';

                return (
                  <tr key={supplier.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <button onClick={() => { setSelectedSupplier(supplier); setShowAuditWorkflow(true); }} className="text-left">
                        <div className="font-medium text-slate-900">{supplier.shortName || supplier.companyName}</div>
                        <div className="mt-1 text-xs text-slate-500">{supplier.name} · {supplier.contactPerson}</div>
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className={`inline-flex rounded-full border px-2 py-1 text-xs font-medium ${supplierStatusClass[supplier.status]}`}>{supplierStatusLabel[supplier.status]}</div>
                      <div className="mt-1 text-xs text-slate-500">{auditStageLabel(supplier)} · {supplier.submittedDate}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-slate-700">{supplier.category} · {supplier.productType || '普通商品'}</div>
                      <div className={`mt-1 text-xs ${supplier.status === 'blacklist' || supplier.status === 'rejected' ? 'text-rose-600' : 'text-slate-500'}`}>{riskText}</div>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => { setSelectedSupplierForProducts(supplier); setProductDetailInitialTab('products'); setShowProductDetail(true); }} className="flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-blue-700">
                        <span>上传 {uploaded}</span><span className="text-slate-300">/</span><span>供品 {supplied}</span><span className="text-slate-300">/</span><span>上架 {listed}</span><span className="text-slate-300">/</span><span>在售 {onSale}</span>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700">
                      <span>{wechatCount} 个微信</span><span className="mx-1.5 text-slate-300">·</span><span>{groupCount} 个服务群</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        {supplier.status === 'pending' && <button onClick={() => { setSelectedSupplier(supplier); setShowAuditWorkflow(true); }} className="rounded-md bg-slate-950 px-3 py-1.5 text-xs font-medium text-[#ccff00] hover:bg-slate-800">审核</button>}
                        <button onClick={() => { setSelectedSupplier(supplier); setShowAuditWorkflow(true); }} className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">详情</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {suppliers.length === 0 && <div className="py-16 text-center text-sm text-slate-500">当前条件下没有供应商记录</div>}
    </div>
  );

  const renderPendingList = () => renderAllSuppliers(supplierDataByTab('pending'), 'pending');
  const renderPendingList_OLD = () => (
    <div className="space-y-4">
      {displayMode === 'list' ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto overflow-y-auto max-h-[calc(100vh-300px)]">
          <table className="w-full min-w-[1200px]">
            <thead className="bg-gradient-to-r from-gray-50 to-slate-50 border-b-2 border-gray-200 sticky top-0 z-10">
              <tr>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[50px] whitespace-nowrap">序号</th>
                <th className="px-2 py-3 text-left text-xs font-bold text-gray-700 w-[200px] whitespace-nowrap">供应商信息</th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[120px] whitespace-nowrap">微信信息</th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[50px] whitespace-nowrap">状态/操作</th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[80px] whitespace-nowrap">扫码次数</th>
                <th className="px-2 py-3 text-left text-xs font-bold text-gray-700 w-[250px] whitespace-nowrap">
                  <div>AI监测已添加微信</div>
                  <div className="text-[10px] text-gray-500 font-normal">点击添加 (自动计数) · 状态切换</div>
                </th>
                <th className="px-2 py-3 text-left text-xs font-bold text-gray-700 w-[200px] whitespace-nowrap">
                  <div>所在群组</div>
                  <div className="text-[10px] text-gray-500 font-normal">群名称（点击查看二维码）</div>
                </th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[100px] whitespace-nowrap">
                   <div className="flex items-center justify-center gap-1 cursor-pointer">
                    <span>商品数据</span>
                    <AlertCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(() => { const supplier = {} as any; const index = 0;
                // Status cycling logic
                const wechatStatusIdx = addAttemptCounts[`status-${supplier.id}-wechat`] || 0;
                const workStatusIdx = addAttemptCounts[`status-${supplier.id}-work`] || 0;
                const statuses = ['未添加', '已邀请', '已通过', '已拒绝', '黑名单'];
                
                return (
                  <tr key={supplier.id} className="hover:bg-gray-50 transition-colors group">
                    {/* Index */}
                    <td className="px-2 py-3 text-center">
                      <span className="inline-block w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-xs font-bold leading-6">
                        {index + 1}
                      </span>
                    </td>
                    
                    {/* Supplier Info */}
                    <td className="px-2 py-3">
                      <div 
                        className="flex flex-col gap-1 cursor-pointer group hover:bg-gray-50 p-1 rounded-md transition-colors -m-1"
                        onClick={() => {
                          setSelectedSupplier(supplier);
                          setShowAuditWorkflow(true);
                        }}
                        title="点击查看供应商详情"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900 text-sm whitespace-nowrap group-hover:text-blue-600 transition-colors">{supplier.companyName}</span>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium whitespace-nowrap bg-orange-100 text-orange-700`}>
                            待审核
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 whitespace-nowrap">{supplier.name}</div>
                        <div className="flex items-center gap-2 text-xs text-gray-600 whitespace-nowrap">
                          <span>{supplier.contactPerson}</span>
                          <span className="text-gray-300">|</span>
                          <span>{supplier.phone}</span>
                        </div>
                      </div>
                    </td>

                    {/* WeChat Info */}
                    <td className="px-2 py-3 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <img
                          src={supplier.wechatAvatar}
                          alt={supplier.wechatName}
                          className="w-10 h-10 rounded-lg object-cover border border-gray-200"
                        />
                        <span className="text-xs font-medium text-gray-700 whitespace-nowrap max-w-[100px] truncate">
                          {supplier.wechatName}
                        </span>
                      </div>
                    </td>

                    {/* Scan Count */}
                    <td className="px-2 py-3 text-center">
                      <span className="inline-block px-2 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-bold">
                        {Math.floor(Math.random() * 5)} 次
                      </span>
                    </td>

                    {/* AI Added Status */}
                    <td className="px-2 py-3">
                      <div className="flex flex-col gap-2">
                        {/* Personal WeChat */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`${supplier.id}-wechat`]: (prev[`${supplier.id}-wechat`] || 0) + 1 }))}
                            className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 hover:bg-green-100 rounded border border-green-200 text-xs transition-all whitespace-nowrap"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>添加微信</span>
                            {addAttemptCounts[`${supplier.id}-wechat`] > 0 && (
                              <span className="ml-0.5 bg-green-200 px-1 rounded-full text-[9px]">
                                {addAttemptCounts[`${supplier.id}-wechat`]}
                              </span>
                            )}
                          </button>
                          <div 
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`status-${supplier.id}-wechat`]: ((prev[`status-${supplier.id}-wechat`] || 0) + 1) % statuses.length }))}
                            className={`cursor-pointer px-2 py-1 rounded text-xs font-medium border select-none whitespace-nowrap transition-colors ${
                              statuses[wechatStatusIdx] === '已通过' ? 'bg-green-100 text-green-700 border-green-200' :
                              statuses[wechatStatusIdx] === '已邀请' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                              statuses[wechatStatusIdx] === '已拒绝' ? 'bg-red-100 text-red-700 border-red-200' :
                              'bg-gray-100 text-gray-600 border-gray-200'
                            }`}
                          >
                            {statuses[wechatStatusIdx]}
                          </div>
                        </div>

                        {/* Work WeChat */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`${supplier.id}-work`]: (prev[`${supplier.id}-work`] || 0) + 1 }))}
                            className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded border border-blue-200 text-xs transition-all whitespace-nowrap"
                          >
                            <Building2 className="w-3 h-3" />
                            <span>添加企微</span>
                            {addAttemptCounts[`${supplier.id}-work`] > 0 && (
                              <span className="ml-0.5 bg-blue-200 px-1 rounded-full text-[9px]">
                                {addAttemptCounts[`${supplier.id}-work`]}
                              </span>
                            )}
                          </button>
                          <div 
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`status-${supplier.id}-work`]: ((prev[`status-${supplier.id}-work`] || 0) + 1) % statuses.length }))}
                            className={`cursor-pointer px-2 py-1 rounded text-xs font-medium border select-none whitespace-nowrap transition-colors ${
                              statuses[workStatusIdx] === '已通过' ? 'bg-green-100 text-green-700 border-green-200' :
                              statuses[workStatusIdx] === '已邀请' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                              'bg-gray-100 text-gray-600 border-gray-200'
                            }`}
                          >
                            {statuses[workStatusIdx]}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Groups */}
                    <td className="px-2 py-3">
                      <div className="flex flex-col gap-1.5">
                        {[1, 2].map((i) => (
                          <div key={i} className="flex items-center gap-2 bg-gray-50 px-2 py-1.5 rounded border border-gray-100">
                            <QrCode className="w-3.5 h-3.5 text-purple-500 flex-shrink-0" />
                            <span className="text-xs text-gray-700 whitespace-nowrap truncate max-w-[120px]">
                              {supplier.shortName || supplier.name} 交流群 {i}
                            </span>
                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-green-500"></div>
                          </div>
                        ))}
                      </div>
                    </td>

                    {/* Product Data */}
                    <td className="px-2 py-3 text-center">
                      <button 
                        onClick={() => { setSelectedSupplierForProducts(supplier); setShowProductList(true); }}
                        className="inline-flex items-center justify-center gap-1 px-2 py-1 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-md text-xs font-medium transition-colors whitespace-nowrap"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{supplier.productCount}款</span>
                      </button>
                    </td>

                    {/* Operation */}
                    <td className="px-2 py-3 text-center">
                      <button
                        onClick={() => {
                          setSelectedSupplier(supplier);
                          setShowAuditWorkflow(true);
                        }}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-medium transition-colors whitespace-nowrap shadow-sm"
                      >
                        审核
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
      /* 待审核列表 */
      <div className="space-y-3">
        {pendingSuppliers.slice(0, itemsPerPage).map((supplier, index) => {
          // 待审核供应商渲染逻辑 - LIST1 [QR1]
          return (
          <div
            key={supplier.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="px-3 py-2">
              <div className="flex gap-2">
                {/* 左侧：序号、申请信息和微信 - PENDING_LIST */}
                <div className="flex flex-col gap-1 w-32 flex-shrink-0">
                  {/* 序号和时间 */}
                  <div className="bg-gray-50 rounded p-1">
                    <div className="flex items-center gap-1 mb-0.5">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-[8px]">{index + 1}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-[7px] text-gray-500 leading-none">时间</span>
                          <span className="text-[8px] text-gray-900 font-semibold truncate leading-tight">{supplier.submittedDate}</span>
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
                        src={supplier.wechatAvatar}
                        alt={supplier.wechatName}
                        className="w-8 h-8 rounded object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[8px] font-semibold text-gray-900 truncate leading-tight">
                          {supplier.wechatName}
                        </div>
                        <div className="text-[7px] text-green-600 truncate font-medium leading-tight">
                          {supplier.wechatId}
                        </div>
                        <div 
                          className="text-[7px] font-semibold text-blue-900 cursor-pointer hover:bg-green-100 rounded px-0.5 py-0.5 transition-colors leading-tight mt-0.5"
                          onClick={(e) => {
                            e.stopPropagation();
                            const remark = `${supplier.name}-${supplier.shortName || '供应商'}-${supplier.contactPerson}`;
                            const textArea = document.createElement('textarea');
                            textArea.value = remark;
                            textArea.style.position = 'fixed';
                            textArea.style.left = '-999999px';
                            document.body.appendChild(textArea);
                            textArea.select();
                            try {
                              document.execCommand('copy');
                              alert(`已复制备注: ${remark}`);
                            } catch (err) {
                              console.error('复制失败:', err);
                            }
                            document.body.removeChild(textArea);
                          }}
                          title="点击复制备注"
                        >
                          {supplier.name}-{supplier.shortName || '供应商'}-{supplier.contactPerson}
                        </div>
                      </div>
                    </div>

                    {/* 第二行：添加好友按钮 */}
                    <div className="flex gap-1 mb-1 pb-1 border-b border-green-100">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('正在使用微信添加好友...');
                        }}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                      >
                        <MessageSquare className="w-2 h-2 inline mr-0.5" />
                        微信添加
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('正在使用企业微信添加好友...');
                        }}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                      >
                        <Building2 className="w-2 h-2 inline mr-0.5" />
                        企微添加
                      </button>
                    </div>

                    {/* 第三行��服务群二维码和群昵称 */}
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
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            alert('正在打开服务群...');
                          }}
                          className="mt-0.5 w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                        >
                          进群
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 申请版本 */}
                  {supplier.version && supplier.version > 1 && (
                    <div className="bg-orange-50 rounded px-1 py-0.5">
                      <div className="text-[8px] text-orange-600 text-center font-semibold leading-tight">
                        第{supplier.version}次申请
                      </div>
                    </div>
                  )}
                </div>

                {/* 中间：供应商基本信息 */}
                <div className="flex-1 min-w-0 space-y-1 mx-[30px] my-[0px]">
                  {/* 公司名称和分类 */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-0.5 text-sm">{supplier.companyName}</h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-md border border-blue-200 px-2 py-0.5">
                        <span className="text-xs font-semibold text-blue-700">{supplier.category}</span>
                        <span className="text-xs text-gray-400">·</span>
                        <span className="text-xs text-gray-600">{supplier.contactPerson}</span>
                      </div>
                      {supplier.productType && (() => {
                        const style = getProductTypeStyle(supplier.productType);
                        return (
                          <span className={`px-1.5 py-0.5 ${style.bgClass} backdrop-blur-sm text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-md`}>
                            {style.emoji} {supplier.productType}
                          </span>
                        );
                      })()}
                      {supplier.purchaseType && supplier.purchaseType.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {supplier.purchaseType.map((type, idx) => (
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

                  {/* 推荐关系链和操作按钮 */}
                  <div className="flex items-center gap-2">
                    {/* 推荐关系链 */}
                    <div className="flex-1 bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 rounded-lg border border-purple-200 p-2 m-[0px] px-[8px] py-[2px]">
                      <div className="text-[9px] text-gray-500 mb-1">推荐关系链</div>
                      <div className="flex items-center gap-2">
                        {/* 推荐人 */}
                        <div className="flex items-center gap-1.5">
                          <img
                            src={supplier.referrerWechatAvatar}
                            alt={supplier.referrerWechatName}
                            className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                          />
                          <div>
                            <div className="text-[9px] font-semibold text-gray-900">{supplier.referrerWechatName}</div>
                            <div className="text-[7px] text-purple-600">{supplier.referrerWechatId}</div>
                            {supplier.auditHistory?.referrer?.phone && (
                              <div className="text-[7px] text-gray-500">{supplier.auditHistory?.referrer?.phone}</div>
                            )}
                          </div>
                        </div>

                        <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />

                        {/* 上级 */}
                        <div className="flex items-center gap-1.5">
                          <img
                            src={supplier.auditHistory?.superior?.auditorAvatar}
                            alt={supplier.auditHistory?.superior?.auditor}
                            className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                          />
                          <div>
                            <div className="text-[9px] font-semibold text-gray-900">{supplier.auditHistory?.superior?.auditor}</div>
                            <div className="text-[7px] text-blue-600">上级</div>
                            {supplier.auditHistory?.superior?.phone && (
                              <div className="text-[7px] text-gray-500">{supplier.auditHistory?.superior?.phone}</div>
                            )}
                          </div>
                        </div>

                        <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />

                        {/* 公司 */}
                        <div className="flex items-center gap-1.5">
                          <img
                            src={supplier.auditHistory?.company?.auditorAvatar}
                            alt={supplier.auditHistory?.company?.auditor}
                            className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                          />
                          <div>
                            <div className="text-[9px] font-semibold text-gray-900">{supplier.auditHistory?.company?.auditor}</div>
                            <div className="text-[7px] text-indigo-600">公司</div>
                            {supplier.auditHistory?.company?.phone && (
                              <div className="text-[7px] text-gray-500">{supplier.auditHistory?.company?.phone}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 操作按钮 */}
                    <button
                      onClick={() => {
                        setSelectedSupplier(supplier);
                        setShowAuditWorkflow(true);
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg hover:shadow-lg transition-all text-xs font-medium flex-shrink-0"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      审核
                    </button>
                  </div>
                </div>

                {/* 右侧：审核流程状态 */}
                <div className="w-40 flex-shrink-0 flex flex-col">
                  {/* 当前审核阶段标签 */}
                  <div className={`text-[10px] px-2 py-0.5 rounded-full font-medium mb-1 text-center ${getAuditStageColor(supplier.auditStage)}`}>
                    {getAuditStageText(supplier.auditStage)}
                  </div>

                  {/* 三级审核流程 - 紧凑垂直布局 */}
                  <div className="flex flex-col gap-1 flex-1">
                    {/* 推荐人审核 */}
                    <div className={`rounded-lg p-1 border transition-all ${
                      supplier.auditHistory?.referrer?.status === 'approved'
                        ? 'bg-green-50 border-green-300'
                        : supplier.auditHistory?.referrer?.status === 'pending' && supplier.auditStage === 'referrer'
                        ? 'bg-orange-50 border-orange-300 ring-1 ring-orange-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}>
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.referrer?.auditorAvatar}
                          alt={supplier.auditHistory?.referrer?.auditor}
                          className="w-5 h-5 rounded-full object-cover border border-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-[9px] font-semibold text-gray-700">推荐人</span>
                            <span className="text-[8px] text-gray-600">{supplier.auditHistory?.referrer?.auditor}</span>
                            {supplier.auditHistory?.referrer?.status === 'approved' && (
                              <CheckCircle className="w-2.5 h-2.5 text-green-600" />
                            )}
                            {supplier.auditHistory?.referrer?.status === 'pending' && supplier.auditStage === 'referrer' && (
                              <Clock className="w-2.5 h-2.5 text-orange-600 animate-pulse" />
                            )}
                          </div>
                          {supplier.auditHistory?.referrer?.time ? (
                            <div className="text-[7px] text-green-600 font-medium">✓ {supplier.auditHistory?.referrer?.time}</div>
                          ) : supplier.auditHistory?.referrer?.pendingDays ? (
                            <div className="text-[7px] text-orange-600 font-medium">待审 {supplier.auditHistory?.referrer?.pendingDays}天</div>
                          ) : (
                            <div className="text-[7px] text-gray-400">等待中...</div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 上级审核 */}
                    <div className={`rounded-lg p-1 border transition-all ${
                      supplier.auditHistory?.superior?.status === 'approved'
                        ? 'bg-green-50 border-green-300'
                        : supplier.auditHistory?.superior?.status === 'pending' && supplier.auditStage === 'superior'
                        ? 'bg-blue-50 border-blue-300 ring-1 ring-blue-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}>
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.superior?.auditorAvatar}
                          alt={supplier.auditHistory?.superior?.auditor}
                          className="w-5 h-5 rounded-full object-cover border border-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-[9px] font-semibold text-gray-700">上级</span>
                            <span className="text-[8px] text-gray-600">{supplier.auditHistory?.superior?.auditor}</span>
                            {supplier.auditHistory?.superior?.status === 'approved' && (
                              <CheckCircle className="w-2.5 h-2.5 text-green-600" />
                            )}
                            {supplier.auditHistory?.superior?.status === 'pending' && supplier.auditStage === 'superior' && (
                              <Clock className="w-2.5 h-2.5 text-blue-600 animate-pulse" />
                            )}
                          </div>
                          {supplier.auditHistory?.superior?.time ? (
                            <div className="text-[7px] text-green-600 font-medium">✓ {supplier.auditHistory?.superior?.time}</div>
                          ) : supplier.auditHistory?.superior?.pendingDays ? (
                            <div className="text-[7px] text-blue-600 font-medium">待审 {supplier.auditHistory?.superior?.pendingDays}天</div>
                          ) : (
                            <div className="text-[7px] text-gray-400">等待中...</div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 公司审核 */}
                    <div className={`rounded-lg p-1 border transition-all ${
                      supplier.auditHistory?.company?.status === 'approved'
                        ? 'bg-green-50 border-green-300'
                        : supplier.auditHistory?.company?.status === 'pending' && supplier.auditStage === 'company'
                        ? 'bg-purple-50 border-purple-300 ring-1 ring-purple-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}>
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.company?.auditorAvatar}
                          alt={supplier.auditHistory?.company?.auditor}
                          className="w-5 h-5 rounded-full object-cover border border-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-[9px] font-semibold text-gray-700">公司</span>
                            <span className="text-[8px] text-gray-600">{supplier.auditHistory?.company?.auditor}</span>
                            {supplier.auditHistory?.company?.status === 'approved' && (
                              <CheckCircle className="w-2.5 h-2.5 text-green-600" />
                            )}
                            {supplier.auditHistory?.company?.status === 'pending' && supplier.auditStage === 'company' && (
                              <Clock className="w-2.5 h-2.5 text-purple-600 animate-pulse" />
                            )}
                          </div>
                          {supplier.auditHistory?.company?.time ? (
                            <div className="text-[7px] text-green-600 font-medium">✓ {supplier.auditHistory?.company?.time}</div>
                          ) : supplier.auditHistory?.company?.pendingDays ? (
                            <div className="text-[7px] text-purple-600 font-medium">待审 {supplier.auditHistory?.company?.pendingDays}天</div>
                          ) : (
                            <div className="text-[7px] text-gray-400">等待中...</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
      )}
    </div>
  );

  const renderApprovedList = () => renderAllSuppliers(supplierDataByTab('approved'), 'approved');
  const renderApprovedList_OLD = () => (
    <div className="space-y-4">
      {displayMode === 'list' ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto overflow-y-auto max-h-[calc(100vh-300px)]">
          <table className="w-full min-w-[1200px]">
            <thead className="bg-gradient-to-r from-gray-50 to-slate-50 border-b-2 border-gray-200 sticky top-0 z-10">
              <tr>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[50px] whitespace-nowrap">序号</th>
                <th className="px-2 py-3 text-left text-xs font-bold text-gray-700 w-[200px] whitespace-nowrap">供应商信息</th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[120px] whitespace-nowrap">微信信息</th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[50px] whitespace-nowrap">状态/操作</th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[80px] whitespace-nowrap">扫码次数</th>
                <th className="px-2 py-3 text-left text-xs font-bold text-gray-700 w-[250px] whitespace-nowrap">
                  <div>AI监测已添加微信</div>
                  <div className="text-[10px] text-gray-500 font-normal">点击添加 (自动计数) · 状态切换</div>
                </th>
                <th className="px-2 py-3 text-left text-xs font-bold text-gray-700 w-[200px] whitespace-nowrap">
                  <div>所在群组</div>
                  <div className="text-[10px] text-gray-500 font-normal">群名称（点击查看二维码）</div>
                </th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[100px] whitespace-nowrap">
                   <div className="flex items-center justify-center gap-1 cursor-pointer">
                    <span>商品数据</span>
                    <AlertCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                </th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[120px] whitespace-nowrap">
                  <div>群机器人</div>
                  <div className="text-[10px] text-gray-500 font-normal">AI对账/推送</div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {approvedSuppliers.slice(0, itemsPerPage).map((supplier, index) => {
                // Status cycling logic
                const wechatStatusIdx = addAttemptCounts[`status-${supplier.id}-wechat`] || 0;
                const workStatusIdx = addAttemptCounts[`status-${supplier.id}-work`] || 0;
                const statuses = ['未添加', '已邀请', '已通过', '已拒绝', '黑名单'];
                
                return (
                  <tr key={supplier.id} className="hover:bg-gray-50 transition-colors group">
                    {/* Index */}
                    <td className="px-2 py-3 text-center">
                      <span className="inline-block w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-xs font-bold leading-6">
                        {index + 1}
                      </span>
                    </td>
                    
                    {/* Supplier Info */}
                    <td className="px-2 py-3">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900 text-sm whitespace-nowrap">{supplier.companyName}</span>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium whitespace-nowrap bg-green-100 text-green-700`}>
                            已通过
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 whitespace-nowrap">{supplier.name}</div>
                        <div className="flex items-center gap-2 text-xs text-gray-600 whitespace-nowrap">
                          <span>{supplier.contactPerson}</span>
                          <span className="text-gray-300">|</span>
                          <span>{supplier.phone}</span>
                        </div>
                      </div>
                    </td>

                    {/* WeChat Info */}
                    <td className="px-2 py-3 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <img
                          src={supplier.wechatAvatar}
                          alt={supplier.wechatName}
                          className="w-10 h-10 rounded-lg object-cover border border-gray-200"
                        />
                        <span className="text-xs font-medium text-gray-700 whitespace-nowrap max-w-[100px] truncate">
                          {supplier.wechatName}
                        </span>
                      </div>
                    </td>

                    {/* 状态/操作 */}
                    <td className="px-1 py-1.5 text-center">
                      <div className="flex flex-col gap-1.5 items-center justify-center">
                        <div className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium inline-block whitespace-nowrap ${getAuditStageColor(supplier.auditStage)}`}>
                          {getAuditStageText(supplier.auditStage)}
                        </div>
                        <div className="flex items-center justify-center gap-2 w-full px-1">
                            {supplier.status === 'pending' ? (
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedSupplier(supplier);
                                  setShowAuditWorkflow(true);
                                }}
                                className="px-2.5 py-0.5 text-[10px] bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors shadow-sm whitespace-nowrap"
                              >
                                审核
                              </button>
                            ) : (
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedSupplier(supplier);
                                  setShowAuditWorkflow(true);
                                }}
                                className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                title="查看详情"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            )}
                            <button 
                              className="px-2 py-0.5 text-[10px] text-gray-600 border border-gray-200 rounded hover:bg-gray-50 hover:text-gray-900 transition-colors whitespace-nowrap"
                              title="更多操作"
                              onClick={(e) => e.stopPropagation()}
                            >
                              操作
                            </button>
                        </div>
                      </div>
                    </td>

                    {/* Scan Count */}
                    <td className="px-2 py-3 text-center">
                      <span className="inline-block px-2 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-bold">
                        {Math.floor(Math.random() * 20) + 5} 次
                      </span>
                    </td>

                    {/* AI Added Status */}
                    <td className="px-2 py-3">
                      <div className="flex flex-col gap-2">
                        {/* Personal WeChat */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`${supplier.id}-wechat`]: (prev[`${supplier.id}-wechat`] || 0) + 1 }))}
                            className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 hover:bg-green-100 rounded border border-green-200 text-xs transition-all whitespace-nowrap"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>添加微信</span>
                            {addAttemptCounts[`${supplier.id}-wechat`] > 0 && (
                              <span className="ml-0.5 bg-green-200 px-1 rounded-full text-[9px]">
                                {addAttemptCounts[`${supplier.id}-wechat`]}
                              </span>
                            )}
                          </button>
                          <div 
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`status-${supplier.id}-wechat`]: ((prev[`status-${supplier.id}-wechat`] || 0) + 1) % statuses.length }))}
                            className={`cursor-pointer px-2 py-1 rounded text-xs font-medium border select-none whitespace-nowrap transition-colors ${
                              statuses[wechatStatusIdx] === '已通过' ? 'bg-green-100 text-green-700 border-green-200' :
                              statuses[wechatStatusIdx] === '已邀请' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                              statuses[wechatStatusIdx] === '已拒绝' ? 'bg-red-100 text-red-700 border-red-200' :
                              'bg-gray-100 text-gray-600 border-gray-200'
                            }`}
                          >
                            {statuses[wechatStatusIdx]}
                          </div>
                        </div>

                        {/* Work WeChat */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`${supplier.id}-work`]: (prev[`${supplier.id}-work`] || 0) + 1 }))}
                            className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded border border-blue-200 text-xs transition-all whitespace-nowrap"
                          >
                            <Building2 className="w-3 h-3" />
                            <span>添加企微</span>
                            {addAttemptCounts[`${supplier.id}-work`] > 0 && (
                              <span className="ml-0.5 bg-blue-200 px-1 rounded-full text-[9px]">
                                {addAttemptCounts[`${supplier.id}-work`]}
                              </span>
                            )}
                          </button>
                          <div 
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`status-${supplier.id}-work`]: ((prev[`status-${supplier.id}-work`] || 0) + 1) % statuses.length }))}
                            className={`cursor-pointer px-2 py-1 rounded text-xs font-medium border select-none whitespace-nowrap transition-colors ${
                              statuses[workStatusIdx] === '已通过' ? 'bg-green-100 text-green-700 border-green-200' :
                              statuses[workStatusIdx] === '已邀请' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                              'bg-gray-100 text-gray-600 border-gray-200'
                            }`}
                          >
                            {statuses[workStatusIdx]}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Groups */}
                    <td className="px-2 py-3">
                      <div className="flex flex-col gap-1.5">
                        {[1, 2].map((i) => (
                          <div key={i} className="flex items-center gap-2 bg-gray-50 px-2 py-1.5 rounded border border-gray-100">
                            <QrCode className="w-3.5 h-3.5 text-purple-500 flex-shrink-0" />
                            <span className="text-xs text-gray-700 whitespace-nowrap truncate max-w-[120px]">
                              {supplier.shortName || supplier.name} 交流群 {i}
                            </span>
                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-green-500"></div>
                          </div>
                        ))}
                      </div>
                    </td>

                    {/* Product Data */}
                    <td className="px-2 py-3 text-center">
                      <button 
                        onClick={() => { setSelectedSupplierForProducts(supplier); setShowProductList(true); }}
                        className="inline-flex items-center justify-center gap-1 px-2 py-1 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-md text-xs font-medium transition-colors whitespace-nowrap"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{supplier.productCount}款</span>
                      </button>
                    </td>

                    {/* Bot Status */}
                    <td className="px-2 py-3 text-center">
                      <div className="flex flex-col items-center gap-1">
                         <span className="text-xs text-green-600 font-medium whitespace-nowrap">● 运行中</span>
                         <button className="text-[10px] text-gray-500 hover:text-blue-600 underline whitespace-nowrap">
                           查看日志
                         </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
      /* 已通过列表 */
      <div className="space-y-3">
        {approvedSuppliers.slice(0, itemsPerPage).map((supplier, index) => { /* LIST2 [QR2] */
          return (
          <div
            key={supplier.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="px-3 py-2">
              <div className="flex gap-2">
                {/* 左侧：序号、申请信息和微信 - APPROVED_LIST */}
                <div className="flex flex-col gap-1 w-32 flex-shrink-0">
                  {/* 序号和时间 */}
                  <div className="bg-gray-50 rounded p-1">
                    <div className="flex items-center gap-1 mb-0.5">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-[8px]">{index + 1}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-[7px] text-gray-500 leading-none">通过时间</span>
                          <span className="text-[8px] text-gray-900 font-semibold truncate leading-tight">{supplier.approvedDate || supplier.submittedDate}</span>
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
                        src={supplier.wechatAvatar}
                        alt={supplier.wechatName}
                        className="w-8 h-8 rounded object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[8px] font-semibold text-gray-900 truncate leading-tight">
                          {supplier.wechatName}
                        </div>
                        <div className="text-[7px] text-green-600 truncate font-medium leading-tight">
                          {supplier.wechatId}
                        </div>
                        <div 
                          className="text-[7px] font-semibold text-blue-900 cursor-pointer hover:bg-green-100 rounded px-0.5 py-0.5 transition-colors leading-tight mt-0.5"
                          onClick={(e) => {
                            e.stopPropagation();
                            const remark = `${supplier.name}-${supplier.shortName || '供应商'}-${supplier.contactPerson}`;
                            const textArea = document.createElement('textarea');
                            textArea.value = remark;
                            textArea.style.position = 'fixed';
                            textArea.style.left = '-999999px';
                            document.body.appendChild(textArea);
                            textArea.select();
                            try {
                              document.execCommand('copy');
                              alert(`已复制备注: ${remark}`);
                            } catch (err) {
                              console.error('复制失败:', err);
                            }
                            document.body.removeChild(textArea);
                          }}
                          title="点击复制备注"
                        >
                          {supplier.name}-{supplier.shortName || '供应商'}-{supplier.contactPerson}
                        </div>
                      </div>
                    </div>

                    {/* 第二行：添加好友按钮 */}
                    <div className="flex gap-1 mb-1 pb-1 border-b border-green-100">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('正在使用微信添加好友...');
                        }}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                      >
                        <MessageSquare className="w-2 h-2 inline mr-0.5" />
                        微信添加
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('正在使用企业微信添加好友...');
                        }}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                      >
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
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            alert('正在打开服务群...');
                          }}
                          className="mt-0.5 w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                        >
                          进群
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 申请版本 */}
                  {supplier.version && supplier.version > 1 && (
                    <div className="bg-orange-50 rounded px-1 py-0.5">
                      <div className="text-[8px] text-orange-600 text-center font-semibold leading-tight">
                        第{supplier.version}次申请
                      </div>
                    </div>
                  )}
                </div>

                {/* 中间：供应商基本信息 */}
                <div className="flex-1 min-w-0 space-y-1 mx-[30px] my-[0px]">
                  {/* 公司名称和分类 */}
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-bold text-gray-900 text-sm">{supplier.companyName}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="font-semibold text-gray-900 text-sm">{supplier.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-md border border-blue-200 px-2 py-0.5">
                        <span className="text-xs font-semibold text-blue-700">{supplier.category}</span>
                        <span className="text-xs text-gray-400">·</span>
                        <span className="text-xs text-gray-600">{supplier.contactPerson}</span>
                      </div>
                      {supplier.productType && (() => {
                        const style = getProductTypeStyle(supplier.productType);
                        return (
                          <span className={`px-1.5 py-0.5 ${style.bgClass}/90 backdrop-blur-sm text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-md`}>
                            {style.emoji} {supplier.productType}
                          </span>
                        );
                      })()}
                      {supplier.purchaseType && supplier.purchaseType.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {supplier.purchaseType.map((type, idx) => (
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

                  {/* 推荐关系链和操作区域 */}
                  <div className="flex items-center gap-2">
                    {/* 推荐关系链 */}
                    <div className="flex-1 bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-lg border border-green-200 p-2 m-[0px] px-[8px] py-[2px]">
                      <div className="text-[9px] text-gray-500 mb-1">推荐关系链</div>
                      <div className="flex items-center gap-2">
                        {/* 推荐人 */}
                        <div className="flex items-center gap-1.5">
                          <img
                            src={supplier.referrerWechatAvatar}
                            alt={supplier.referrerWechatName}
                            className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                          />
                          <div>
                            <div className="text-[9px] font-semibold text-gray-900">{supplier.referrerWechatName}</div>
                            <div className="text-[7px] text-green-600">{supplier.referrerWechatId}</div>
                            {supplier.auditHistory?.referrer?.phone && (
                              <div className="text-[7px] text-gray-500">{supplier.auditHistory?.referrer?.phone}</div>
                            )}
                          </div>
                        </div>

                        <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />

                        {/* 上级 */}
                        <div className="flex items-center gap-1.5">
                          <img
                            src={supplier.auditHistory?.superior?.auditorAvatar}
                            alt={supplier.auditHistory?.superior?.auditor}
                            className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                          />
                          <div>
                            <div className="text-[9px] font-semibold text-gray-900">{supplier.auditHistory?.superior?.auditor}</div>
                            <div className="text-[7px] text-blue-600">上级</div>
                            {supplier.auditHistory?.superior?.phone && (
                              <div className="text-[7px] text-gray-500">{supplier.auditHistory?.superior?.phone}</div>
                            )}
                          </div>
                        </div>

                        <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />

                        {/* 公司 */}
                        <div className="flex items-center gap-1.5">
                          <img
                            src={supplier.auditHistory?.company?.auditorAvatar}
                            alt={supplier.auditHistory?.company?.auditor}
                            className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                          />
                          <div>
                            <div className="text-[9px] font-semibold text-gray-900">{supplier.auditHistory?.company?.auditor}</div>
                            <div className="text-[7px] text-indigo-600">公司</div>
                            {supplier.auditHistory?.company?.phone && (
                              <div className="text-[7px] text-gray-500">{supplier.auditHistory?.company?.phone}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 交易额和操作按钮区域 */}
                    <div className="flex flex-col gap-1.5 pt-[0px] pr-[0px] pb-[0px] pl-[-40px] px-[-40px] py-[0px]">
                      {/* 交易额 */}
                      <div className="flex items-center gap-1 text-xs">
                        <DollarSign className="w-3.5 h-3.5 text-green-500" />
                        <span className="text-gray-500">交易额:</span>
                        <span className="font-semibold text-green-600">¥{(supplier.totalRevenue / 10000).toFixed(1)}万</span>
                      </div>

                      {/* 操作按钮 */}
                      <button 
                        onClick={() => {
                          setSelectedSupplierForProducts(supplier);
                          setShowProductDetail(true);
                        }}
                        className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all text-xs font-medium group whitespace-nowrap"
                        title={`查看该供应商的${supplier.productCount}个在售商品`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                        <span>查看商品</span>
                        <span className="ml-0.5 px-1.5 py-0.5 bg-white/20 rounded text-[10px] font-bold">
                          {supplier.productCount}
                        </span>
                      </button>
                    </div>
                  </div>

                </div>

                {/* 右侧：审核流程状态（已通过） */}
                <div className="w-40 flex-shrink-0 flex flex-col">
                  <div className="text-[10px] px-2 py-0.5 rounded-full font-medium mb-1 text-center bg-green-100 text-green-700">
                    ✓ 审核已通过
                  </div>

                  {/* 三级审核流程 - 全部已通过 */}
                  <div className="flex flex-col gap-1 flex-1">
                    {/* 推荐人审核 */}
                    <div className="rounded-lg p-1.5 border bg-green-50 border-green-300">
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.referrer?.auditorAvatar}
                          alt={supplier.auditHistory?.referrer?.auditor}
                          className="w-6 h-6 rounded-full object-cover border border-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-0.5">
                            <span className="text-[9px] font-semibold text-gray-700">推荐人审核</span>
                            <CheckCircle className="w-2.5 h-2.5 text-green-600" />
                          </div>
                          <div className="text-[8px] text-gray-600">{supplier.auditHistory?.referrer?.auditor}</div>
                          <div className="text-[7px] text-green-600 font-medium">✓ 已通过</div>
                        </div>
                      </div>
                    </div>

                    {/* 上级审核 */}
                    <div className="rounded-lg p-1.5 border bg-green-50 border-green-300">
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.superior?.auditorAvatar}
                          alt={supplier.auditHistory?.superior?.auditor}
                          className="w-6 h-6 rounded-full object-cover border border-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-0.5">
                            <span className="text-[9px] font-semibold text-gray-700">上级审核</span>
                            <CheckCircle className="w-2.5 h-2.5 text-green-600" />
                          </div>
                          <div className="text-[8px] text-gray-600">{supplier.auditHistory?.superior?.auditor}</div>
                          <div className="text-[7px] text-green-600 font-medium">✓ 已通过</div>
                        </div>
                      </div>
                    </div>

                    {/* 公司审核 */}
                    <div className="rounded-lg p-1.5 border bg-green-50 border-green-300">
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.company?.auditorAvatar}
                          alt={supplier.auditHistory?.company?.auditor}
                          className="w-6 h-6 rounded-full object-cover border border-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-0.5">
                            <span className="text-[9px] font-semibold text-gray-700">公司审核</span>
                            <CheckCircle className="w-2.5 h-2.5 text-green-600" />
                          </div>
                          <div className="text-[8px] text-gray-600">{supplier.auditHistory?.company?.auditor}</div>
                          <div className="text-[7px] text-green-600 font-medium">✓ 已通过</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
      )}
    </div>
  );

  const renderRejectedList = () => renderAllSuppliers(supplierDataByTab('rejected'), 'rejected');
  const renderRejectedList_OLD = () => (
    <div className="space-y-4">
      {displayMode === 'list' ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto overflow-y-auto max-h-[calc(100vh-300px)]">
          <table className="w-full min-w-[1200px]">
            <thead className="bg-gradient-to-r from-gray-50 to-slate-50 border-b-2 border-gray-200 sticky top-0 z-10">
              <tr>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[50px] whitespace-nowrap">序号</th>
                <th className="px-2 py-3 text-left text-xs font-bold text-gray-700 w-[200px] whitespace-nowrap">供应商信息</th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[120px] whitespace-nowrap">微信信息</th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[50px] whitespace-nowrap">状态/操作</th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[80px] whitespace-nowrap">扫码次数</th>
                <th className="px-2 py-3 text-left text-xs font-bold text-gray-700 w-[250px] whitespace-nowrap">
                  <div>AI监测已添加微信</div>
                  <div className="text-[10px] text-gray-500 font-normal">点击添加 (自动计数) · 状态切换</div>
                </th>
                <th className="px-2 py-3 text-left text-xs font-bold text-gray-700 w-[200px] whitespace-nowrap">
                  <div>所在群组</div>
                  <div className="text-[10px] text-gray-500 font-normal">群名称（点击查看二维码）</div>
                </th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[100px] whitespace-nowrap">
                   <div className="flex items-center justify-center gap-1 cursor-pointer">
                    <span>商品数据</span>
                    <AlertCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                </th>
                <th className="px-2 py-3 text-center text-xs font-bold text-gray-700 w-[120px] whitespace-nowrap">
                  <div>操作</div>
                  <div className="text-[10px] text-gray-500 font-normal">重新提交</div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rejectedSuppliers.slice(0, itemsPerPage).map((supplier, index) => {
                // Status cycling logic
                const wechatStatusIdx = addAttemptCounts[`status-${supplier.id}-wechat`] || 0;
                const workStatusIdx = addAttemptCounts[`status-${supplier.id}-work`] || 0;
                const statuses = ['未添加', '已邀请', '已通过', '已拒绝', '黑名单'];
                
                return (
                  <tr key={supplier.id} className="hover:bg-gray-50 transition-colors group">
                    {/* Index */}
                    <td className="px-2 py-3 text-center">
                      <span className="inline-block w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-xs font-bold leading-6">
                        {index + 1}
                      </span>
                    </td>
                    
                    {/* Supplier Info */}
                    <td className="px-2 py-3">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900 text-sm whitespace-nowrap">{supplier.companyName}</span>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium whitespace-nowrap bg-red-100 text-red-700`}>
                            已拒绝
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 whitespace-nowrap">{supplier.name}</div>
                        <div className="flex items-center gap-2 text-xs text-gray-600 whitespace-nowrap">
                          <span>{supplier.contactPerson}</span>
                          <span className="text-gray-300">|</span>
                          <span>{supplier.phone}</span>
                        </div>
                        {supplier.rejectionReason && (
                             <div className="text-xs text-red-500 mt-1 max-w-[180px] truncate" title={supplier.rejectionReason}>
                                 原因: {supplier.rejectionReason}
                             </div>
                        )}
                      </div>
                    </td>

                    {/* WeChat Info */}
                    <td className="px-2 py-3 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <img
                          src={supplier.wechatAvatar}
                          alt={supplier.wechatName}
                          className="w-10 h-10 rounded-lg object-cover border border-gray-200"
                        />
                        <span className="text-xs font-medium text-gray-700 whitespace-nowrap max-w-[100px] truncate">
                          {supplier.wechatName}
                        </span>
                      </div>
                    </td>

                    {/* 状态/操作 */}
                    <td className="px-1 py-1.5 text-center">
                      <div className="flex flex-col gap-1.5 items-center justify-center">
                        <div className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium inline-block whitespace-nowrap ${getAuditStageColor(supplier.auditStage)}`}>
                          {getAuditStageText(supplier.auditStage)}
                        </div>
                        <div className="flex items-center justify-center gap-2 w-full px-1">
                            {supplier.status === 'pending' ? (
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedSupplier(supplier);
                                  setShowAuditWorkflow(true);
                                }}
                                className="px-2.5 py-0.5 text-[10px] bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors shadow-sm whitespace-nowrap"
                              >
                                审核
                              </button>
                            ) : (
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedSupplier(supplier);
                                  setShowAuditWorkflow(true);
                                }}
                                className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                title="查看详情"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            )}
                            <button 
                              className="px-2 py-0.5 text-[10px] text-gray-600 border border-gray-200 rounded hover:bg-gray-50 hover:text-gray-900 transition-colors whitespace-nowrap"
                              title="更多操作"
                              onClick={(e) => e.stopPropagation()}
                            >
                              操作
                            </button>
                        </div>
                      </div>
                    </td>

                    {/* Scan Count */}
                    <td className="px-2 py-3 text-center">
                      <span className="inline-block px-2 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-bold">
                        {Math.floor(Math.random() * 5)} 次
                      </span>
                    </td>

                    {/* AI Added Status */}
                    <td className="px-2 py-3">
                      <div className="flex flex-col gap-2">
                        {/* Personal WeChat */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`${supplier.id}-wechat`]: (prev[`${supplier.id}-wechat`] || 0) + 1 }))}
                            className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 hover:bg-green-100 rounded border border-green-200 text-xs transition-all whitespace-nowrap"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>添加微信</span>
                            {addAttemptCounts[`${supplier.id}-wechat`] > 0 && (
                              <span className="ml-0.5 bg-green-200 px-1 rounded-full text-[9px]">
                                {addAttemptCounts[`${supplier.id}-wechat`]}
                              </span>
                            )}
                          </button>
                          <div 
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`status-${supplier.id}-wechat`]: ((prev[`status-${supplier.id}-wechat`] || 0) + 1) % statuses.length }))}
                            className={`cursor-pointer px-2 py-1 rounded text-xs font-medium border select-none whitespace-nowrap transition-colors ${
                              statuses[wechatStatusIdx] === '已通过' ? 'bg-green-100 text-green-700 border-green-200' :
                              statuses[wechatStatusIdx] === '已邀请' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                              statuses[wechatStatusIdx] === '已拒绝' ? 'bg-red-100 text-red-700 border-red-200' :
                              'bg-gray-100 text-gray-600 border-gray-200'
                            }`}
                          >
                            {statuses[wechatStatusIdx]}
                          </div>
                        </div>

                        {/* Work WeChat */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`${supplier.id}-work`]: (prev[`${supplier.id}-work`] || 0) + 1 }))}
                            className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded border border-blue-200 text-xs transition-all whitespace-nowrap"
                          >
                            <Building2 className="w-3 h-3" />
                            <span>添加企微</span>
                            {addAttemptCounts[`${supplier.id}-work`] > 0 && (
                              <span className="ml-0.5 bg-blue-200 px-1 rounded-full text-[9px]">
                                {addAttemptCounts[`${supplier.id}-work`]}
                              </span>
                            )}
                          </button>
                          <div 
                            onClick={() => setAddAttemptCounts(prev => ({ ...prev, [`status-${supplier.id}-work`]: ((prev[`status-${supplier.id}-work`] || 0) + 1) % statuses.length }))}
                            className={`cursor-pointer px-2 py-1 rounded text-xs font-medium border select-none whitespace-nowrap transition-colors ${
                              statuses[workStatusIdx] === '已通过' ? 'bg-green-100 text-green-700 border-green-200' :
                              statuses[workStatusIdx] === '已邀请' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                              'bg-gray-100 text-gray-600 border-gray-200'
                            }`}
                          >
                            {statuses[workStatusIdx]}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Groups */}
                    <td className="px-2 py-3">
                      <div className="flex flex-col gap-1.5">
                        {[1, 2].map((i) => (
                          <div key={i} className="flex items-center gap-2 bg-gray-50 px-2 py-1.5 rounded border border-gray-100">
                            <QrCode className="w-3.5 h-3.5 text-purple-500 flex-shrink-0" />
                            <span className="text-xs text-gray-700 whitespace-nowrap truncate max-w-[120px]">
                              {supplier.shortName || supplier.name} 交流群 {i}
                            </span>
                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-green-500"></div>
                          </div>
                        ))}
                      </div>
                    </td>

                    {/* Product Data */}
                    <td className="px-2 py-3 text-center">
                      <button 
                        onClick={() => { setSelectedSupplierForProducts(supplier); setShowProductList(true); }}
                        className="inline-flex items-center justify-center gap-1 px-2 py-1 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-md text-xs font-medium transition-colors whitespace-nowrap"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{supplier.productCount}款</span>
                      </button>
                    </td>

                    {/* Operation */}
                    <td className="px-2 py-3 text-center">
                      <button
                        onClick={() => {
                            setResubmitSupplier(supplier);
                            setResubmitData({
                            companyName: supplier.companyName,
                            shortName: supplier.shortName || '',
                            contactPerson: supplier.contactPerson,
                            phone: supplier.phone,
                            email: supplier.email,
                            address: supplier.address,
                            category: supplier.category,
                            productType: supplier.productType || '',
                            purchaseType: supplier.purchaseType || []
                            });
                            setShowResubmitModal(true);
                        }}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-medium transition-colors whitespace-nowrap shadow-sm"
                      >
                        重新提交
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
      <div className="space-y-3">
        {rejectedSuppliers.slice(0, itemsPerPage).map((supplier, index) => {
          return (
          <div
            key={supplier.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="px-3 py-2">
              <div className="flex gap-2">
                {/* 左侧：序号、申请信息和微信 - REJECTED_LIST */}
                <div className="flex flex-col gap-1 w-32 flex-shrink-0">
                  {/* 序号和时间 */}
                  <div className="bg-gray-50 rounded p-1">
                    <div className="flex items-center gap-1 mb-0.5">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-[8px]">{index + 1}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-[7px] text-gray-500 leading-none">拒绝时间</span>
                          <span className="text-[8px] text-gray-900 font-semibold truncate leading-tight">{supplier.submittedDate}</span>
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
                        src={supplier.wechatAvatar}
                        alt={supplier.wechatName}
                        className="w-8 h-8 rounded object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[8px] font-semibold text-gray-900 truncate leading-tight">
                          {supplier.wechatName}
                        </div>
                        <div className="text-[7px] text-green-600 truncate font-medium leading-tight">
                          {supplier.wechatId}
                        </div>
                        <div 
                          className="text-[7px] font-semibold text-blue-900 cursor-pointer hover:bg-green-100 rounded px-0.5 py-0.5 transition-colors leading-tight mt-0.5"
                          onClick={(e) => {
                            e.stopPropagation();
                            const remark = `${supplier.name}-${supplier.shortName || '供应商'}-${supplier.contactPerson}`;
                            const textArea = document.createElement('textarea');
                            textArea.value = remark;
                            textArea.style.position = 'fixed';
                            textArea.style.left = '-999999px';
                            document.body.appendChild(textArea);
                            textArea.select();
                            try {
                              document.execCommand('copy');
                              alert(`已复制备注: ${remark}`);
                            } catch (err) {
                              console.error('复制失败:', err);
                            }
                            document.body.removeChild(textArea);
                          }}
                          title="点击复制备注"
                        >
                          {supplier.name}-{supplier.shortName || '供应商'}-{supplier.contactPerson}
                        </div>
                      </div>
                    </div>

                    {/* 第二行：添加好友按钮 */}
                    <div className="flex gap-1 mb-1 pb-1 border-b border-green-100">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('正在使用微信添加好友...');
                        }}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                      >
                        <MessageSquare className="w-2 h-2 inline mr-0.5" />
                        微信添加
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('正在使用企业微信添加好友...');
                        }}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                      >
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
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            alert('正在打开服务群...');
                          }}
                          className="mt-0.5 w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded px-1 py-0.5 text-[7px] font-medium transition-all leading-none"
                        >
                          进群
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 申请版本 */}
                  {supplier.version && supplier.version > 1 && (
                    <div className="bg-orange-50 rounded px-1 py-0.5">
                      <div className="text-[8px] text-orange-600 text-center font-semibold leading-tight">
                        第{supplier.version}次申请
                      </div>
                    </div>
                  )}
                </div>

                {/* 中间：供应商基本信息 */}
                <div className="flex-1 min-w-0 space-y-1 mx-[30px] my-[0px]">
                  {/* 公司名称和分类 */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-0.5 text-sm">{supplier.companyName}</h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-md border border-blue-200 px-2 py-0.5">
                        <span className="text-xs font-semibold text-blue-700">{supplier.category}</span>
                        <span className="text-xs text-gray-400">·</span>
                        <span className="text-xs text-gray-600">{supplier.contactPerson}</span>
                      </div>
                      {supplier.productType && (() => {
                        const style = getProductTypeStyle(supplier.productType);
                        return (
                          <span className={`px-1.5 py-0.5 ${style.bgClass}/90 backdrop-blur-sm text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-md`}>
                            {style.emoji} {supplier.productType}
                          </span>
                        );
                      })()}
                      {supplier.purchaseType && supplier.purchaseType.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {supplier.purchaseType.map((type, idx) => (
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
                  <div className="bg-gradient-to-r from-red-50 via-pink-50 to-rose-50 rounded-lg border border-red-200 p-2 m-[0px] px-[8px] py-[2px]">
                    <div className="text-[9px] text-gray-500 mb-1">推荐关系链</div>
                    <div className="flex items-center gap-2">
                      {/* 推荐人 */}
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.referrerWechatAvatar}
                          alt={supplier.referrerWechatName}
                          className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div>
                          <div className="text-[9px] font-semibold text-gray-900">{supplier.referrerWechatName}</div>
                          <div className="text-[7px] text-red-600">{supplier.referrerWechatId}</div>
                          {supplier.auditHistory?.referrer?.phone && (
                            <div className="text-[7px] text-gray-500">{supplier.auditHistory?.referrer?.phone}</div>
                          )}
                        </div>
                      </div>

                      <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />

                      {/* 上级 */}
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.superior?.auditorAvatar}
                          alt={supplier.auditHistory?.superior?.auditor}
                          className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div>
                          <div className="text-[9px] font-semibold text-gray-900">{supplier.auditHistory?.superior?.auditor}</div>
                          <div className="text-[7px] text-blue-600">上级</div>
                          {supplier.auditHistory?.superior?.phone && (
                            <div className="text-[7px] text-gray-500">{supplier.auditHistory?.superior?.phone}</div>
                          )}
                        </div>
                      </div>

                      <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />

                      {/* 公司 */}
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.company?.auditorAvatar}
                          alt={supplier.auditHistory?.company?.auditor}
                          className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div>
                          <div className="text-[9px] font-semibold text-gray-900">{supplier.auditHistory?.company?.auditor}</div>
                          <div className="text-[7px] text-indigo-600">公司</div>
                          {supplier.auditHistory?.company?.phone && (
                            <div className="text-[7px] text-gray-500">{supplier.auditHistory?.company?.phone}</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 拒绝原因 */}
                  {supplier.rejectionReason && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-2">
                      <div className="flex items-center justify-between mb-0.5">
                        <div className="text-[9px] text-red-600 font-semibold">拒绝原因</div>
                        {supplier.rejectedBy && (
                          <div className="text-[7px] text-gray-500">
                            {supplier.rejectedBy} · {supplier.rejectedAt}
                          </div>
                        )}
                      </div>
                      <div className="text-[10px] text-gray-700">{supplier.rejectionReason}</div>
                    </div>
                  )}

                  {/* 操作按钮 */}
                  <div className="flex items-center gap-2 pt-1">
                    {supplier.productCount > 0 && (
                      <button 
                        onClick={() => {
                          setSelectedSupplierForProducts(supplier);
                          setShowProductList(true);
                        }}
                        className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all text-xs font-medium group"
                        title={`查看该供应商的${supplier.productCount}个在售商品`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                        <span>查看商品</span>
                        <span className="ml-0.5 px-1.5 py-0.5 bg-white/20 rounded text-[10px] font-bold">
                          {supplier.productCount}
                        </span>
                      </button>
                    )}
                    <button 
                      onClick={() => {
                        setResubmitSupplier(supplier);
                        setResubmitData({
                          companyName: supplier.companyName,
                          shortName: supplier.shortName || '',
                          contactPerson: supplier.contactPerson,
                          phone: supplier.phone,
                          email: supplier.email,
                          address: supplier.address,
                          category: supplier.category,
                          productType: supplier.productType || '',
                          purchaseType: supplier.purchaseType || []
                        });
                        setShowResubmitModal(true);
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:shadow-lg transition-all text-xs font-medium group"
                    >
                      <RotateCcw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                      重新提交
                    </button>
                    <button 
                      onClick={() => {
                        setSelectedSupplier(supplier);
                        setShowAuditWorkflow(true);
                      }}
                      className="flex items-center gap-1 px-2.5 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-xs"
                    >
                      <Eye className="w-3 h-3" />
                      详情
                    </button>
                  </div>
                </div>

                {/* 右侧：审核流程状态（已拒绝） */}
                <div className="w-40 flex-shrink-0 flex flex-col">
                  <div className="text-[10px] px-2 py-0.5 rounded-full font-medium mb-1 text-center bg-red-100 text-red-700">
                    ✗ 审核已拒绝
                  </div>

                  {/* 三级审核流程 - 显示拒绝状态 */}
                  <div className="flex flex-col gap-1 flex-1">
                    {/* 推荐人审核 */}
                    <div className={`rounded-lg p-1.5 border ${
                      supplier.auditStage === 'referrer' 
                        ? 'bg-red-50 border-red-300' 
                        : 'bg-green-50 border-green-300'
                    }`}>
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.referrer?.auditorAvatar}
                          alt={supplier.auditHistory?.referrer?.auditor}
                          className="w-6 h-6 rounded-full object-cover border border-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-0.5">
                            <span className="text-[9px] font-semibold text-gray-700">推荐人审核</span>
                            {supplier.auditStage === 'referrer' ? (
                              <XCircle className="w-2.5 h-2.5 text-red-600" />
                            ) : (
                              <CheckCircle className="w-2.5 h-2.5 text-green-600" />
                            )}
                          </div>
                          <div className="text-[8px] text-gray-600">{supplier.auditHistory?.referrer?.auditor}</div>
                          <div className={`text-[7px] font-medium ${
                            supplier.auditStage === 'referrer' ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {supplier.auditStage === 'referrer' ? '✗ 已拒绝' : '✓ 已通过'}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 上级审核 */}
                    <div className={`rounded-lg p-1.5 border ${
                      supplier.auditStage === 'superior' 
                        ? 'bg-red-50 border-red-300' 
                        : supplier.auditStage === 'referrer'
                        ? 'bg-gray-50 border-gray-200'
                        : 'bg-green-50 border-green-300'
                    }`}>
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.superior?.auditorAvatar}
                          alt={supplier.auditHistory?.superior?.auditor}
                          className="w-6 h-6 rounded-full object-cover border border-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-0.5">
                            <span className="text-[9px] font-semibold text-gray-700">上级审核</span>
                            {supplier.auditStage === 'superior' ? (
                              <XCircle className="w-2.5 h-2.5 text-red-600" />
                            ) : supplier.auditStage !== 'referrer' && (
                              <CheckCircle className="w-2.5 h-2.5 text-green-600" />
                            )}
                          </div>
                          <div className="text-[8px] text-gray-600">{supplier.auditHistory?.superior?.auditor}</div>
                          <div className={`text-[7px] font-medium ${
                            supplier.auditStage === 'superior' 
                              ? 'text-red-600' 
                              : supplier.auditStage === 'referrer'
                              ? 'text-gray-400'
                              : 'text-green-600'
                          }`}>
                            {supplier.auditStage === 'superior' ? '✗ 已拒绝' : supplier.auditStage === 'referrer' ? '未开始' : '✓ 已通过'}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 公司审核 */}
                    <div className={`rounded-lg p-1.5 border ${
                      supplier.auditStage === 'company' 
                        ? 'bg-red-50 border-red-300' 
                        : supplier.auditStage !== 'company'
                        ? 'bg-gray-50 border-gray-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}>
                      <div className="flex items-center gap-1.5">
                        <img
                          src={supplier.auditHistory?.company?.auditorAvatar}
                          alt={supplier.auditHistory?.company?.auditor}
                          className="w-6 h-6 rounded-full object-cover border border-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-0.5">
                            <span className="text-[9px] font-semibold text-gray-700">公司审核</span>
                            {supplier.auditStage === 'company' && (
                              <XCircle className="w-2.5 h-2.5 text-red-600" />
                            )}
                          </div>
                          <div className="text-[8px] text-gray-600">{supplier.auditHistory?.company?.auditor}</div>
                          <div className={`text-[7px] font-medium ${
                            supplier.auditStage === 'company' ? 'text-red-600' : 'text-gray-400'
                          }`}>
                            {supplier.auditStage === 'company' ? '✗ 已拒绝' : '未开始'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
      )}
    </div>
  );

  const renderInvite = () => (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full mb-4">
            <UserPlus className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">邀请新供应商</h3>
          <p className="text-gray-500">填写供应商基本信息，发起入驻申请</p>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                公司名称 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="请输入公司全称"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                业务类目 <span className="text-red-500">*</span>
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>请选择类目</option>
                <option>电子产品</option>
                <option>家居用品</option>
                <option>服装配饰</option>
                <option>食品饮料</option>
                <option>美妆个护</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                联系人 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="请输入联系人姓名"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                联系电话 <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                placeholder="请输入手机号码"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              电子邮箱 <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="请输入邮箱地址"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              公司地址 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="请输入详细地址"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              公司简介
            </label>
            <textarea
              rows={4}
              placeholder="请简要介绍公司业务范围、优势等（选填）"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg hover:shadow-lg transition-all font-medium"
            >
              提交申请
            </button>
            <button
              type="button"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  // 聊天视图渲染
  const renderChatView = () => {
    // 模拟聊天消息
    const mockMessages = selectedChatSupplier ? [
      { id: '1', type: 'received', content: '您好，我是' + selectedChatSupplier.wechatName, time: '09:30', avatar: selectedChatSupplier.wechatAvatar },
      { id: '2', type: 'sent', content: '您好！欢迎咨询', time: '09:31', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin' },
      { id: '3', type: 'received', content: '想了解一下合作事宜', time: '09:32', avatar: selectedChatSupplier.wechatAvatar },
      { id: '4', type: 'sent', content: '好的，请问您主要经营哪类产品？', time: '09:33', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin' },
      { id: '5', type: 'received', content: selectedChatSupplier.category || '电子产品', time: '09:35', avatar: selectedChatSupplier.wechatAvatar },
    ] : [];

    return (
      <div className={`flex bg-white rounded-xl shadow-sm border border-gray-200 ${showChatModal ? 'h-full' : 'h-[calc(100vh-400px)]'}`}>
        {/* 左侧供应商列表 */}
        <div className="w-80 border-r border-gray-200 flex flex-col">
          {/* 搜索栏 */}
          <div className="p-3 border-b border-gray-200">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜��供应商..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* 账号切换 */}
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => setSelectedWechatAccount('personal')}
                className={`flex-1 px-3 py-1.5 rounded-lg text-xs transition-all ${
                  selectedWechatAccount === 'personal'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                个人微信
              </button>
              <button
                onClick={() => setSelectedWechatAccount('enterprise')}
                className={`flex-1 px-3 py-1.5 rounded-lg text-xs transition-all ${
                  selectedWechatAccount === 'enterprise'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                企业微信
              </button>
            </div>
          </div>

          {/* 供应商列表 */}
          <div className="flex-1 overflow-y-auto">
            {approvedSuppliers.map((supplier) => (
              <div
                key={supplier.id}
                onClick={() => setSelectedChatSupplier(supplier)}
                className={`p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedChatSupplier?.id === supplier.id ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={supplier.wechatAvatar}
                      alt={supplier.wechatName}
                      className="w-12 h-12 rounded-full object-cover border border-gray-200"
                    />
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                      selectedWechatAccount === 'personal' ? 'bg-green-500' : 'bg-blue-500'
                    }`}></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-sm font-medium text-gray-900 truncate">
                        {supplier.wechatName}
                      </span>
                      <span className="text-xs text-gray-500">09:35</span>
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {supplier.category || '电子产品'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧聊天区域 */}
        <div className="flex-1 flex flex-col">
          {selectedChatSupplier ? (
            <>
              {/* 聊天头部 */}
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedChatSupplier.wechatAvatar}
                      alt={selectedChatSupplier.wechatName}
                      className="w-10 h-10 rounded-full object-cover border border-gray-200"
                    />
                    <div>
                      <div className="font-medium text-gray-900">{selectedChatSupplier.wechatName}</div>
                      <div className="text-xs text-gray-500">
                        {selectedChatSupplier.wechatId} · {selectedChatSupplier.companyName}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <Phone className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* 供应商详细信息卡片 */}
                <div className="mt-3 bg-white rounded-lg border border-gray-200 p-3">
                  <div className="grid grid-cols-4 gap-3 text-xs">
                    <div>
                      <div className="text-gray-500 mb-1">公司简称</div>
                      <div className="font-medium text-gray-900">{selectedChatSupplier.shortName || '未设置'}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">联系人</div>
                      <div className="font-medium text-gray-900">{selectedChatSupplier.contactPerson}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">电话</div>
                      <div className="font-medium text-blue-600 cursor-pointer hover:underline">{selectedChatSupplier.phone}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">商品数</div>
                      <div className="font-medium text-green-600">{selectedChatSupplier.productCount} 个</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">商品类型</div>
                      <div className="font-medium text-gray-900">{selectedChatSupplier.productType || selectedChatSupplier.category}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">进货类型</div>
                      <div className="font-medium text-gray-900">{selectedChatSupplier.purchaseType && selectedChatSupplier.purchaseType.length > 0 ? selectedChatSupplier.purchaseType.join('、') : '代发'}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">评分</div>
                      <div className="font-medium text-orange-600 flex items-center gap-1">
                        <Star className="w-3 h-3 fill-orange-600" />
                        {selectedChatSupplier.rating}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">备注</div>
                      <div 
                        className="font-medium text-purple-600 cursor-pointer hover:underline truncate"
                        onClick={(e) => {
                          e.stopPropagation();
                          const remark = `${selectedChatSupplier.name}-${selectedChatSupplier.shortName || '供应商'}-${selectedChatSupplier.contactPerson}`;
                          const textArea = document.createElement('textarea');
                          textArea.value = remark;
                          textArea.style.position = 'fixed';
                          textArea.style.left = '-999999px';
                          document.body.appendChild(textArea);
                          textArea.select();
                          try {
                            document.execCommand('copy');
                            toast.success('复制成功', {
                              description: `备注: ${remark}`,
                              duration: 2000,
                            });
                          } catch (err) {
                            console.error('复制失败:', err);
                            toast.error('复制失败');
                          }
                          document.body.removeChild(textArea);
                        }}
                        title="点击复制备注"
                      >
                        {selectedChatSupplier.name}-{selectedChatSupplier.shortName || '供应商'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 聊天消息区域 */}
              <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                <div className="space-y-4">
                  {mockMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex items-start gap-2 ${
                        msg.type === 'sent' ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <img
                        src={msg.avatar}
                        alt=""
                        className="w-8 h-8 rounded-full object-cover border border-gray-200 flex-shrink-0"
                      />
                      <div className={`flex flex-col ${msg.type === 'sent' ? 'items-end' : 'items-start'}`}>
                        <div
                          className={`max-w-md px-4 py-2 rounded-lg ${
                            msg.type === 'sent'
                              ? 'bg-blue-600 text-white'
                              : 'bg-white border border-gray-200 text-gray-900'
                          }`}
                        >
                          {msg.content}
                        </div>
                        <span className="text-xs text-gray-500 mt-1">{msg.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 消息输入框 */}
              <div className="p-4 border-t border-gray-200 bg-white">
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Smile className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Paperclip className="w-5 h-5 text-gray-600" />
                  </button>
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="输入消息..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        // 发送消息逻辑
                        setChatMessage('');
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      // 发送消息逻辑
                      setChatMessage('');
                    }}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    发送
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <MessagesSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">选择一个供应商开始聊天</p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const filterSupplierRecords = (data: Supplier[]) => {
    const query = searchQuery.trim().toLowerCase();
    return data.filter((supplier) => {
      const matchesSearch = !query || [
        supplier.name,
        supplier.companyName,
        supplier.shortName,
        supplier.contactPerson,
        supplier.phone,
        supplier.wechatName,
        supplier.wechatId,
        supplier.category
      ].filter(Boolean).join(' ').toLowerCase().includes(query);
      const matchesStatus = filterStatus === 'all'
        || filterStatus === supplier.status
        || (filterStatus === 'pending_recommender' && supplier.status === 'pending' && supplier.auditStage === 'referrer')
        || (filterStatus === 'pending_manager' && supplier.status === 'pending' && supplier.auditStage === 'superior')
        || (filterStatus === 'pending_company' && supplier.status === 'pending' && supplier.auditStage === 'company');
      return matchesSearch && matchesStatus;
    });
  };

  const renderAllSuppliers = (data = approvedSuppliers, type: 'all' | 'pending' | 'approved' | 'rejected' | 'blacklist' = 'all') => {
    const visibleSuppliers = filterSupplierRecords(normalizePlatformSupplierRecords(data));
    return (
    <div className="space-y-4">
      {displayMode === 'card' ? (
        <div className="space-y-3">
          {visibleSuppliers.slice(0, itemsPerPage).map((supplier, index) => (
            <SupplierCard
              key={supplier.id}
              supplier={supplier}
              index={index}
              type={type}
              onAudit={(s) => {
                setSelectedSupplier(s);
                setShowAuditWorkflow(true);
              }}
              onView={(s) => {
                setSelectedSupplier(s);
                setShowAuditWorkflow(true);
              }}
              onProduct={(s) => {
                setSelectedSupplierForProducts(s);
                setShowProductDetail(true);
              }}
            />
          ))}
        </div>
      ) : (
      /* 表格 */
      <div className="supplier-table-panel overflow-x-auto max-h-[calc(100vh-300px)] overflow-y-auto">
        <table className="w-full min-w-[800px]">
          <thead className="supplier-table-heading sticky top-0 z-10">
            <tr>
              <th className="px-1 py-2 text-center text-xs font-bold text-gray-700 w-[25px]">序号</th>
              <th className="px-1 py-2 text-left text-xs font-bold text-gray-700 w-[40px]">供应商信息</th>
              <th className="px-1 py-2 text-center text-xs font-bold text-gray-700 w-[30px]">微信信息</th>
              <th className="px-1 py-2 text-center text-xs font-bold text-gray-700 w-[50px]">状态/操作</th>
              <th className="px-1 py-2 text-center text-xs font-bold text-gray-700 w-[25px]">扫码次数</th>
              <th className="px-1 py-2 text-left text-xs font-bold text-gray-700 w-[40px]">
                <div>AI监测已添加微信</div>
                <div className="text-xs text-gray-500 font-normal">账号列表（个人/企业）</div>
              </th>
              <th className="px-1 py-2 text-left text-xs font-bold text-gray-700 w-[40px]">
                <div>所在群组</div>
                <div className="text-xs text-gray-500 font-normal">群名称（点击查看二维码）</div>
              </th>
              <th className="px-1 py-2 text-center text-xs font-bold text-gray-700 w-[35px]">
                <Popover>
                  <PopoverTrigger asChild>
                    <div className="flex items-center justify-center gap-1 cursor-pointer group hover:bg-gray-50 rounded px-1 py-0.5 transition-colors">
                      <span>商品数据</span>
                      <AlertCircle className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-900 transition-colors" />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 p-3" side="bottom" align="center">
                    <div className="flex flex-col gap-2">
                      <div className="font-bold text-sm text-gray-900 pb-2 border-b border-gray-100">数据指标说明</div>
                      <div className="flex flex-col gap-2 text-xs text-gray-600">
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-gray-900 min-w-[32px]">上传:</span>
                          <span className="text-gray-500 leading-tight">供货商上传的所有商品总数</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-blue-600 min-w-[32px]">供品:</span>
                          <span className="text-gray-500 leading-tight">审核通过并选为供品的商品</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-green-600 min-w-[32px]">上架:</span>
                          <span className="text-gray-500 leading-tight">上架到选品中心和上架到自己商城的商品</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-purple-600 min-w-[32px]">在售:</span>
                          <span className="text-gray-500 leading-tight">当前实际在售(有库存)的商品</span>
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </th>
              <th className="px-1 py-2 text-center text-xs font-bold text-gray-700 w-[45px]">
                <div>群机器人</div>
                <div className="text-xs text-gray-500 font-normal">AI对账/推送</div>
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleSuppliers.slice(0, itemsPerPage).map((supplier, index) => {
          // Relationship and product metrics use supplier records rather than per-render random values.
          const scanCount = supplier.wechatAccounts?.length || 0;
          const botRecords = Math.floor(Math.random() * 8);
          const addFriendTimes = Math.floor(Math.random() * 4);
          const friendStatuses = ['未添加', '已邀请', '已通过', '已删除', '已拒绝', '黑名单'];
          const friendStatus = friendStatuses[Math.floor(Math.random() * friendStatuses.length)];
          const inviteTimes = Math.floor(Math.random() * 3);
          const groupStatuses = ['未入群', '已邀请', '已入群', '已退群'];
          const groupStatus = groupStatuses[Math.floor(Math.random() * groupStatuses.length)];
          const hasHistory = Math.random() > 0.3;
          
          // 机器人验证数据
          const botFriendVerified = Math.random() > 0.3; // 好友状态机器人验证
          const botFriendMatch = Math.random() > 0.5; // 好友状态是否匹配
          const botGroupVerified = Math.random() > 0.3; // 入群状态机器人验证
          const botGroupMatch = Math.random() > 0.5; // 入群状态是否匹配
          const botFriendRecords = Math.floor(Math.random() * 5); // 好友验证记录数
          const botGroupRecords = Math.floor(Math.random() * 4); // 入群验证记录数
          
          // 企业微信数据
          const workWechatAdded = Math.random() > 0.4; // 是否添加企业微信
          const workWechatStatuses = ['未添加', '已邀请', '已通过', '已删除'];
          const workWechatStatus = workWechatStatuses[Math.floor(Math.random() * workWechatStatuses.length)];
          
          // The four lifecycle counts match the mini-program contract: upload -> supply -> listed -> on sale.
          const uploadedProducts = supplier.uploadCount ?? supplier.productCount;
          const approvedProducts = supplier.supplyCount ?? Math.floor(uploadedProducts * 0.72);
          const listedProducts = supplier.listedCount ?? Math.floor(approvedProducts * 0.68);
          const onSaleProducts = supplier.onSaleCount ?? Math.floor(listedProducts * 0.64);
          
          return (
            <tr
              key={supplier.id}
              className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
            >
              {/* 序号 */}
              <td className="px-1 py-1.5 text-center">
                <span className="text-xs font-bold text-gray-700">{index + 1}</span>
              </td>

              {/* 供应商信息（编号+简称+公司） */}
              <td className="px-1 py-1.5">
                <div 
                  className="cursor-pointer group hover:bg-gray-50 p-1 rounded-md transition-colors -m-1"
                  onClick={() => {
                    setSelectedSupplier(supplier);
                    setShowAuditWorkflow(true);
                  }}
                  title="点击查看供应商详情"
                >
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="text-[7px] text-gray-500 leading-none">时间</span>
                    <span className="text-[8px] text-gray-900 font-semibold truncate leading-tight">{supplier.submittedDate}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="text-[7px] text-gray-500 leading-none">编号</span>
                    <span className="text-[8px] font-mono font-bold text-gray-900 truncate leading-tight group-hover:text-blue-600 transition-colors">{supplier.name}</span>
                  </div>
                  {supplier.shortName && (
                    <div className="text-[10px] text-gray-700 truncate leading-tight font-medium group-hover:text-blue-600 transition-colors">{supplier.shortName}</div>
                  )}
                  <div className="text-xs text-gray-600 truncate mt-0.5 text-[10px] group-hover:text-blue-600 transition-colors">{supplier.companyName}</div>
                </div>
              </td>

              {/* 微信信息 */}
              <td className="px-1 py-1.5">
                <div className="flex flex-col gap-1">
                  {/* 头像、名字、微信号 - 水平布局 */}
                  <div className="flex items-center gap-1.5">
                    <img
                      src={supplier.wechatAvatar}
                      alt={supplier.wechatName}
                      className="w-10 h-10 rounded-full object-cover border border-gray-200 flex-shrink-0"
                    />
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <div className="text-xs font-medium text-gray-900 truncate text-[10px]">
                        {supplier.wechatName}
                      </div>
                      <div 
                        className="text-xs text-green-600 cursor-pointer hover:underline font-medium truncate"
                        onClick={(e) => {
                          e.stopPropagation();
                          const textArea = document.createElement('textarea');
                          textArea.value = supplier.wechatId || '';
                          textArea.style.position = 'fixed';
                          textArea.style.left = '-999999px';
                          document.body.appendChild(textArea);
                          textArea.select();
                          try {
                            document.execCommand('copy');
                            toast.success('复制成功', {
                              description: `微信号: ${supplier.wechatId}`,
                              duration: 2000,
                            });
                          } catch (err) {
                            console.error('复制失败:', err);
                            toast.error('复制失败');
                          }
                          document.body.removeChild(textArea);
                        }}
                        title="点击复制微信号"
                      >
                        {supplier.wechatId}
                      </div>
                    </div>
                  </div>
                  
                  {/* 备注 - 独立一行 */}
                  <div 
                    className="text-[10px] text-gray-500 cursor-pointer hover:underline truncate"
                    onClick={(e) => {
                      e.stopPropagation();
                      const remark = `${supplier.name}-${supplier.shortName || '供应商'}-${supplier.contactPerson}`;
                      const textArea = document.createElement('textarea');
                      textArea.value = remark;
                      textArea.style.position = 'fixed';
                      textArea.style.left = '-999999px';
                      document.body.appendChild(textArea);
                      textArea.select();
                      try {
                        document.execCommand('copy');
                        toast.success('复制成功', {
                          description: `备注: ${remark}`,
                          duration: 2000,
                        });
                      } catch (err) {
                        console.error('复制失败:', err);
                        toast.error('复制失败');
                      }
                      document.body.removeChild(textArea);
                    }}
                    title="点击复制备注"
                  >
                    备注: {supplier.name}-{supplier.shortName || '供应商'}
                  </div>
                </div>
              </td>

              {/* 状态/操作 */}
              <td className="px-1 py-1.5 text-center">
                <div className="flex flex-col gap-1.5 items-center justify-center">
                  <div className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium inline-block whitespace-nowrap ${
                    supplier.status === 'blacklist' ? 'bg-gray-900 text-white' :
                    supplier.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    supplier.status === 'approved' ? 'bg-green-100 text-green-700' :
                    getAuditStageColor(supplier.auditStage)
                  }`}>
                    {supplier.status === 'blacklist' ? '已冻结' :
                     supplier.status === 'rejected' ? '已拒绝' :
                     supplier.status === 'approved' ? '已通过' : 
                     getAuditStageText(supplier.auditStage)}
                  </div>
                  <div className="flex items-center justify-center gap-2 w-full px-1">
                      {supplier.status === 'pending' ? (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSupplier(supplier);
                            setShowAuditWorkflow(true);
                          }}
                          className="px-2.5 py-0.5 text-[10px] bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors shadow-sm whitespace-nowrap"
                        >
                          审核
                        </button>
                      ) : (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSupplier(supplier);
                            setShowAuditWorkflow(true);
                          }}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="查看详情"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      <button 
                        className="px-2 py-0.5 text-[10px] text-gray-600 border border-gray-200 rounded hover:bg-gray-50 hover:text-gray-900 transition-colors whitespace-nowrap"
                        title="更多操作"
                        onClick={(e) => e.stopPropagation()}
                      >
                        操作
                      </button>
                  </div>
                </div>
              </td>

              {/* 扫码次数 */}
              <td className="px-1 py-1.5 text-center">
                <div className="font-bold text-gray-900 text-[12px]">{scanCount}</div>
              </td>

              {/* 已添加微信账号列表 */}
              <td className="px-1 py-1">
                <div className="space-y-0.5">
                  {supplier.wechatAccounts && supplier.wechatAccounts.length > 0 ? (
                    supplier.wechatAccounts.map((account, idx) => {
                      // 分配账号：已添加用彩色，未添加用灰色
                      // 非分配账号：已添加用橙色
                      const isAssigned = account.isAssigned;
                      const isFriend = account.isFriend;
                      const isPersonal = account.accountType === '个人微信';
                      
                      let bgColor, iconColor, textColor;
                      if (isAssigned && isFriend) {
                        // 分配且已添加：彩色
                        bgColor = isPersonal ? 'bg-green-50/50' : 'bg-blue-50/50';
                        iconColor = isPersonal ? 'text-green-600' : 'text-blue-600';
                        textColor = 'text-gray-900';
                      } else if (isAssigned && !isFriend) {
                        // 分配但未添加：灰色
                        bgColor = 'bg-gray-50';
                        iconColor = 'text-gray-400';
                        textColor = 'text-gray-500';
                      } else if (!isAssigned && isFriend) {
                        // 额外添加：橙色
                        bgColor = 'bg-orange-50/50';
                        iconColor = 'text-orange-600';
                        textColor = 'text-gray-900';
                      } else {
                        // 额外未添加：浅灰
                        bgColor = 'bg-gray-50';
                        iconColor = 'text-gray-300';
                        textColor = 'text-gray-400';
                      }
                      
                      return (
                        <div key={account.id || idx} className={`flex items-center gap-1 px-1 py-0.5 rounded ${bgColor}`}>
                          {/* 头像 */}
                          <img
                            src={account.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(account.name)}&background=random`}
                            alt={account.name}
                            className="w-5 h-5 rounded-full object-cover flex-shrink-0"
                          />
                          
                          {/* 微信信息 - 两行布局 */}
                          <div className="flex flex-col flex-1 min-w-0">
                            <div className="flex items-center gap-1">
                              <span className={`text-[10px] font-semibold truncate ${textColor}`}>
                                {account.name}
                              </span>
                              <MessageSquare className={`w-2.5 h-2.5 flex-shrink-0 ${iconColor}`} />
                            </div>
                            <span className="text-[8px] text-gray-400 truncate">
                              {account.wechatId || 'wxid_' + (account.id ? account.id.substring(0, 8) : Math.random().toString(36).substr(2, 9))}
                            </span>
                          </div>
                          
                          {/* AI机器人验证状态指示器 - 验证是否添加成功 */}
                          {(() => {
                            // 使用确定性算法模拟机器人验证状态 (避免闪烁)
                            const seed = (account.id || '0').charCodeAt(0) + (account.name || '').length;
                            const isBotVerified = (seed % 10) > 3; // 70% 概率
                            return (
                              <div 
                                className={`flex items-center gap-0.5 px-1 py-0.5 rounded text-[7px] flex-shrink-0 ${
                                  isBotVerified 
                                    ? (isPersonal ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700')
                                    : 'bg-gray-100 text-gray-500'
                                }`}
                                title={isBotVerified ? 'AI已验证：添加成功' : '待验证或验证失败'}
                              >
                                <Bot className="w-2.5 h-2.5" />
                                {isBotVerified ? (
                                  <CheckCircle className="w-2.5 h-2.5" />
                                ) : (
                                  <Clock className="w-2.5 h-2.5" />
                                )}
                              </div>
                            );
                          })()}
                          
                          {/* 添加好友操作按钮（带次数徽章） - 从"添加好友"列移动过来 */}
                          <button
                            onClick={() => {
                              const accountKey = `${supplier.id}-${account.id}`;
                              const currentCount = addAttemptCounts[accountKey] || 0;
                              const newCount = currentCount + 1;
                              
                              // 更新添加次数
                              setAddAttemptCounts(prev => ({
                                ...prev,
                                [accountKey]: newCount
                              }));
                              
                              // 记录操作日志
                              logOperation(
                                supplier.id, 
                                supplier.name, 
                                `${isPersonal ? '个人微信' : '企业微信'}添加好友`,
                                undefined,
                                `${account.name}(${account.wechatId || account.id}) - 第${newCount}次添加`
                              );
                              
                              // 实际添加好友操作（这里可以调用API）
                              if (isPersonal) {
                                toast.success(`已发起个人微信添加: ${account.name}`);
                              } else {
                                toast.info(`已发起企业微信添加: ${account.name}`);
                              }
                            }}
                            className={`relative px-1.5 py-0.5 rounded text-[9px] font-medium flex-shrink-0 text-white transition-colors flex items-center gap-0.5 ${
                              isPersonal 
                                ? 'bg-green-500 hover:bg-green-600' 
                                : 'bg-blue-500 hover:bg-blue-600'
                            }`}
                            title={`添加好友${isPersonal ? '(个人微信)' : '(企业微信)'}`}
                          >
                            <UserPlus className="w-2.5 h-2.5" />
                            <span>添加</span>
                            {/* 操作次数徽章 */}
                            {(() => {
                              const accountKey = `${supplier.id}-${account.id}`;
                              const count = addAttemptCounts[accountKey] || 0;
                              return count > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[7px] rounded-full w-3 h-3 flex items-center justify-center font-bold border border-white shadow-sm">
                                  {count}
                                </span>
                              );
                            })()}
                          </button>
                          
                          {/* 好友状态选择框 */}
                          <select
                            value={account.friendStatus || '未添加'}
                            onChange={(e) => {
                              const newStatus = e.target.value;
                              console.log('更新好友状态:', newStatus);
                              toast.success(`已将 ${account.name} 标记为 ${newStatus}`);
                              logOperation(
                                supplier.id,
                                supplier.name,
                                '更新好友状态',
                                undefined,
                                `将账号 ${account.name} 状态更新为 ${newStatus}`
                              );
                            }}
                            className={`text-[9px] px-1 py-0.5 rounded border flex-shrink-0 ${
                              account.friendStatus === '已通过'
                                ? 'bg-green-50 border-green-200 text-green-700' 
                                : account.friendStatus === '已邀请'
                                ? 'bg-blue-50 border-blue-200 text-blue-700'
                                : account.friendStatus === '已删除'
                                ? 'bg-gray-50 border-gray-200 text-gray-700'
                                : account.friendStatus === '已拒绝'
                                ? 'bg-orange-50 border-orange-200 text-orange-700'
                                : account.friendStatus === '黑名单'
                                ? 'bg-red-50 border-red-200 text-red-700'
                                : 'bg-gray-50 border-gray-200 text-gray-600'
                            }`}
                          >
                            <option value="未添加">未添加</option>
                            <option value="已邀请">已邀请</option>
                            <option value="已通过">已通过</option>
                            <option value="已删除">已删除</option>
                            <option value="已拒绝">已拒绝</option>
                            <option value="黑名单">黑名单</option>
                          </select>
                          
                          {/* 操作日志按钮 */}
                          <button
                            className="relative group/log p-0.5 rounded hover:bg-gray-200 transition-colors flex-shrink-0"
                            title="查看操作日志"
                          >
                            <Calendar className="w-3 h-3 text-gray-500" />
                            
                            {/* 日志悬浮窗 */}
                            <div className="absolute left-0 top-full mt-1 z-50 opacity-0 invisible group-hover/log:opacity-100 group-hover/log:visible transition-all duration-200 pointer-events-none">
                              <div className="bg-white rounded shadow-lg border border-gray-300 p-2 min-w-[240px] max-w-[300px]">
                                <div className="text-[10px] font-semibold text-gray-700 mb-1.5 pb-1 border-b border-gray-200">
                                  {account.name}
                                </div>
                                <div className="space-y-1 max-h-[200px] overflow-y-auto">
                                  {generateAccountLogs(supplier.id, account.id).slice(0, 6).map((log: any) => (
                                    <div
                                      key={log.id}
                                      className="text-[9px] leading-snug"
                                    >
                                      <span className={log.type === 'ai' ? (log.verified ? 'text-green-600' : 'text-orange-600') : 'text-blue-600'}>
                                        {log.type === 'ai' ? '🤖' : '👤'} {log.action}
                                        {log.type === 'ai' && (log.verified ? ' ✓' : ' ⚠')}
                                      </span>
                                      <div className="text-gray-500 ml-3">
                                        {new Date(log.timestamp).toLocaleString('zh-CN', {
                                          month: '2-digit',
                                          day: '2-digit',
                                          hour: '2-digit',
                                          minute: '2-digit',
                                        })}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </button>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-[11px] text-gray-400 text-center py-1">
                      暂无
                    </div>
                  )}
                </div>
              </td>

              {/* 所在群组列表 */}
              <td className="px-1 py-1">
                <div className="space-y-0.5">
                  {supplier.groupMemberships && supplier.groupMemberships.length > 0 ? (
                    supplier.groupMemberships.map((group, idx) => {
                      // 模拟群组加入状态
                      const isJoined = Math.random() > 0.3;
                      
                      return (
                        <div key={idx} className={`flex items-center gap-1 px-1 py-0.5 rounded ${
                          isJoined ? 'bg-purple-50/50' : 'bg-gray-50'
                        }`}>
                          {/* 群组二维码图标 */}
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                            isJoined ? 'bg-purple-100' : 'bg-gray-100'
                          }`}>
                            <QrCode className={`w-3 h-3 ${
                              isJoined ? 'text-purple-600' : 'text-gray-400'
                            }`} />
                          </div>
                          
                          {/* 群组信息 - 两行布局（鼠标悬浮显示二维码） */}
                          <div className="relative flex flex-col flex-1 min-w-0 group/groupname">
                            <div className="flex items-center gap-1">
                              <span className={`text-[10px] font-semibold truncate ${
                                isJoined ? 'text-gray-900' : 'text-gray-500'
                              }`}>
                                {group.groupName}
                              </span>
                            </div>
                            <span className="text-[8px] text-gray-400 truncate">
                              {group.joinedDate}
                            </span>
                            
                            {/* 鼠标悬浮在群名上显示二维码 */}
                            <div className="absolute left-0 top-full mt-1 z-50 opacity-0 invisible group-hover/groupname:opacity-100 group-hover/groupname:visible transition-all duration-200 pointer-events-none">
                              <div className="bg-white rounded-lg shadow-xl border-2 border-purple-300 p-3 min-w-[160px]">
                                <div className="text-xs font-bold text-purple-900 mb-2 text-center">{group.groupName}</div>
                                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded p-2 border border-purple-200">
                                  <div className="w-28 h-28 bg-white rounded flex items-center justify-center border border-purple-300">
                                    <QrCode className="w-20 h-20 text-purple-600" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          {/* AI机器人验证状态指示器 */}
                          {(() => {
                            const isBotVerified = Math.random() > 0.3;
                            return (
                              <div 
                                className={`flex items-center gap-0.5 px-1 py-0.5 rounded text-[7px] flex-shrink-0 ${
                                  isBotVerified 
                                    ? 'bg-purple-100 text-purple-700'
                                    : 'bg-gray-100 text-gray-500'
                                }`}
                                title={isBotVerified ? 'AI已验证：已入群' : '待验证或验证失败'}
                              >
                                <Bot className="w-2.5 h-2.5" />
                                {isBotVerified ? (
                                  <CheckCircle className="w-2.5 h-2.5" />
                                ) : (
                                  <Clock className="w-2.5 h-2.5" />
                                )}
                              </div>
                            );
                          })()}
                          
                          {/* 邀请入群按钮（带次数徽章） */}
                          <button
                            onClick={() => {
                              const groupKey = `${supplier.id}-${group.groupId}`;
                              const currentCount = inviteGroupCounts[groupKey] || 0;
                              const newCount = currentCount + 1;
                              
                              // 更新邀请次数
                              setInviteGroupCounts(prev => ({
                                ...prev,
                                [groupKey]: newCount
                              }));
                              
                              // 记录操作日志
                              logOperation(
                                supplier.id,
                                supplier.name,
                                '邀请入群',
                                undefined,
                                `${group.groupName} - 第${newCount}次邀请`
                              );
                              
                              alert(`邀请加入群组: ${group.groupName}\n这是第 ${newCount} 次邀请操作`);
                            }}
                            className="relative px-1.5 py-0.5 rounded text-[9px] font-medium flex-shrink-0 text-white transition-colors flex items-center gap-0.5 bg-purple-500 hover:bg-purple-600"
                            title="邀请入群"
                          >
                            <UserPlus className="w-2.5 h-2.5" />
                            <span>邀请</span>
                            {/* 操作次数徽章 */}
                            {(() => {
                              const groupKey = `${supplier.id}-${group.groupId}`;
                              const count = inviteGroupCounts[groupKey] || 0;
                              return count > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[7px] rounded-full w-3 h-3 flex items-center justify-center font-bold border border-white shadow-sm">
                                  {count}
                                </span>
                              );
                            })()}
                          </button>
                          
                          {/* 入群状态选择框 */}
                          <select
                            defaultValue={isJoined ? '已入群' : '未入群'}
                            onChange={(e) => {
                              console.log('更新入群状态:', e.target.value);
                            }}
                            className={`text-[9px] px-1 py-0.5 rounded border flex-shrink-0 outline-none cursor-pointer ${
                              isJoined
                                ? 'bg-purple-50 border-purple-200 text-purple-700'
                                : 'bg-gray-50 border-gray-200 text-gray-600'
                            }`}
                          >
                            <option value="未入群">未入群</option>
                            <option value="已邀请">已邀请</option>
                            <option value="已入群">已入群</option>
                            <option value="已退群">已退群</option>
                            <option value="黑名单">黑名单</option>
                          </select>
                          
                          {/* 操作日志按钮 */}
                          <button
                            className="relative group/log p-0.5 rounded hover:bg-gray-200 transition-colors flex-shrink-0"
                            title="查看操作日志"
                          >
                            <Calendar className="w-3 h-3 text-gray-500" />
                            
                            {/* 日志悬浮窗 */}
                            <div className="absolute left-0 top-full mt-1 z-50 opacity-0 invisible group-hover/log:opacity-100 group-hover/log:visible transition-all duration-200 pointer-events-none">
                              <div className="bg-white rounded shadow-lg border border-gray-300 p-2 min-w-[240px] max-w-[300px]">
                                <div className="text-[10px] font-semibold text-gray-700 mb-1.5 pb-1 border-b border-gray-200">
                                  {group.groupName}
                                </div>
                                <div className="space-y-1 max-h-[200px] overflow-y-auto">
                                  <div className="text-[9px] leading-snug">
                                    <span className="text-purple-600">👤 邀请入群</span>
                                    <div className="text-gray-500 ml-3">12-20 14:30</div>
                                  </div>
                                  <div className="text-[9px] leading-snug">
                                    <span className="text-green-600">🤖 验证入群 ✓</span>
                                    <div className="text-gray-500 ml-3">12-21 09:15</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </button>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-[11px] text-gray-400 text-center py-1">
                      暂无
                    </div>
                  )}
                </div>
              </td>

              {/* 商品数据（四行按钮） */}
              <td className="px-1 py-1.5">
                <div className="flex flex-col gap-1 w-[72px]">
                  {/* 上传商品 - 橙色系 */}
                  <button
                    onClick={() => {
                      setSelectedSupplierForProducts(supplier);
                      setProductDetailInitialTab('products');
                      setShowProductDetail(true);
                    }}
                    className="flex items-center justify-between px-1.5 py-0.5 rounded border border-orange-100 bg-orange-50/50 hover:bg-orange-100 hover:border-orange-200 transition-all group w-full h-[22px]"
                    title="点击查看上传商品列表"
                  >
                    <div className="flex items-center gap-0.5">
                      <Upload className="w-2.5 h-2.5 text-orange-500" />
                      <span className="text-[9px] text-orange-700 font-medium scale-90 origin-left">上传</span>
                    </div>
                    <span className="text-[9px] font-bold text-gray-900 group-hover:text-orange-700">{uploadedProducts}</span>
                  </button>

                  {/* 供品商品 - 蓝色系 */}
                  <button
                    onClick={() => {
                      setSelectedSupplierForProducts(supplier);
                      setProductDetailInitialTab('supply');
                      setShowProductDetail(true);
                    }}
                    className="flex items-center justify-between px-1.5 py-0.5 rounded border border-blue-100 bg-blue-50/50 hover:bg-blue-100 hover:border-blue-200 transition-all group w-full h-[22px]"
                    title={`转化率: ${uploadedProducts > 0 ? ((approvedProducts / uploadedProducts) * 100).toFixed(0) : 0}%`}
                  >
                    <div className="flex items-center gap-0.5">
                      <CheckCircle className="w-2.5 h-2.5 text-blue-500" />
                      <span className="text-[9px] text-blue-700 font-medium scale-90 origin-left">供品</span>
                    </div>
                    <span className="text-[9px] font-bold text-gray-900 group-hover:text-blue-700">{approvedProducts}</span>
                  </button>

                  {/* 上架商品 - 绿色系 */}
                  <button
                    onClick={() => {
                      setSelectedSupplierForProducts(supplier);
                      setProductDetailInitialTab('listed');
                      setShowProductDetail(true);
                    }}
                    className="flex items-center justify-between px-1.5 py-0.5 rounded border border-green-100 bg-green-50/50 hover:bg-green-100 hover:border-green-200 transition-all group w-full h-[22px]"
                    title={`上架率: ${approvedProducts > 0 ? ((listedProducts / approvedProducts) * 100).toFixed(0) : 0}%`}
                  >
                    <div className="flex items-center gap-0.5">
                      <Layers className="w-2.5 h-2.5 text-green-500" />
                      <span className="text-[9px] text-green-700 font-medium scale-90 origin-left">上架</span>
                    </div>
                    <span className="text-[9px] font-bold text-gray-900 group-hover:text-green-700">{listedProducts}</span>
                  </button>

                  {/* 销售中商品 - 紫色系 */}
                  <button
                    onClick={() => {
                      setSelectedSupplierForProducts(supplier);
                      setProductDetailInitialTab('sale');
                      setShowProductDetail(true);
                    }}
                    className="flex items-center justify-between px-1.5 py-0.5 rounded border border-purple-100 bg-purple-50/50 hover:bg-purple-100 hover:border-purple-200 transition-all group w-full h-[22px]"
                    title={`动销率: ${listedProducts > 0 ? ((onSaleProducts / listedProducts) * 100).toFixed(0) : 0}%`}
                  >
                    <div className="flex items-center gap-0.5">
                      <ShoppingBag className="w-2.5 h-2.5 text-purple-500" />
                      <span className="text-[9px] text-purple-700 font-medium scale-90 origin-left">在售</span>
                    </div>
                    <span className="text-[9px] font-bold text-gray-900 group-hover:text-purple-700">{onSaleProducts}</span>
                  </button>
                </div>
              </td>

              {/* 群机器人 - AI对账 */}
              <td className="px-1 py-1.5">
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="flex flex-col gap-1 w-[72px] group/robot cursor-pointer">
                      <div className="flex items-center justify-between px-1.5 py-0.5 rounded border border-indigo-100 bg-indigo-50/50 hover:bg-indigo-100 hover:border-indigo-200 transition-all w-full h-[22px]">
                        <div className="flex items-center gap-0.5">
                          <Bot className="w-2.5 h-2.5 text-indigo-500" />
                          <span className="text-[9px] text-indigo-700 font-medium scale-90 origin-left">AI对账</span>
                        </div>
                        <ChevronRight className="w-2.5 h-2.5 text-indigo-300 group-hover/robot:text-indigo-600 transition-colors" />
                      </div>
                      
                      <div className="flex items-center justify-between px-1.5 py-0.5 rounded border border-gray-100 bg-white hover:border-gray-200 transition-all w-full h-[22px]">
                         <span className="text-[9px] text-gray-500 font-medium scale-90 origin-left">{supplier.status === 'blacklist' ? '冻结' : '待结'}</span>
                         <span className={`text-[9px] font-bold ${supplier.status === 'blacklist' ? 'text-gray-400' : 'text-red-600'}`}>
                           {supplier.status === 'blacklist' ? '¥0.0k' : `¥${(supplier.totalRevenue / 10000).toFixed(1)}万`}
                         </span>
                      </div>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-[95vw] w-full h-[90vh] flex flex-col p-0 bg-gray-50/50 backdrop-blur-xl border-gray-200/50 shadow-2xl gap-0">
                    <DialogHeader className="border-b border-gray-100 p-6 bg-white shrink-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-indigo-50 rounded-xl border border-indigo-100 shadow-sm">
                            <Bot className="w-6 h-6 text-indigo-600" />
                          </div>
                          <div>
                            <DialogTitle className="text-xl font-bold text-gray-900">AI智能对账单</DialogTitle>
                            <DialogDescription className="text-sm text-gray-500 mt-1 flex items-center gap-3">
                              <span className="flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /> {supplier.name}</span>
                              <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 更新: {new Date().toLocaleString()}</span>
                            </DialogDescription>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <Badge variant="outline" className="bg-white text-gray-600 border-gray-200 shadow-sm py-1.5 px-3">
                            <span className="mr-1.5">📊</span>
                            信用评分: 98
                          </Badge>
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 shadow-sm py-1.5 px-3">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                            机器人实时监控中
                          </Badge>
                        </div>
                      </div>
                    </DialogHeader>

                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                      {/* 筛选区域 */}
                      <div className="bg-gray-50/50 p-3 rounded-lg border border-gray-100 flex flex-wrap gap-3">
                         <div className="flex items-center gap-2 min-w-[140px]">
                           <Search className="w-3.5 h-3.5 text-gray-400" />
                           <input 
                             type="text" 
                             placeholder="搜索商品名称/货号" 
                             className="text-xs bg-transparent border-none focus:ring-0 p-0 text-gray-700 w-full placeholder:text-gray-400"
                           />
                         </div>
                         <div className="w-[1px] h-4 bg-gray-200 my-auto"></div>
                         
                         <div className="flex items-center gap-2">
                           <Calendar className="w-3.5 h-3.5 text-gray-400" />
                           <select className="text-xs bg-transparent border-none focus:ring-0 p-0 text-gray-700 cursor-pointer">
                             <option>近30天</option>
                             <option>本月</option>
                             <option>上月</option>
                             <option>本季度</option>
                             <option>自定义时间</option>
                           </select>
                         </div>
                         <div className="w-[1px] h-4 bg-gray-200 my-auto"></div>

                         <div className="flex items-center gap-2">
                           <Activity className="w-3.5 h-3.5 text-gray-400" />
                           <select className="text-xs bg-transparent border-none focus:ring-0 p-0 text-gray-700 cursor-pointer">
                             <option>全部活动</option>
                             <option>618大促</option>
                             <option>双11预售</option>
                             <option>年货节</option>
                           </select>
                         </div>
                         <div className="w-[1px] h-4 bg-gray-200 my-auto"></div>

                         <div className="flex items-center gap-2">
                           <Globe className="w-3.5 h-3.5 text-gray-400" />
                           <select className="text-xs bg-transparent border-none focus:ring-0 p-0 text-gray-700 cursor-pointer">
                             <option>全部平台</option>
                             <option>微信商城</option>
                             <option>抖音小店</option>
                             <option>快手小店</option>
                           </select>
                         </div>
                      </div>

                      {/* 统计卡片 */}
                      <div className="grid grid-cols-5 gap-3">
                        {[
                          { label: '总账单金额', value: '¥ 128,450.00', icon: Wallet, color: 'text-gray-900', bg: 'bg-gray-100' },
                          { label: '已结算金额', value: '¥ 98,200.00', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
                          { label: '未结算金额', value: '¥ 30,250.00', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
                          { label: '退款金额', value: '¥ 1,280.00', icon: RotateCcw, color: 'text-red-600', bg: 'bg-red-50' },
                          { label: '售后赔付', value: '¥ 450.00', icon: AlertCircle, color: 'text-purple-600', bg: 'bg-purple-50' },
                        ].map((stat, i) => (
                          <div key={i} className={`p-3 rounded-xl border border-gray-100 ${stat.bg.replace('50', '50/50')} flex flex-col gap-2`}>
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-gray-500">{stat.label}</span>
                              <stat.icon className={`w-3.5 h-3.5 ${stat.color} opacity-70`} />
                            </div>
                            <div className={`text-sm font-bold ${stat.color}`}>{stat.value}</div>
                          </div>
                        ))}
                      </div>

                      {/* 账单列表模拟 */}
                      <div className="border border-gray-100 rounded-lg overflow-hidden">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-gray-50 border-b border-gray-100 text-gray-500">
                            <tr>
                              <th className="px-3 py-2 font-medium">账单日期</th>
                              <th className="px-3 py-2 font-medium">��联商品</th>
                              <th className="px-3 py-2 font-medium">所属活动</th>
                              <th className="px-3 py-2 font-medium">销售平台</th>
                              <th className="px-3 py-2 font-medium text-right">金额</th>
                              <th className="px-3 py-2 font-medium text-center">状态</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-50">
                            {[1, 2, 3, 4, 5].map((_, i) => (
                              <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-3 py-2.5 text-gray-600">2024-03-{20 - i}</td>
                                <td className="px-3 py-2.5 font-medium text-gray-900">
                                  <div className="flex items-center gap-1.5">
                                    <div className="w-6 h-6 bg-gray-100 rounded bg-cover bg-center" style={{ backgroundImage: `url(https://source.unsplash.com/random/100x100?product=${i})` }}></div>
                                    <span className="truncate max-w-[120px]">高级定制{['衬衫', '连衣裙', '外套', '长裤', '半裙'][i]}...</span>
                                  </div>
                                </td>
                                <td className="px-3 py-2.5 text-gray-600">{['春季上新', '618大促', '日常销售', '直播专场', '清仓特卖'][i]}</td>
                                <td className="px-3 py-2.5 text-gray-600 flex items-center gap-1">
                                  {i % 2 === 0 ? <Globe className="w-3 h-3 text-blue-400" /> : <Smartphone className="w-3 h-3 text-purple-400" />}
                                  {['微信商城', '抖音小店'][i % 2]}
                                </td>
                                <td className="px-3 py-2.5 text-right font-mono font-medium text-gray-900">¥ {((Math.random() * 500) + 100).toFixed(2)}</td>
                                <td className="px-3 py-2.5 text-center">
                                  <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] ${
                                    i === 0 ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'
                                  }`}>
                                    {i === 0 ? '待结算' : '已结算'}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <DialogFooter className="border-t border-gray-100 p-6 bg-white shrink-0 flex sm:justify-between items-center w-full">
                       <div className="text-xs text-gray-400 flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full">
                         <Bot className="w-3.5 h-3.5 text-indigo-500" />
                         <span>AI机器人将在每天 <span className="font-mono font-medium text-gray-600">10:00</span> 自动核对前一日账单</span>
                       </div>
                       <div className="flex gap-2">
                         <button className="px-3 py-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors flex items-center gap-1.5">
                           <Printer className="w-3.5 h-3.5" />
                           导出报表
                         </button>
                         <button 
                           onClick={() => toast.success('已触发AI机器人推送账单', { description: `正在向 ${supplier.wechatName} 发送本月对账单...` })}
                           className="px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors shadow-sm hover:shadow flex items-center gap-1.5"
                         >
                           <Send className="w-3.5 h-3.5" />
                           一键推送对账
                         </button>
                       </div>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </td>
            </tr>
          );
        })}
          </tbody>
        </table>
        {visibleSuppliers.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">暂无供应商数据</p>
            <p className="text-sm text-gray-400 mt-1">请输入微信号或微信群名称搜索</p>
          </div>
        )}
      </div>
      )}
      
      {/* 操作日志面板 - 仅管理员可见 */}
      {(userRole === 'manager' || userRole === 'admin') && operationLogs.length > 0 && (
        <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 rounded-xl shadow-lg border-2 border-orange-200 p-4 mt-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">操作日志监控</h3>
                <p className="text-xs text-gray-600">实时记录所有操作，确保数据真实性</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-orange-600 text-white rounded-full text-xs font-bold">
                {userRole === 'admin' ? '🔑 总管理员' : '👑 部门负责人'}
              </span>
              <button
                onClick={() => setOperationLogs([])}
                className="px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded text-xs font-medium transition-colors"
              >
                清空日志
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-orange-200 max-h-64 overflow-y-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-orange-50 to-amber-50 border-b-2 border-orange-200 sticky top-0">
                <tr>
                  <th className="px-3 py-2 text-left text-xs font-bold text-gray-700">时间</th>
                  <th className="px-3 py-2 text-left text-xs font-bold text-gray-700">操作人</th>
                  <th className="px-3 py-2 text-left text-xs font-bold text-gray-700">供应商</th>
                  <th className="px-3 py-2 text-left text-xs font-bold text-gray-700">操作内容</th>
                  <th className="px-3 py-2 text-left text-xs font-bold text-gray-700">变更前</th>
                  <th className="px-3 py-2 text-left text-xs font-bold text-gray-700">变更后</th>
                </tr>
              </thead>
              <tbody>
                {operationLogs.slice(0, 20).map((log, index) => (
                  <tr key={log.id} className={`border-b border-gray-100 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-orange-50 transition-colors`}>
                    <td className="px-3 py-2 text-xs text-gray-600">
                      {new Date(log.timestamp).toLocaleString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </td>
                    <td className="px-3 py-2 text-xs">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        log.operatorRole === 'admin' ? 'bg-red-100 text-red-700' :
                        log.operatorRole === 'manager' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {log.operator}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-xs font-mono text-gray-900">{log.supplierName}</td>
                    <td className="px-3 py-2 text-xs font-medium text-gray-700">{log.action}</td>
                    <td className="px-3 py-2 text-xs text-gray-600">{log.oldValue || '-'}</td>
                    <td className="px-3 py-2 text-xs text-gray-600">{log.newValue || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {operationLogs.length > 20 && (
            <div className="text-center mt-2">
              <p className="text-xs text-gray-500">
                显示最近20条记录，共 {operationLogs.length} 条
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
  };

  return (
    <div className="supplier-mini-theme min-h-screen p-5">
      <div className="max-w-7xl mx-auto">
        {/* 页面头部 */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <Building2 className="w-9 h-9 rounded-xl bg-[#d8ff38] p-2 text-[#111111]" />
                供应商管理中心
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                多级审核流程 · 业务员推荐 · 收益分配管理
              </p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowChatModal(true)}
                className="supplier-utility-button px-4 py-2 transition-all flex items-center gap-2"
              >
                <MessagesSquare className="w-4 h-4" />
                聊天中心
              </button>
              <button 
                onClick={() => setShowInviteModal(true)}
                className="supplier-invite-button px-4 py-2 transition-all flex items-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                邀请供应商入驻
              </button>
            </div>
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-8 gap-3">
            <motion.div whileHover={{ y: -1 }} className="supplier-metric-card p-3">
              <div className="flex items-center gap-1.5 mb-1"><Building2 className="w-5 h-5 text-blue-600" /><span className="text-xs text-gray-600">供应商</span></div>
              <p className="text-xl font-bold text-gray-900">{stats.totalSuppliers}</p><p className="text-xs text-gray-500 mt-0.5">在售{stats.sellingSuppliers}</p>
            </motion.div>
            <motion.div whileHover={{ y: -1 }} className="supplier-metric-card p-3">
              <div className="flex items-center gap-1.5 mb-1"><Package className="w-5 h-5 text-blue-600" /><span className="text-xs text-gray-600">商品数</span></div>
              <p className="text-xl font-bold text-gray-900">{stats.totalProducts}</p><p className="text-xs text-gray-500 mt-0.5">在售{stats.sellingProducts}</p>
            </motion.div>
            <motion.div whileHover={{ y: -1 }} className="supplier-metric-card p-3">
              <div className="flex items-center gap-1.5 mb-1"><Clock className="w-5 h-5 text-orange-600" /><span className="text-xs text-gray-600">待审核</span></div>
              <p className="text-xl font-bold text-gray-900">{stats.pendingAudit}</p><p className="text-xs text-gray-500 mt-0.5">通过{stats.activeSuppliers}</p>
            </motion.div>
            <motion.div whileHover={{ y: -1 }} className="supplier-metric-card p-3">
              <div className="flex items-center gap-1.5 mb-1"><BarChart3 className="w-5 h-5 text-green-600" /><span className="text-xs text-gray-600">销售额</span></div>
              <p className="text-xl font-bold text-gray-900 text-[16px]">¥{(stats.totalSalesAmount / 10000).toFixed(1)}万</p><p className="text-xs text-gray-500 mt-0.5">利润{stats.avgProfit}%</p>
            </motion.div>
            <motion.div whileHover={{ y: -1 }} className="supplier-metric-card p-3">
              <div className="flex items-center gap-1.5 mb-1"><Truck className="w-5 h-5 text-blue-600" /><span className="text-xs text-gray-600">发货量</span></div>
              <p className="text-xl font-bold text-gray-900">{(stats.totalShipments / 1000).toFixed(1)}K</p><p className="text-xs text-gray-500 mt-0.5">履约98%</p>
            </motion.div>
            <motion.div whileHover={{ y: -1 }} className="supplier-metric-card p-3">
              <div className="flex items-center gap-1.5 mb-1"><RotateCcw className="w-5 h-5 text-red-600" /><span className="text-xs text-gray-600">退款</span></div>
              <p className="text-xl font-bold text-gray-900">{stats.refundCount}</p><p className="text-xs text-gray-500 mt-0.5">率{stats.refundRate}%</p>
            </motion.div>
            <motion.div whileHover={{ y: -1 }} className="supplier-metric-card p-3">
              <div className="flex items-center gap-1.5 mb-1"><UserPlus className="w-5 h-5 text-purple-600" /><span className="text-xs text-gray-600">已邀请</span></div>
              <p className="text-xl font-bold text-gray-900">{stats.invitedCount}</p><p className="text-xs text-gray-500 mt-0.5">本月新增</p>
            </motion.div>
            <motion.div whileHover={{ y: -1 }} className="supplier-metric-card p-3">
              <div className="flex items-center gap-1.5 mb-1"><CheckCircle className="w-5 h-5 text-green-600" /><span className="text-xs text-gray-600">已填写</span></div>
              <p className="text-xl font-bold text-gray-900">{stats.completedCount}</p><p className="text-xs text-gray-500 mt-0.5">率{stats.completionRate}%</p>
            </motion.div>
          </div>
        </div>

        {/* 标签页和筛选 - 仅在列表模式显示 */}
        {viewMode === 'list' && (
          <div className="supplier-list-panel mb-4">
            <div className="flex items-center justify-between border-b border-gray-200 px-[16px] py-[10px] pt-[8px] pr-[16px] pb-[5px] pl-[16px]">
            <div className="flex gap-2">
              {[
                { key: 'wechat', label: '全部供应商' },
                { key: 'pending', label: '待审核' },
                { key: 'approved', label: '已通过' },
                { key: 'rejected', label: '已拒绝' },
                { key: 'blacklist', label: '黑名单' }
              ].map(tab => {
                const getCount = () => {
                  switch(tab.key) {
                    case 'wechat': return supplierDataByTab('all').length;
                    case 'pending': return supplierDataByTab('pending').length;
                    case 'approved': return supplierDataByTab('approved').length;
                    case 'rejected': return supplierDataByTab('rejected').length;
                    case 'blacklist': return supplierDataByTab('blacklist').length;
                    default: return 0;
                  }
                };
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as typeof activeTab)}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.key
                        ? 'bg-[#111111] text-[#d8ff38] shadow-none'
                        : 'border border-transparent text-gray-600 hover:border-[#dce3df] hover:bg-[#f7f9f8]'
                    }`}
                  >
                    {tab.label}
                    <span className={`absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full text-xs font-semibold ${
                      activeTab === tab.key ? 'bg-[#d8ff38] text-[#111111]' : tab.key === 'blacklist' ? 'bg-gray-900' : 'bg-[#3b82f6]'
                    } ${activeTab === tab.key ? '' : 'text-white'}`}>
                      {getCount()}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2">
              <div className="flex bg-[#f5f7f6] rounded-xl p-1 border border-[#e3e8e5] h-[38px] items-center">
                <button
                  onClick={() => setDisplayMode('list')}
                  className={`p-1.5 rounded transition-all ${
                    displayMode === 'list' 
                      ? 'bg-[#111111] text-[#d8ff38] shadow-none'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                  title="社群表单模式"
                >
                  <LayoutList className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDisplayMode('card')}
                  className={`p-1.5 rounded transition-all ${
                    displayMode === 'card' 
                      ? 'bg-[#111111] text-[#d8ff38] shadow-none'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                  title="卡片模式"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="✨ AI智能搜索供��商..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="supplier-search-field pl-[40px] pr-[16px] py-2 border rounded-xl text-sm focus:outline-none text-[14px] pt-[6px] pb-[6px]"
                />
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="supplier-filter-field px-[16px] py-[6px] border rounded-xl text-sm focus:outline-none"
              >
                <option value="all">全部状态</option>
                <option value="pending_recommender">待推荐人审核</option>
                <option value="pending_manager">待经理审核</option>
                <option value="pending_company">待公司审核</option>
                <option value="approved">已通过</option>
                <option value="rejected">已拒绝</option>
                <option value="blacklist">黑名单</option>
              </select>
            </div>
          </div>

          {/* 内容区域 */}
          <div className="p-1 min-h-[600px] relative pb-16">
            {activeTab === 'wechat' && renderAllSuppliers(supplierDataByTab('all'))}
            {activeTab === 'pending' && renderPendingList()}
            {activeTab === 'approved' && renderApprovedList()}
            {activeTab === 'rejected' && renderRejectedList()}
            {activeTab === 'blacklist' && renderAllSuppliers(supplierDataByTab('blacklist'), 'blacklist')}
            
            {/* 分页控制器 - 仅在列表模式显示 - 固定在底部 */}
            {viewMode === 'list' && (
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-2 bg-white border-t border-gray-200 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-600">每页显示：</span>
                  <select
                    value={itemsPerPage}
                    onChange={(e) => setItemsPerPage(Number(e.target.value))}
                    className="px-3 py-1 border border-gray-300 rounded text-xs font-medium bg-white hover:border-blue-400 focus:border-blue-500 focus:outline-none transition-colors"
                  >
                    <option value={10}>10 条</option>
                    <option value={20}>20 条</option>
                    <option value={30}>30 条</option>
                    <option value={50}>50 条</option>
                    <option value={100}>100 条</option>
                  </select>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-600">
                    第 1 页 / 共 {Math.ceil(supplierDataByTab(activeTab === 'wechat' ? 'all' : activeTab).length / itemsPerPage)} 页
                  </span>
                  <div className="flex gap-1">
                    <button
                      disabled={true}
                      className="px-3 py-1 border border-gray-300 rounded text-xs font-medium bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-1"
                    >
                      <ChevronLeft className="w-3 h-3" />
                      上一页
                    </button>
                    <button
                      disabled={false}
                      className="px-3 py-1 border border-gray-300 rounded text-xs font-medium bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-1"
                    >
                      下一页
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          </div>
        )}

        {/* 聊天视图 - 单独渲染 */}
        {viewMode === 'chat' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-4">
            <div className="p-4">
              {renderChatView()}
            </div>
          </div>
        )}

        {/* 聊天中心弹窗 */}
        {showChatModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`bg-white rounded-2xl shadow-2xl overflow-hidden transition-all ${
                isChatModalFullscreen 
                  ? 'w-full h-full' 
                  : 'w-[90vw] h-[90vh]'
              }`}
              style={{ resize: isChatModalFullscreen ? 'none' : 'both', minWidth: '800px', minHeight: '600px' }}
            >
              {/* 弹窗头部 */}
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <MessagesSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">聊天中心</h3>
                    <p className="text-sm text-white/80">与供应商沟通交流</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsChatModalFullscreen(!isChatModalFullscreen)}
                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
                    title={isChatModalFullscreen ? '退出全屏' : '全屏'}
                  >
                    <Maximize2 className="w-5 h-5 text-white" />
                  </button>
                  <button
                    onClick={() => {
                      setShowChatModal(false);
                      setIsChatModalFullscreen(false);
                    }}
                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* 聊天内容区域 */}
              <div className="h-[calc(100%-80px)] overflow-hidden">
                {renderChatView()}
              </div>
            </motion.div>
          </div>
        )}

        {/* 审核流程弹窗 */}
        <Dialog open={showAuditWorkflow && !!selectedSupplier} onOpenChange={(open) => {
          if (!open) {
            setShowAuditWorkflow(false);
            setTimeout(() => setSelectedSupplier(null), 300);
          }
        }}>
          <DialogContent className="w-screen h-screen max-w-none !max-w-none rounded-none p-0 gap-0 bg-gray-50 border-none shadow-none [&>button]:hidden !top-0 !left-0 !translate-x-0 !translate-y-0 data-[state=open]:slide-in-from-bottom-0 data-[state=closed]:slide-out-to-bottom-0 data-[state=closed]:zoom-out-100 data-[state=open]:zoom-in-100">
            <DialogHeader className="sr-only">
              <DialogTitle>供应商入驻审核</DialogTitle>
              <DialogDescription>审核供应商资料</DialogDescription>
            </DialogHeader>
            {selectedSupplier && (
              <SupplierAuditWorkflow
                supplier={selectedSupplier}
                handleSubmit={handleSupplierReview}
                onClose={() => {
                  setShowAuditWorkflow(false);
                  setTimeout(() => setSelectedSupplier(null), 300);
                }}
              />
            )}
          </DialogContent>
        </Dialog>

        {/* 商品列表弹窗 */}
        {showProductList && selectedSupplierForProducts && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
            >
              {/* 弹窗头部 */}
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {selectedSupplierForProducts.companyName}
                    </h3>
                    <p className="text-sm text-white/80">
                      商品列表 · 共 {selectedSupplierForProducts.productCount} 个商品
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowProductList(false);
                    setSelectedSupplierForProducts(null);
                    setProductSearchQuery('');
                  }}
                  className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* 搜索和筛选栏 */}
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="搜索商品名称、货号、供货商品编号..."
                      value={productSearchQuery}
                      onChange={(e) => setProductSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="all">全部分类</option>
                    <option value="electronics">电子配件</option>
                    <option value="sports">运动健身</option>
                    <option value="office">办公用品</option>
                    <option value="home">家居生活</option>
                  </select>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="all">全部状态</option>
                    <option value="active">在售</option>
                    <option value="inactive">下架</option>
                  </select>
                </div>
              </div>

              {/* 商品列表 */}
              <div className="px-6 py-4 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 220px)' }}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {generateSupplierProducts(selectedSupplierForProducts.id, selectedSupplierForProducts.productCount)
                    .filter(product => 
                      productSearchQuery === '' || 
                      product.name.toLowerCase().includes(productSearchQuery.toLowerCase()) ||
                      product.articleNumber.toLowerCase().includes(productSearchQuery.toLowerCase()) ||
                      product.supplierCode.toLowerCase().includes(productSearchQuery.toLowerCase())
                    )
                    .map(product => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all group"
                      >
                        {/* 商品图片 */}
                        <div className="relative h-48 bg-gray-100 overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className={`absolute top-2 right-2 px-2 py-1 rounded-lg text-xs font-medium ${
                            product.status === 'active' 
                              ? 'bg-green-500 text-white' 
                              : 'bg-gray-500 text-white'
                          }`}>
                            {product.status === 'active' ? '在售' : '下架'}
                          </div>
                        </div>

                        {/* 商品信息 */}
                        <div className="p-4">
                          <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">
                            {product.name}
                          </h4>
                          
                          <div className="space-y-1.5 mb-3">
                            <div className="flex items-center gap-2 text-xs">
                              <Tag className="w-3 h-3 text-blue-600" />
                              <span className="text-gray-500">货号:</span>
                              <span className="font-medium text-blue-600">{product.articleNumber}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <Box className="w-3 h-3 text-purple-600" />
                              <span className="text-gray-500">供货编号:</span>
                              <span className="font-medium text-purple-600">{product.supplierCode}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                            <div>
                              <div className="text-xs text-gray-500">价格</div>
                              <div className="text-lg font-bold text-red-600">¥{product.price}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-gray-500">库存</div>
                              <div className={`font-semibold ${product.stock < 50 ? 'text-red-600' : 'text-green-600'}`}>
                                {product.stock}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-gray-500">销量</div>
                              <div className="font-semibold text-blue-600">
                                {product.sales}
                              </div>
                            </div>
                          </div>

                          {/* 操作按钮 */}
                          <div className="mt-3 flex gap-2">
                            <button className="flex-1 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:shadow-md transition-all text-xs font-medium">
                              <Eye className="w-3 h-3 inline mr-1" />
                              详情
                            </button>
                            <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-xs">
                              <MoreVertical className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                </div>
              </div>

              {/* 底部统计 */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-green-600" />
                      <span className="text-gray-600">在售商品:</span>
                      <span className="font-semibold text-green-600">
                        {generateSupplierProducts(selectedSupplierForProducts.id, selectedSupplierForProducts.productCount)
                          .filter(p => p.status === 'active').length}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      <span className="text-gray-600">总销量:</span>
                      <span className="font-semibold text-blue-600">
                        {generateSupplierProducts(selectedSupplierForProducts.id, selectedSupplierForProducts.productCount)
                          .reduce((sum, p) => sum + p.sales, 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setShowProductList(false);
                      setSelectedSupplierForProducts(null);
                      setProductSearchQuery('');
                    }}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors text-sm font-medium"
                  >
                    关闭
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* 邀请供应商弹窗 */}
        {showInviteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* 弹窗头部 */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">邀请供应商入驻</h2>
                    <p className="text-xs text-gray-500">填写基本信息，生成邀请链接</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* 弹窗内容 */}
              <div className="p-6">
                <div className="space-y-5">
                  {/* H5邀请链接 */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <Globe className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">H5邀请链接</h3>
                        <p className="text-xs text-gray-600">网页版注册，支持微信/浏览器打开</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {/* H5链接 */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          readOnly
                          className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 font-mono"
                          value="https://h5.supplier.com/invite/ABC123"
                        />
                        <button
                          type="button"
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors whitespace-nowrap flex items-center gap-1.5"
                        >
                          <Copy className="w-4 h-4" />
                          复制
                        </button>
                      </div>

                      {/* 二维码尺寸选择 */}
                      <div className="bg-white rounded-lg p-3 border border-blue-200">
                        <label className="block text-xs text-gray-600 mb-2">选择二维码尺寸</label>
                        <div className="flex gap-2 mb-3">
                          {(['small', 'medium', 'large'] as const).map(size => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => setH5QrSize(size)}
                              className={`flex-1 px-3 py-2 rounded-lg text-sm transition-all ${
                                h5QrSize === size
                                  ? 'bg-blue-600 text-white shadow-md'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {size === 'small' && '小 (128px)'}
                              {size === 'medium' && '中 (256px)'}
                              {size === 'large' && '大 (512px)'}
                            </button>
                          ))}
                        </div>
                        
                        {/* 二维码预览 */}
                        <div className="flex items-center gap-3">
                          <div 
                            className={`bg-white rounded-lg p-2 border-2 border-blue-200 flex items-center justify-center flex-shrink-0 ${
                              h5QrSize === 'small' ? 'w-20 h-20' : h5QrSize === 'medium' ? 'w-32 h-32' : 'w-40 h-40'
                            }`}
                          >
                            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 rounded flex items-center justify-center">
                              <QrCode className={`text-blue-600 ${
                                h5QrSize === 'small' ? 'w-12 h-12' : h5QrSize === 'medium' ? 'w-20 h-20' : 'w-28 h-28'
                              }`} />
                            </div>
                          </div>
                          <div className="flex-1 text-xs text-gray-600">
                            <p className="mb-2">• 客户扫码可看到邀请人信息</p>
                            <p className="mb-2">• 直接跳转注册页面</p>
                            <button
                              type="button"
                              className="w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors flex items-center justify-center gap-1.5"
                            >
                              <Download className="w-4 h-4" />
                              下载H5二维码
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 小程序邀请 */}
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-100">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                        <Smartphone className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">小程序邀请</h3>
                        <p className="text-xs text-gray-600">微信小程序注册，永久有效</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {/* 邀请码设置 */}
                      <div className="bg-white rounded-lg p-3 border border-purple-200">
                        <label className="block text-xs text-gray-600 mb-2">设置专属邀请码（永久有效）</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="输入自定义邀请码"
                            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all font-mono"
                            defaultValue="SUPPLIER2024"
                          />
                          <button
                            type="button"
                            className="px-3 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg text-sm transition-colors whitespace-nowrap"
                          >
                            随机生成
                          </button>
                        </div>
                      </div>

                      {/* 小程序链接 */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          readOnly
                          className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 font-mono"
                          value="weixin://dl/business/?t=ABC123XYZ"
                        />
                        <button
                          type="button"
                          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm transition-colors whitespace-nowrap flex items-center gap-1.5"
                        >
                          <Copy className="w-4 h-4" />
                          复制
                        </button>
                      </div>

                      {/* 小程序码尺寸选择 */}
                      <div className="bg-white rounded-lg p-3 border border-purple-200">
                        <label className="block text-xs text-gray-600 mb-2">选择小程序码尺寸</label>
                        <div className="flex gap-2 mb-3">
                          {(['small', 'medium', 'large'] as const).map(size => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => setMiniQrSize(size)}
                              className={`flex-1 px-3 py-2 rounded-lg text-sm transition-all ${
                                miniQrSize === size
                                  ? 'bg-purple-600 text-white shadow-md'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {size === 'small' && '小 (128px)'}
                              {size === 'medium' && '中 (256px)'}
                              {size === 'large' && '大 (512px)'}
                            </button>
                          ))}
                        </div>
                        
                        {/* 小程序码预览 */}
                        <div className="flex items-center gap-3">
                          <div 
                            className={`bg-white rounded-lg p-2 border-2 border-purple-200 flex items-center justify-center flex-shrink-0 ${
                              miniQrSize === 'small' ? 'w-20 h-20' : miniQrSize === 'medium' ? 'w-32 h-32' : 'w-40 h-40'
                            }`}
                          >
                            <div className="w-full h-full bg-gradient-to-br from-purple-100 to-purple-200 rounded flex items-center justify-center">
                              <QrCode className={`text-purple-600 ${
                                miniQrSize === 'small' ? 'w-12 h-12' : miniQrSize === 'medium' ? 'w-20 h-20' : 'w-28 h-28'
                              }`} />
                            </div>
                          </div>
                          <div className="flex-1 text-xs text-gray-600">
                            <p className="mb-2">• 客户扫码可看到邀请人信息</p>
                            <p className="mb-2">• 输入邀请码自动关联</p>
                            <button
                              type="button"
                              className="w-full px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm transition-colors flex items-center justify-center gap-1.5"
                            >
                              <Download className="w-4 h-4" />
                              下载小程序码
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI邀请海报生成 */}
                  <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-5 border border-orange-100">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">AI邀请海报生成</h3>
                        <p className="text-xs text-gray-600">模板库或AI设计，多尺寸规格场景适配</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {/* 选择二维码类型 */}
                      <div className="bg-white rounded-lg p-3 border border-orange-200">
                        <label className="block text-xs text-gray-600 mb-2">选择添加到海报的二维码</label>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setPosterQrType('h5')}
                            className={`flex-1 px-4 py-2.5 rounded-lg text-sm transition-all flex items-center justify-center gap-2 ${
                              posterQrType === 'h5'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <Globe className="w-4 h-4" />
                            H5二维码
                          </button>
                          <button
                            type="button"
                            onClick={() => setPosterQrType('mini')}
                            className={`flex-1 px-4 py-2.5 rounded-lg text-sm transition-all flex items-center justify-center gap-2 ${
                              posterQrType === 'mini'
                                ? 'bg-purple-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <Smartphone className="w-4 h-4" />
                            小程序码
                          </button>
                        </div>
                      </div>

                      {/* 模板库选择 */}
                      <div className="bg-white rounded-lg p-3 border border-orange-200">
                        <div className="flex items-center gap-2 mb-3">
                          <Layout className="w-4 h-4 text-orange-600" />
                          <label className="text-xs text-gray-600 font-medium">选择海报模板</label>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {/* 模板1 - 商务风格 */}
                          <button
                            type="button"
                            onClick={() => setPosterTemplate('template1')}
                            className={`relative aspect-[3/4] rounded-lg border-2 transition-all overflow-hidden ${
                              posterTemplate === 'template1'
                                ? 'border-orange-600 shadow-md'
                                : 'border-gray-200 hover:border-orange-300'
                            }`}
                          >
                            <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-700 p-2 flex flex-col">
                              <div className="text-white text-xs font-medium mb-auto">商务</div>
                              <div className="w-full aspect-square bg-white rounded opacity-80"></div>
                            </div>
                            {posterTemplate === 'template1' && (
                              <div className="absolute top-1 right-1 w-4 h-4 bg-orange-600 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </button>

                          {/* 模板2 - 现代简约 */}
                          <button
                            type="button"
                            onClick={() => setPosterTemplate('template2')}
                            className={`relative aspect-[3/4] rounded-lg border-2 transition-all overflow-hidden ${
                              posterTemplate === 'template2'
                                ? 'border-orange-600 shadow-md'
                                : 'border-gray-200 hover:border-orange-300'
                            }`}
                          >
                            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-300 p-2 flex flex-col">
                              <div className="text-gray-800 text-xs font-medium mb-auto">简约</div>
                              <div className="w-full aspect-square bg-white rounded shadow-sm"></div>
                            </div>
                            {posterTemplate === 'template2' && (
                              <div className="absolute top-1 right-1 w-4 h-4 bg-orange-600 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </button>

                          {/* 模板3 - 科技感 */}
                          <button
                            type="button"
                            onClick={() => setPosterTemplate('template3')}
                            className={`relative aspect-[3/4] rounded-lg border-2 transition-all overflow-hidden ${
                              posterTemplate === 'template3'
                                ? 'border-orange-600 shadow-md'
                                : 'border-gray-200 hover:border-orange-300'
                            }`}
                          >
                            <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 p-2 flex flex-col">
                              <div className="text-white text-xs font-medium mb-auto">科技</div>
                              <div className="w-full aspect-square bg-white rounded opacity-90"></div>
                            </div>
                            {posterTemplate === 'template3' && (
                              <div className="absolute top-1 right-1 w-4 h-4 bg-orange-600 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </button>

                          {/* AI自动设计 */}
                          <button
                            type="button"
                            onClick={() => setPosterTemplate('ai-design')}
                            className={`relative aspect-[3/4] rounded-lg border-2 transition-all overflow-hidden ${
                              posterTemplate === 'ai-design'
                                ? 'border-orange-600 shadow-md'
                                : 'border-gray-200 hover:border-orange-300'
                            }`}
                          >
                            <div className="w-full h-full bg-gradient-to-br from-orange-400 to-amber-500 p-2 flex flex-col items-center justify-center">
                              <Sparkles className="w-6 h-6 text-white mb-1" />
                              <div className="text-white text-xs font-medium">AI设计</div>
                            </div>
                            {posterTemplate === 'ai-design' && (
                              <div className="absolute top-1 right-1 w-4 h-4 bg-orange-600 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* 尺寸规格选择 */}
                      <div className="bg-white rounded-lg p-3 border border-orange-200">
                        <div className="flex items-center gap-2 mb-3">
                          <Maximize2 className="w-4 h-4 text-orange-600" />
                          <label className="text-xs text-gray-600 font-medium">尺寸规格</label>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setPosterSize('square')}
                            className={`px-3 py-2 rounded-lg text-xs transition-all ${
                              posterSize === 'square'
                                ? 'bg-orange-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <div className="font-medium mb-0.5">朋友圈</div>
                            <div className="text-xs opacity-80">1:1 方图</div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPosterSize('banner')}
                            className={`px-3 py-2 rounded-lg text-xs transition-all ${
                              posterSize === 'banner'
                                ? 'bg-orange-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <div className="font-medium mb-0.5">公众号头图</div>
                            <div className="text-xs opacity-80">2.35:1 横图</div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPosterSize('poster')}
                            className={`px-3 py-2 rounded-lg text-xs transition-all ${
                              posterSize === 'poster'
                                ? 'bg-orange-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <div className="font-medium mb-0.5">海报</div>
                            <div className="text-xs opacity-80">3:4 竖图</div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPosterSize('mobile')}
                            className={`px-3 py-2 rounded-lg text-xs transition-all ${
                              posterSize === 'mobile'
                                ? 'bg-orange-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <div className="font-medium mb-0.5">手机壁纸</div>
                            <div className="text-xs opacity-80">9:16 竖图</div>
                          </button>
                        </div>
                      </div>

                      {/* 场景应用适配 */}
                      <div className="bg-white rounded-lg p-3 border border-orange-200">
                        <div className="flex items-center gap-2 mb-3">
                          <Palette className="w-4 h-4 text-orange-600" />
                          <label className="text-xs text-gray-600 font-medium">场景应用</label>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setPosterScene('wechat')}
                            className={`px-3 py-2 rounded-lg text-xs transition-all flex items-center gap-2 ${
                              posterScene === 'wechat'
                                ? 'bg-green-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <MessageSquare className="w-4 h-4" />
                            <div className="text-left">
                              <div className="font-medium">微信分享</div>
                              <div className="text-xs opacity-80">高清72dpi</div>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPosterScene('print')}
                            className={`px-3 py-2 rounded-lg text-xs transition-all flex items-center gap-2 ${
                              posterScene === 'print'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <ImageIcon className="w-4 h-4" />
                            <div className="text-left">
                              <div className="font-medium">线下打印</div>
                              <div className="text-xs opacity-80">印刷300dpi</div>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPosterScene('exhibition')}
                            className={`px-3 py-2 rounded-lg text-xs transition-all flex items-center gap-2 ${
                              posterScene === 'exhibition'
                                ? 'bg-purple-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <Box className="w-4 h-4" />
                            <div className="text-left">
                              <div className="font-medium">展会展示</div>
                              <div className="text-xs opacity-80">超清150dpi</div>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPosterScene('social')}
                            className={`px-3 py-2 rounded-lg text-xs transition-all flex items-center gap-2 ${
                              posterScene === 'social'
                                ? 'bg-pink-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <Globe className="w-4 h-4" />
                            <div className="text-left">
                              <div className="font-medium">社交媒体</div>
                              <div className="text-xs opacity-80">优化72dpi</div>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* 海报预览 */}
                      <div className="bg-white rounded-lg p-4 border border-orange-200">
                        <div className="flex items-start gap-4">
                          {/* 海报预览图 - 动态尺寸 */}
                          <div className="flex-shrink-0">
                            <div 
                              className={`bg-white rounded-lg border-2 border-orange-300 p-3 flex flex-col shadow-lg ${
                                posterSize === 'square' ? 'w-40 h-40' :
                                posterSize === 'banner' ? 'w-56 h-24' :
                                posterSize === 'poster' ? 'w-36 h-48' :
                                posterSize === 'mobile' ? 'w-32 h-56' :
                                'w-40 h-52'
                              }`}
                            >
                              <div className={`flex-1 rounded-lg flex flex-col items-center justify-center p-2 ${
                                posterTemplate === 'template1' ? 'bg-gradient-to-br from-blue-500 to-blue-700' :
                                posterTemplate === 'template2' ? 'bg-gradient-to-br from-gray-100 to-gray-300' :
                                posterTemplate === 'template3' ? 'bg-gradient-to-br from-purple-500 to-pink-500' :
                                'bg-gradient-to-br from-orange-400 to-amber-500'
                              }`}>
                                <div className={`text-center mb-1 ${posterTemplate === 'template2' ? 'text-gray-800' : 'text-white'}`}>
                                  <p className="text-xs font-semibold">供应商入驻邀请</p>
                                  {posterSize !== 'banner' && <p className="text-xs mt-0.5">诚邀您的加入</p>}
                                </div>
                                {posterSize !== 'banner' && (
                                  <>
                                    <div className={`bg-white rounded p-1 ${posterSize === 'mobile' ? 'w-16 h-16' : 'w-20 h-20'}`}>
                                      <div className={`w-full h-full rounded flex items-center justify-center ${
                                        posterQrType === 'h5' ? 'bg-gradient-to-br from-blue-100 to-blue-200' : 'bg-gradient-to-br from-purple-100 to-purple-200'
                                      }`}>
                                        <QrCode className={`${posterSize === 'mobile' ? 'w-10 h-10' : 'w-12 h-12'} ${posterQrType === 'h5' ? 'text-blue-600' : 'text-purple-600'}`} />
                                      </div>
                                    </div>
                                    <div className={`text-center text-xs mt-1 ${posterTemplate === 'template2' ? 'text-gray-700' : 'text-white'}`}>
                                      <p>张经理</p>
                                      <p>138-0000-1234</p>
                                    </div>
                                  </>
                                )}
                                {posterSize === 'banner' && (
                                  <div className="flex items-center gap-2">
                                    <div className="w-16 h-16 bg-white rounded p-1">
                                      <div className={`w-full h-full rounded flex items-center justify-center ${
                                        posterQrType === 'h5' ? 'bg-gradient-to-br from-blue-100 to-blue-200' : 'bg-gradient-to-br from-purple-100 to-purple-200'
                                      }`}>
                                        <QrCode className={`w-10 h-10 ${posterQrType === 'h5' ? 'text-blue-600' : 'text-purple-600'}`} />
                                      </div>
                                    </div>
                                    <div className={`text-xs ${posterTemplate === 'template2' ? 'text-gray-700' : 'text-white'}`}>
                                      <p>张经理 138-0000-1234</p>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* 海报信息 */}
                          <div className="flex-1 space-y-2">
                            <div className="text-xs text-gray-700 space-y-1">
                              <p className="flex items-center gap-1.5 font-medium text-gray-900">
                                <Sparkles className="w-3.5 h-3.5 text-orange-600" />
                                当前配置
                              </p>
                              <p className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
                                模板：{posterTemplate === 'template1' ? '商务风格' : posterTemplate === 'template2' ? '现代简约' : posterTemplate === 'template3' ? '科技感' : 'AI自动设计'}
                              </p>
                              <p className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
                                尺寸：{posterSize === 'square' ? '朋友圈 1:1' : posterSize === 'banner' ? '公众号 2.35:1' : posterSize === 'poster' ? '海报 3:4' : posterSize === 'mobile' ? '手机 9:16' : '自定义'}
                              </p>
                              <p className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
                                场景：{posterScene === 'wechat' ? '微信分享 72dpi' : posterScene === 'print' ? '线下打印 300dpi' : posterScene === 'exhibition' ? '展会展示 150dpi' : '社交媒体 72dpi'}
                              </p>
                              <p className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
                                二维码：{posterQrType === 'h5' ? 'H5链接' : '小程序'}
                              </p>
                            </div>
                            <button
                              type="button"
                              className="w-full px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-lg text-sm transition-all flex items-center justify-center gap-2 shadow-md"
                            >
                              <Sparkles className="w-4 h-4" />
                              {posterTemplate === 'ai-design' ? 'AI生成海报' : '生成海报'}
                            </button>
                            <button
                              type="button"
                              className="w-full px-4 py-2.5 bg-white border border-orange-300 hover:bg-orange-50 text-gray-700 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
                            >
                              <Download className="w-4 h-4" />
                              下载海报（{posterScene === 'print' ? '300dpi' : posterScene === 'exhibition' ? '150dpi' : '72dpi'}）
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI机器人协助推送 */}
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-green-100">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">AI机器人协助推送</h3>
                        <p className="text-xs text-gray-600">自动推送邀请内容，智能跟进注册进度</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {/* 选择推送类型 */}
                      <div className="bg-white rounded-lg p-3 border border-green-200">
                        <label className="block text-xs text-gray-600 mb-2">选择推送内容</label>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => setBotPushType('h5')}
                            className={`px-3 py-2.5 rounded-lg text-sm transition-all ${
                              botPushType === 'h5'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <Globe className="w-4 h-4 mx-auto mb-1" />
                            <div className="text-xs">H5链接</div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setBotPushType('mini')}
                            className={`px-3 py-2.5 rounded-lg text-sm transition-all ${
                              botPushType === 'mini'
                                ? 'bg-purple-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <Smartphone className="w-4 h-4 mx-auto mb-1" />
                            <div className="text-xs">小程序</div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setBotPushType('poster')}
                            className={`px-3 py-2.5 rounded-lg text-sm transition-all ${
                              botPushType === 'poster'
                                ? 'bg-orange-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <ImageIcon className="w-4 h-4 mx-auto mb-1" />
                            <div className="text-xs">邀请海报</div>
                          </button>
                        </div>
                      </div>

                      {/* 机器人功能说明 */}
                      <div className="bg-white rounded-lg p-3 border border-green-200">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <Bot className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 mb-1">供应链AI助手</div>
                            <div className="text-xs text-gray-600 space-y-0.5">
                              <p>• 推送添加机器人好友申请</p>
                              <p>• 自动拉入供应商服务群</p>
                              <p>• 推送选择的邀请内容</p>
                              <p>• 实时跟进注册填写进度</p>
                              <p>• 自动提醒未完成注册的供应商</p>
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="w-full px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors flex items-center justify-center gap-2 shadow-md"
                        >
                          <MessageSquare className="w-4 h-4" />
                          推送机器人邀请
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 邀请人信息展示 */}
                  <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl p-5 border border-gray-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Users className="w-4 h-4 text-gray-700" />
                      <h3 className="text-sm font-semibold text-gray-900">邀请人信息</h3>
                      <span className="text-xs text-gray-500">（客户端可见）</span>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-gray-500" />
                          <div>
                            <div className="text-xs text-gray-500">公司名称</div>
                            <div className="text-sm text-gray-900">深圳市跨境电商有限公司</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-500" />
                          <div>
                            <div className="text-xs text-gray-500">联系人</div>
                            <div className="text-sm text-gray-900">张经理</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <div>
                            <div className="text-xs text-gray-500">手机号码</div>
                            <div className="text-sm text-gray-900">138-0000-1234</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-gray-500" />
                          <div>
                            <div className="text-xs text-gray-500">电子邮箱</div>
                            <div className="text-sm text-gray-900">zhang@company.com</div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <div className="flex items-center gap-2 text-xs text-green-700">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>所有邀请方式的客户端都会显示以上邀请人信息</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 提示信息 */}
                  <div className="bg-amber-50 border border-amber-100 rounded-lg p-3">
                    <div className="flex gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-amber-800">
                        <p className="font-medium mb-1">使用说明</p>
                        <ul className="space-y-0.5 text-amber-700">
                          <li>• 供应商通过任意方式进入注册页，都能看到您的邀请人信息</li>
                          <li>• 填写完整信息后自动进入三级审核流程（推荐人→上级→公司）</li>
                          <li>• 您将作为推荐人参与第一级审核</li>
                          <li>• 可在邀请统计中查看所有邀请的填写状态和转化率</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* 底部按钮 */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowInviteModal(false)}
                      className="flex-1 px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors font-medium"
                    >
                      关闭
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* 重新提交审核模态框 */}
        {showResubmitModal && resubmitSupplier && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden"
            >
              {/* 弹窗头部 */}
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <RotateCcw className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">重新提交审核申请</h3>
                    <p className="text-xs text-blue-100 mt-0.5">
                      供应��：{resubmitSupplier.companyName} ({resubmitSupplier.name})
                      {resubmitSupplier.version && resubmitSupplier.version > 1 && (
                        <span className="ml-2 px-2 py-0.5 bg-white bg-opacity-20 rounded">
                          第{resubmitSupplier.version}次申请
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowResubmitModal(false);
                    setResubmitSupplier(null);
                    setUploadedFiles({});
                  }}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 弹窗内容 */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
                {/* 拒绝原因提示 */}
                {resubmitSupplier.rejectionReason && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-6">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-red-900 mb-1">上次被拒绝原因</h4>
                        <p className="text-sm text-red-700 mb-2">{resubmitSupplier.rejectionReason}</p>
                        {resubmitSupplier.rejectedBy && (
                          <p className="text-xs text-red-600">
                            拒绝人：{resubmitSupplier.rejectedBy} · {resubmitSupplier.rejectedAt}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* 修改资料表单 */}
                <div className="space-y-5">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      供应商基本信息
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          公司名称 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={resubmitData.companyName}
                          onChange={(e) => setResubmitData({ ...resubmitData, companyName: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="请输入公司全称"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          公司简称
                        </label>
                        <input
                          type="text"
                          value={resubmitData.shortName}
                          onChange={(e) => setResubmitData({ ...resubmitData, shortName: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="请输入公司简称"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          联系人 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={resubmitData.contactPerson}
                          onChange={(e) => setResubmitData({ ...resubmitData, contactPerson: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="请输入联系人姓名"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          联系电话 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          value={resubmitData.phone}
                          onChange={(e) => setResubmitData({ ...resubmitData, phone: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="请输入联系电话"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          电子邮箱 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          value={resubmitData.email}
                          onChange={(e) => setResubmitData({ ...resubmitData, email: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="请输入电子邮箱"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          所在地区 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={resubmitData.address}
                          onChange={(e) => setResubmitData({ ...resubmitData, address: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="省/市/区"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          经营类目 <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={resubmitData.category}
                          onChange={(e) => setResubmitData({ ...resubmitData, category: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">请选择</option>
                          <option value="电子产品">电子产品</option>
                          <option value="服装鞋帽">服装鞋帽</option>
                          <option value="家居用品">家居用品</option>
                          <option value="食品饮料">食品饮料</option>
                          <option value="美妆个护">美妆个护</option>
                          <option value="母婴用品">母婴用品</option>
                          <option value="运动户外">运动户外</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          商品类型
                        </label>
                        <input
                          type="text"
                          value={resubmitData.productType}
                          onChange={(e) => setResubmitData({ ...resubmitData, productType: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="如：3C数码、家纺日用等"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          进货类型 <span className="text-gray-400 text-xs">(可多选)</span>
                        </label>
                        <div className="flex gap-4">
                          {['工厂直供', '批发拿货', '代销分销', '一件代发'].map(type => (
                            <label key={type} className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                value={type}
                                checked={resubmitData.purchaseType.includes(type)}
                                onChange={(e) => {
                                  const newTypes = e.target.checked
                                    ? [...resubmitData.purchaseType, type]
                                    : resubmitData.purchaseType.filter(t => t !== type);
                                  setResubmitData({ ...resubmitData, purchaseType: newTypes });
                                }}
                                className="w-4 h-4 text-blue-600 rounded"
                              />
                              <span className="text-sm text-gray-700">{type}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 资质文件上传区域 */}
                  <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-5">
                    <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Upload className="w-4 h-4 text-blue-600" />
                      资质文件上传
                      <span className="text-xs font-normal text-gray-500 ml-auto">
                        支持 JPG、PNG、PDF 格式，单个文件不超过10MB
                      </span>
                    </h4>

                    <div className="grid grid-cols-2 gap-4">
                      {/* 营业执照 */}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          营业执照 <span className="text-red-500">*</span>
                          <span className="text-xs text-blue-600 ml-2">✨ 支持AI自动识别</span>
                        </label>
                        {uploadedFiles.businessLicense ? (
                          <div className="relative bg-green-50 border border-green-300 rounded-lg p-3">
                            <div className="flex items-start gap-3">
                              <FileText className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-green-900 truncate">
                                  {uploadedFiles.businessLicense.name}
                                </p>
                                <p className="text-xs text-green-600 mt-0.5">
                                  {new Date(uploadedFiles.businessLicense.uploadedAt).toLocaleString('zh-CN')}
                                </p>
                                {uploadedFiles.businessLicense.ocrData && (
                                  <div className="mt-2 pt-2 border-t border-green-200">
                                    <p className="text-xs text-green-700 font-medium mb-1">AI识别结果：</p>
                                    <p className="text-xs text-green-600">
                                      公司：{uploadedFiles.businessLicense.ocrData.companyName}
                                    </p>
                                  </div>
                                )}
                              </div>
                              <button
                                onClick={() => handleFileDelete('businessLicense')}
                                className="p-1 hover:bg-green-100 rounded transition-colors"
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <label className="block cursor-pointer">
                            <input
                              type="file"
                              accept="image/*,.pdf"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFileUpload(file, 'businessLicense');
                              }}
                              disabled={uploadingFile === 'businessLicense' || ocrProcessing}
                            />
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-400 hover:bg-blue-50 transition-all text-center">
                              {uploadingFile === 'businessLicense' ? (
                                <div className="flex flex-col items-center gap-2">
                                  <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                                  <span className="text-xs text-blue-600">上传中...</span>
                                </div>
                              ) : (
                                <>
                                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                                  <p className="text-xs text-gray-600">点击上传营业执照</p>
                                </>
                              )}
                            </div>
                          </label>
                        )}
                      </div>

                      {/* 税务登记证 */}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          税务登记证
                          <span className="text-xs text-blue-600 ml-2">✨ 支持AI自动识别</span>
                        </label>
                        {uploadedFiles.taxCertificate ? (
                          <div className="relative bg-green-50 border border-green-300 rounded-lg p-3">
                            <div className="flex items-start gap-3">
                              <FileText className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-green-900 truncate">
                                  {uploadedFiles.taxCertificate.name}
                                </p>
                                <p className="text-xs text-green-600 mt-0.5">
                                  {new Date(uploadedFiles.taxCertificate.uploadedAt).toLocaleString('zh-CN')}
                                </p>
                                {uploadedFiles.taxCertificate.ocrData && (
                                  <div className="mt-2 pt-2 border-t border-green-200">
                                    <p className="text-xs text-green-700 font-medium mb-1">AI识别结果：</p>
                                    <p className="text-xs text-green-600">
                                      税号：{uploadedFiles.taxCertificate.ocrData.taxNumber}
                                    </p>
                                  </div>
                                )}
                              </div>
                              <button
                                onClick={() => handleFileDelete('taxCertificate')}
                                className="p-1 hover:bg-green-100 rounded transition-colors"
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <label className="block cursor-pointer">
                            <input
                              type="file"
                              accept="image/*,.pdf"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFileUpload(file, 'taxCertificate');
                              }}
                              disabled={uploadingFile === 'taxCertificate' || ocrProcessing}
                            />
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-400 hover:bg-blue-50 transition-all text-center">
                              {uploadingFile === 'taxCertificate' ? (
                                <div className="flex flex-col items-center gap-2">
                                  <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                                  <span className="text-xs text-blue-600">上传中...</span>
                                </div>
                              ) : (
                                <>
                                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                                  <p className="text-xs text-gray-600">点击上传税务登记证</p>
                                </>
                              )}
                            </div>
                          </label>
                        )}
                      </div>

                      {/* 企业征信报告 */}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          企业征信报告
                        </label>
                        {uploadedFiles.creditReport ? (
                          <div className="relative bg-green-50 border border-green-300 rounded-lg p-3">
                            <div className="flex items-start gap-3">
                              <FileText className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-green-900 truncate">
                                  {uploadedFiles.creditReport.name}
                                </p>
                                <p className="text-xs text-green-600 mt-0.5">
                                  {new Date(uploadedFiles.creditReport.uploadedAt).toLocaleString('zh-CN')}
                                </p>
                              </div>
                              <button
                                onClick={() => handleFileDelete('creditReport')}
                                className="p-1 hover:bg-green-100 rounded transition-colors"
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <label className="block cursor-pointer">
                            <input
                              type="file"
                              accept="image/*,.pdf"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFileUpload(file, 'creditReport');
                              }}
                              disabled={uploadingFile === 'creditReport'}
                            />
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-400 hover:bg-blue-50 transition-all text-center">
                              {uploadingFile === 'creditReport' ? (
                                <div className="flex flex-col items-center gap-2">
                                  <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                                  <span className="text-xs text-blue-600">上传中...</span>
                                </div>
                              ) : (
                                <>
                                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                                  <p className="text-xs text-gray-600">点击上传征信报告</p>
                                </>
                              )}
                            </div>
                          </label>
                        )}
                      </div>

                      {/* 其他资质证明 */}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          其他资质证明
                          <span className="text-xs text-gray-500 ml-2">（可选）</span>
                        </label>
                        <label className="block cursor-pointer">
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            className="hidden"
                            multiple
                            onChange={(e) => {
                              const files = Array.from(e.target.files || []);
                              files.forEach(file => handleFileUpload(file, 'other'));
                            }}
                          />
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-400 hover:bg-blue-50 transition-all text-center">
                            <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                            <p className="text-xs text-gray-600">点击上传其他文件</p>
                            <p className="text-xs text-gray-400 mt-1">可选择多个文件</p>
                          </div>
                        </label>
                        {uploadedFiles.otherDocuments && uploadedFiles.otherDocuments.length > 0 && (
                          <div className="space-y-1 mt-2">
                            {uploadedFiles.otherDocuments.map(file => (
                              <div key={file.id} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded p-2">
                                <File className="w-4 h-4 text-gray-600 flex-shrink-0" />
                                <span className="text-xs text-gray-700 flex-1 truncate">{file.name}</span>
                                <button
                                  onClick={() => handleFileDelete('creditReport', file.id)}
                                  className="p-1 hover:bg-gray-200 rounded transition-colors"
                                >
                                  <Trash2 className="w-3 h-3 text-red-600" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* AI OCR 处理中提示 */}
                    {ocrProcessing && (
                      <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-3">
                          <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                          <div>
                            <p className="text-sm font-medium text-blue-900">🤖 AI正在识别文件内容...</p>
                            <p className="text-xs text-blue-600 mt-0.5">
                              识别完成后将自动填充表单数据��请稍候
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 资质文件上传提示 */}
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-amber-900 mb-2">资质文件上传建议</h4>
                        <ul className="text-sm text-amber-800 space-y-1">
                          <li>• 请确保营业执照信息清晰完整</li>
                          <li>• 补充税务登记证明材料（如适用）</li>
                          <li>• 提供最新的企业征信报告</li>
                          <li>• 如有其他资质证明，可一并上传</li>
                        </ul>
                        <p className="text-xs text-amber-700 mt-3 italic">
                          💡 提示：完善的资质材料将大大提高审核通过率
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 提交说明 */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      提交后流程
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-semibold text-orange-600">1</span>
                        </div>
                        <span>推荐人审核</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-semibold text-blue-600">2</span>
                        </div>
                        <span>上级审核</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-semibold text-indigo-600">3</span>
                        </div>
                        <span>公司审核</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 弹窗底部操作栏 */}
              <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t">
                <div className="flex items-center gap-4">
                  <div className="text-sm text-gray-600">
                    请仔细核对资料，确保信息准确无误
                  </div>
                  {resubmitSupplier && resubmitSupplier.version && resubmitSupplier.version > 1 && (
                    <button
                      onClick={() => setShowVersionCompare(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors text-sm font-medium"
                    >
                      <GitCompare className="w-4 h-4" />
                      查看版本对比
                      <span className="px-2 py-0.5 bg-purple-200 rounded text-xs">
                        V1-V{resubmitSupplier.version}
                      </span>
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setShowResubmitModal(false);
                      setResubmitSupplier(null);
                      setUploadedFiles({});
                    }}
                    className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
                  >
                    取消
                  </button>
                  <button
                    onClick={() => {
                      // 验证必填项
                      if (!resubmitData.companyName || !resubmitData.contactPerson || 
                          !resubmitData.phone || !resubmitData.email || 
                          !resubmitData.address || !resubmitData.category) {
                        toast.error('❌ 请填写所有必填项！');
                        return;
                      }

                      // 验证文件上传（必须上传营业执照）
                      if (!uploadedFiles.businessLicense) {
                        toast.error('❌ 请上传营业执照！');
                        return;
                      }

                      const newVersion = (resubmitSupplier!.version || 1) + 1;

                      // 构建提交数据
                      const submissionData = {
                        ...resubmitData,
                        version: newVersion,
                        status: 'pending',
                        auditStage: 'referrer',
                        files: {
                          businessLicense: uploadedFiles.businessLicense,
                          taxCertificate: uploadedFiles.taxCertificate,
                          creditReport: uploadedFiles.creditReport,
                          otherDocuments: uploadedFiles.otherDocuments
                        },
                        submittedAt: new Date().toISOString()
                      };

                      // 这里应该调用API提交数据
                      console.log('📤 提交数据:', submissionData);

                      // 显示成功提示
                      toast.success(
                        `✅ 审核申请已重新提交！\n供应商：${resubmitData.companyName}\n申请版本：V${newVersion}\n上传文件：${Object.keys(uploadedFiles).filter(k => uploadedFiles[k as keyof typeof uploadedFiles]).length}个`,
                        { duration: 5000 }
                      );

                      // 记录操作日志
                      logOperation(
                        resubmitSupplier!.id,
                        resubmitSupplier!.companyName,
                        '重新提交审核',
                        `V${resubmitSupplier!.version}`,
                        `V${newVersion}`
                      );

                      // 关闭弹窗并清空状态
                      setShowResubmitModal(false);
                      setResubmitSupplier(null);
                      setUploadedFiles({});

                      // 实际应用中，后端应该：
                      // 1. 更新供应商状态为 pending
                      // 2. version + 1
                      // 3. 重置 auditStage 为 'referrer'
                      // 4. 清空 rejectionReason
                      // 5. 重置审核历史为初始状态
                      // 6. 保存版本历史记录
                      // 7. 发送通知给推荐��
                    }}
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:shadow-lg transition-all font-medium flex items-center gap-2"
                  >
                    <CheckCheck className="w-4 h-4" />
                    确认提交
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* 操作日志查看模态框 */}
        {showLogModal && selectedLogAccount && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden"
            >
              <div className="flex flex-col h-full max-h-[90vh]">
                {/* 模态框头部 */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 flex items-center justify-between flex-shrink-0">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-white" />
                    <div>
                      <h3 className="font-semibold text-white">操作日��</h3>
                      <p className="text-xs text-indigo-100 mt-0.5">
                        {selectedLogAccount.accountName} ({selectedLogAccount.wechatId})
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setShowLogModal(false);
                      setSelectedLogAccount(null);
                    }}
                    className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* 日志内容区域 */}
                <div className="flex-1 overflow-y-auto p-6">
                  <div className="space-y-3">
                    {generateAccountLogs(selectedLogAccount.supplierId, selectedLogAccount.accountId).map((log: any) => (
                      <div
                        key={log.id}
                        className={`rounded-lg border-2 p-4 ${
                          log.type === 'ai'
                            ? log.verified
                              ? 'bg-green-50 border-green-200'
                              : 'bg-orange-50 border-orange-200'
                            : 'bg-blue-50 border-blue-200'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {/* 图标 */}
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            log.type === 'ai'
                              ? log.verified
                                ? 'bg-green-100'
                                : 'bg-orange-100'
                              : 'bg-blue-100'
                          }`}>
                            {log.type === 'ai' ? (
                              <Bot className={`w-5 h-5 ${
                                log.verified ? 'text-green-600' : 'text-orange-600'
                              }`} />
                            ) : (
                              <UserPlus className="w-5 h-5 text-blue-600" />
                            )}
                          </div>

                          {/* 日志内容 */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                                log.type === 'ai'
                                  ? 'bg-purple-100 text-purple-700'
                                  : 'bg-gray-100 text-gray-700'
                              }`}>
                                {log.type === 'ai' ? '🤖 AI机器人' : '👤 人工操作'}
                              </span>
                              <span className="text-xs text-gray-500">
                                {new Date(log.timestamp).toLocaleString('zh-CN', {
                                  month: '2-digit',
                                  day: '2-digit',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                            </div>
                            <div className="font-medium text-gray-900 mb-1">
                              {log.action}
                            </div>
                            <div className="text-sm text-gray-600">
                              {log.detail}
                            </div>
                            {log.type === 'ai' && (
                              <div className="mt-2 flex items-center gap-1">
                                {log.verified ? (
                                  <>
                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                    <span className="text-xs text-green-700 font-medium">验证成功</span>
                                  </>
                                ) : (
                                  <>
                                    <AlertCircle className="w-4 h-4 text-orange-600" />
                                    <span className="text-xs text-orange-700 font-medium">验证失败</span>
                                  </>
                                )}
                              </div>
                            )}
                            {log.type === 'human' && (
                              <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                                <span>操作人：{log.operator}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 空状态 */}
                  {generateAccountLogs(selectedLogAccount.supplierId, selectedLogAccount.accountId).length === 0 && (
                    <div className="text-center py-12">
                      <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">暂无操作日志</p>
                    </div>
                  )}
                </div>

                {/* 模态框底部 */}
                <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t flex-shrink-0">
                  <div className="text-sm text-gray-600">
                    供应商：{selectedLogAccount.supplierName}
                  </div>
                  <button
                    onClick={() => {
                      setShowLogModal(false);
                      setSelectedLogAccount(null);
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium text-sm"
                  >
                    关闭
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* 版本对比模态框 */}
        {showVersionCompare && resubmitSupplier && resubmitSupplier.versionHistory && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden"
            >
              {/* 头部 */}
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <GitCompare className="w-6 h-6 text-white" />
                  <div>
                    <h3 className="font-bold text-white">版本历史对比</h3>
                    <p className="text-xs text-purple-100 mt-0.5">
                      {resubmitSupplier.companyName} - 共{resubmitSupplier.versionHistory.length}个版本
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowVersionCompare(false)}
                  className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 内容区 */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                <div className="space-y-4">
                  {resubmitSupplier.versionHistory.map((version, index) => (
                    <div
                      key={version.version}
                      className={`border-2 rounded-xl p-5 ${
                        version.status === 'approved' 
                          ? 'bg-green-50 border-green-300' 
                          : version.status === 'rejected'
                          ? 'bg-red-50 border-red-300'
                          : 'bg-yellow-50 border-yellow-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                            version.status === 'approved' 
                              ? 'bg-green-500' 
                              : version.status === 'rejected'
                              ? 'bg-red-500'
                              : 'bg-yellow-500'
                          }`}>
                            V{version.version}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              版本 {version.version}
                              {index === 0 && (
                                <span className="ml-2 px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full">
                                  最新
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-gray-600">
                              提交时间：{new Date(version.submittedDate).toLocaleString('zh-CN')}
                            </p>
                          </div>
                        </div>
                        <div className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                          version.status === 'approved'
                            ? 'bg-green-100 text-green-700'
                            : version.status === 'rejected'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {version.status === 'approved' ? '✓ 已通过' : version.status === 'rejected' ? '✗ 已拒绝' : '⏱ 审核中'}
                        </div>
                      </div>

                      {/* 版本数据 */}
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">公司名称</p>
                          <p className="font-medium text-gray-900">{version.data.companyName}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">联系人</p>
                          <p className="font-medium text-gray-900">{version.data.contactPerson}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">联系电话</p>
                          <p className="font-medium text-gray-900">{version.data.phone}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">电子邮箱</p>
                          <p className="font-medium text-gray-900">{version.data.email}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">所在地区</p>
                          <p className="font-medium text-gray-900">{version.data.address}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">经营类目</p>
                          <p className="font-medium text-gray-900">{version.data.category}</p>
                        </div>
                      </div>

                      {/* 拒绝原因 */}
                      {version.status === 'rejected' && version.rejectionReason && (
                        <div className="bg-white border-l-4 border-red-500 rounded-lg p-3">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-red-900 mb-1">拒绝原因</p>
                              <p className="text-sm text-red-700">{version.rejectionReason}</p>
                              {version.rejectedBy && (
                                <p className="text-xs text-red-600 mt-2">
                                  拒绝人：{version.rejectedBy} · {version.rejectedAt && new Date(version.rejectedAt).toLocaleString('zh-CN')}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 版本间差异标记 */}
                      {index < resubmitSupplier.versionHistory!.length - 1 && (
                        <div className="mt-4 pt-4 border-t border-gray-300">
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <ChevronRight className="w-4 h-4" />
                            <span>
                              与 V{resubmitSupplier.versionHistory![index + 1].version} 相比的变化：
                              {(() => {
                                const prev = resubmitSupplier.versionHistory![index + 1].data;
                                const curr = version.data;
                                const changes = [];
                                if (prev.companyName !== curr.companyName) changes.push('公司名称');
                                if (prev.contactPerson !== curr.contactPerson) changes.push('联系人');
                                if (prev.phone !== curr.phone) changes.push('电话');
                                if (prev.email !== curr.email) changes.push('邮箱');
                                if (prev.address !== curr.address) changes.push('地址');
                                if (prev.category !== curr.category) changes.push('类目');
                                return changes.length > 0 
                                  ? <span className="font-medium text-purple-600 ml-1">{changes.join('、')}</span>
                                  : <span className="text-gray-500 ml-1">无变化</span>;
                              })()}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* 底部 */}
              <div className="bg-gray-50 px-6 py-4 flex items-center justify-end border-t">
                <button
                  onClick={() => setShowVersionCompare(false)}
                  className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium"
                >
                  关闭
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* 供应商商品详情页面 */}
        {showProductDetail && selectedSupplierForProducts && (
          <SupplierProductsDetail
            supplier={selectedSupplierForProducts}
            onClose={() => {
              setShowProductDetail(false);
              setSelectedSupplierForProducts(null);
            }}
            initialTab={productDetailInitialTab}
          />
        )}
      </div>
    </div>
  );
}
