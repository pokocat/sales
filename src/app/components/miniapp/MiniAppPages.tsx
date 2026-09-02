import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, CheckCircle, XCircle, Search, Filter, MoreHorizontal, MoreVertical, 
  Eye, Clock, AlertCircle, Building, Package, User, Plus, Upload, 
  ChevronRight, ChevronDown, Star, TrendingUp, DollarSign, List, BarChart3,
  Sparkles, Zap, ShieldCheck, Tag, Box, Layers, ShoppingBag, Bot, Grid, ArrowUpDown, MessagesSquare, MessageSquare, UserPlus,
  Phone, Mail, MapPin, Calendar, Truck, FileText, Database, Lock, Loader, QrCode, Scan, LayoutGrid, LayoutList, Award, Briefcase, Globe,
  Crown, Target, Share2, Heart, ShoppingCart, Settings
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { toast } from 'sonner';
import { MiniSupplyChainPage } from './MiniSupplyChainPage';
import { ProductCard } from './ProductCard';
import { CompactListPager } from './CompactListPager';

// --- Interfaces ---
interface AuditProduct {
  id: string;
  name: string;
  supplier: string;
  supplierId: string;
  category: string;
  price: number;
  cost: number;
  image: string;
  description: string;
  submitDate: string;
  status: 'pending' | 'approved' | 'rejected';
  aiScore: number;
  marketPotential: number;
  complianceScore: number;
  qualityScore: number;
  aiRecommendation: 'approve' | 'review' | 'reject';
  aiReason: string;
  stock: number;
  presaleStock: number;
  supplierAvatar?: string;
  supplierWechat?: string;
  productType?: string;
  tags?: string[];
  supplyMethod?: string;
  source?: 'platform' | 'supplier' | 'self';
  flowStatus?: string;
  mainImage?: string;
  mainImages?: string[];
  sceneImage?: string;
  sceneImages?: string[];
  detailImage?: string;
  detailImages?: string[];
  videos?: string[];
  productVideo?: string;
  videoUrl?: string;
}

interface SupplyProduct {
  id: string;
  name: string;
  supplier: string;
  category: string;
  productType?: string;
  price: number;
  cost: number;
  profit: number;
  profitMargin: number;
  stock: number;
  currentStock: number;
  presaleStock: number;
  sales: number;
  monthSales: number;
  rating: number;
  reviews: number;
  image: string;
  status: 'active';
  aiScore: number;
  shareUsers: number;
  tags: string[];
  userStatus?: 'none' | 'in_cart' | 'listing';
  source?: 'platform' | 'supplier' | 'self';
  flowStatus?: string;
  selectionStatus?: 'candidate' | 'selected';
  authorizationStatus?: 'authorized' | 'pending' | 'restricted';
}

interface Supplier {
  id: string;
  name: string;
  type: string;
  contact: string;
  productCount: number;
  totalRevenue: number;
  rating: number;
  status: 'approved';
  complianceScore: number;
  supplyStability: number;
}

// --- Shared Header Component ---
const AcidHeader = ({ 
  title, 
  tag, 
  onBack, 
  showSearch = true,
  placeholder = "AI 帮你选品...",
  onFilterClick,
  isFilterActive = false,
  onAuditClick,
  isBatchMode = false,
  onBatchModeChange,
  batchModeText = "批量操作"
}: { 
  title: string; 
  tag?: string; 
  onBack: () => void;
  showSearch?: boolean;
  placeholder?: string;
  onFilterClick?: () => void;
  isFilterActive?: boolean;
  onAuditClick?: () => void;
  isBatchMode?: boolean;
  onBatchModeChange?: () => void;
  batchModeText?: string;
}) => (
  <div className="bg-[#CCFF00] px-4 pt-4 pb-8 rounded-b-[30px] shadow-sm relative overflow-hidden shrink-0 z-20">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
      
      <div className="relative z-10">
          {showSearch && (
            <div className="bg-white/90 backdrop-blur-md rounded-full h-11 flex items-center px-4 shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-white/60 ring-1 ring-black/5 mb-0">
                <Sparkles className="w-4 h-4 text-black mr-2 shrink-0 animate-pulse" />
                <input 
                    type="text" 
                    placeholder={placeholder}
                    className="flex-1 text-xs bg-transparent border-none outline-none placeholder:text-gray-400 font-bold text-black" 
                />
                <div className="w-px h-4 bg-gray-200 mx-2"></div>
                <div className="flex items-center relative mr-1">
                    <ArrowUpDown className="w-3 h-3 text-black absolute left-0 pointer-events-none opacity-60" />
                    <select className="appearance-none bg-transparent text-[10px] font-bold text-gray-700 pl-4 py-1 focus:outline-none cursor-pointer hover:text-black transition-colors">
                        <option value="ai" className="text-black">AI推荐</option>
                        <option value="profit" className="text-black">利润优先</option>
                        <option value="sales" className="text-black">销量优先</option>
                        <option value="price" className="text-black">价格最低</option>
                    </select>
                </div>
                
                {/* Batch Selection Button */}
                <div className="w-px h-4 bg-gray-200 mr-2"></div>
                <button 
                    onClick={onBatchModeChange}
                    className={`h-7 px-3 rounded-lg text-[10px] font-black tracking-wide transition-all mr-2 flex items-center justify-center whitespace-nowrap ${isBatchMode ? 'bg-black text-[#CCFF00] shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}`}
                >
                    {isBatchMode ? '完成' : '批量选品'}
                </button>

                <div className="w-px h-4 bg-gray-200 mr-2"></div>
                <button onClick={onFilterClick} className={`p-1.5 rounded-full transition-all duration-300 ease-out active:scale-95 ${isFilterActive ? 'bg-black text-[#CCFF00] shadow-lg rotate-90 scale-105' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}`}>
                    <Filter className="w-3.5 h-3.5" />
                </button>
            </div>
          )}
      </div>
  </div>
);



// --- Shared Filter Panel Component ---
const FilterPanel = ({ isOpen }: { isOpen: boolean }) => {
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>(['all']);
  const [selectedSupplyMethods, setSelectedSupplyMethods] = useState<string[]>(['all']);
  const [selectedSources, setSelectedSources] = useState<string[]>(['all']);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['all']);
  const [selectedTags, setSelectedTags] = useState<string[]>(['全部']);

  const sources = [{ id: 'all', name: '全部来源' }, { id: 'platform', name: '供应链平台' }, { id: 'supplier', name: '供应商供货' }, { id: 'self', name: '自营上架' }];
  const productTypes = [{ id: 'all', name: '全部' }, { id: 'cross-border', name: '🌏 跨境电商' }, { id: 'cps', name: '💰 CPS分销' }, { id: 'knowledge', name: '📚 知识付费' }, { id: 'virtual', name: '🎫 虚拟权益' }, { id: 'medicine', name: '💊 药品保健' }, { id: 'normal', name: '📦 普通商品' }, { id: 'local-life', name: '🏪 本地生活' }, { id: 'business-service', name: '🏢 企业服务' }];
  const categories = [{ id: 'all', name: '全部' }, { id: 'beauty', name: '美妆个护' }, { id: 'health', name: '保健品' }, { id: 'course', name: '在线课程' }, { id: 'medicine', name: '药品' }, { id: 'local', name: '本地生活' }, { id: 'daily', name: '日用品' }, { id: 'clothes', name: '服饰' }, { id: 'home', name: '家居' }, { id: 'electronic', name: '电子产品' }, { id: 'bag', name: '箱包' }, { id: 'business', name: '企业服务' }];
  const supplyMethods = ["全部", "一件代发", "云仓批发", "实体批发", "独家授权", "OEM", "在线服务", "自营平台CPS", "微信小店CPS", "抖店CPS", "淘宝CPS", "京东CPS", "拼多多CPS", "快手CPS", "小红书CPS"];
  const allTags = ["全部", "门槛", "利润品", "引流品", "复购品", "每日团购", "每日秒杀", "赠品"];

  const toggleSelection = (current: string[], item: string, defaultVal: string = 'all') => {
    if (item === defaultVal || item === '全部' || item === 'all') return [item];
    let newSelection = current.filter(i => i !== 'all' && i !== '全部');
    if (newSelection.includes(item)) newSelection = newSelection.filter(i => i !== item);
    else newSelection.push(item);
    return newSelection.length === 0 ? [defaultVal] : newSelection;
  };

  return (
      <AnimatePresence>
          {isOpen && (
              <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-4 bg-white/80 backdrop-blur-md border-b border-gray-100 overflow-hidden relative z-20 mx-4 rounded-2xl mb-3 shadow-sm"
              >
                  <div className="py-3 space-y-4">
                       {/* 货源来源 */}
                       <div>
                          <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                             <Layers className="w-3 h-3" />
                             货源来源
                          </div>
                          <div className="flex flex-wrap gap-2">
                              {sources.map(s => (
                                  <button 
                                     key={s.id} 
                                     onClick={() => setSelectedSources(toggleSelection(selectedSources, s.id, 'all'))} 
                                     className={`text-[10px] px-3 py-1.5 rounded-lg font-bold border transition-all ${
                                        selectedSources.includes(s.id) 
                                        ? 'bg-black text-white border-black' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                                     }`}
                                  >
                                      {s.name}
                                  </button>
                              ))}
                          </div>
                       </div>
                       
                       {/* 产品类型 */}
                       <div>
                          <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                             <Package className="w-3 h-3" />
                             产品类型
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                              {productTypes.map(type => (
                                  <button 
                                     key={type.id} 
                                     onClick={() => setSelectedProductTypes(toggleSelection(selectedProductTypes, type.id, 'all'))} 
                                     className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                                        selectedProductTypes.includes(type.id) 
                                        ? 'bg-black text-white border-black' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                                     }`}
                                  >
                                      {type.name}
                                  </button>
                              ))}
                          </div>
                       </div>
                       
                       {/* 进货形式 */}
                       <div>
                          <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                             <Grid className="w-3 h-3" />
                             进货形式
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                              {supplyMethods.map(method => (
                                  <button 
                                     key={method} 
                                     onClick={() => setSelectedSupplyMethods(toggleSelection(selectedSupplyMethods, method, 'all'))} 
                                     className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                                        selectedSupplyMethods.includes(method) 
                                        ? 'bg-black text-white border-black' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                                     }`}
                                  >
                                      {method}
                                  </button>
                              ))}
                          </div>
                       </div>
                       
                       {/* 标签筛选 */}
                       <div>
                          <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                             <Tag className="w-3 h-3" />
                             标签筛选
                          </div>
                          <div className="flex flex-wrap gap-2">
                              {allTags.map(tag => (
                                  <button 
                                     key={tag} 
                                     onClick={() => setSelectedTags(toggleSelection(selectedTags, tag, '全部'))} 
                                     className={`text-[10px] px-3 py-1.5 rounded-lg font-bold border transition-all ${
                                        selectedTags.includes(tag) 
                                        ? 'bg-black text-white border-black' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                                     }`}
                                  >
                                      {tag}
                                  </button>
                              ))}
                          </div>
                       </div>
                       
                       {/* 分类标签 */}
                       <div>
                          <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                             <ShoppingBag className="w-3 h-3" />
                             分类标签
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                              {categories.map(c => (
                                  <div key={c.id} className="relative group">
                                      <button 
                                         onClick={() => setSelectedCategories(toggleSelection(selectedCategories, c.id, 'all'))} 
                                         className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                                            selectedCategories.includes(c.id) 
                                            ? 'bg-black text-white border-black' 
                                            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                                         }`}
                                      >
                                          {c.name}
                                      </button>
                                      {c.id !== 'all' && <button className="absolute -top-1 -right-1 hidden group-hover:flex w-3.5 h-3.5 bg-white text-black border border-gray-200 rounded-full items-center justify-center shadow-sm z-10 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all"><XCircle className="w-2.5 h-2.5" /></button>}
                                  </div>
                              ))}
                              <button className="flex items-center justify-center px-2 py-1.5 rounded-md border border-dashed border-gray-300 text-gray-400 hover:border-black hover:text-black transition-all bg-gray-50/50">
                                  <Plus className="w-3.5 h-3.5" />
                              </button>
                          </div>
                       </div>
                  </div>
              </motion.div>
          )}
      </AnimatePresence>
  );
};

// --- Product Audit (商品审核) ---
export function MiniProductAudit({ 
    onBack, 
    hideHeader = false, 
    onNavigate,
    isBatchMode = false, 
    selectedIds = [], 
    onToggleSelect,
    externalStatus = 'all',
    blacklistedProductIds = []
}: { 
    onBack: () => void, 
    hideHeader?: boolean, 
    onNavigate?: (page: string, data?: any) => void,
    isBatchMode?: boolean, 
    selectedIds?: string[], 
    onToggleSelect?: (id: string) => void,
    externalStatus?: string,
    blacklistedProductIds?: string[]
}) {
  const [activeTag, setActiveTag] = useState('待审核');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const tags = ['待审核', '已驳回', '已通过', '即将超时', '需复核']; // Edited

  // 产品类型定义
  const productTypes = [
    { id: 'all', name: '全部' },
    { id: 'cross-border', name: '🌏 跨境电商' },
    { id: 'cps', name: '💰 CPS分销' },
    { id: 'knowledge', name: '📚 知识付费' },
    { id: 'virtual', name: '🎫 虚拟权益' },
    { id: 'medicine', name: '💊 药品保健' },
    { id: 'normal', name: '📦 普通商品' },
    { id: 'local-life', name: '🏪 本地生活' },
    { id: 'business-service', name: '🏢 企业服务' },
  ];

  const products: AuditProduct[] = [
    // ... products data ...
    {
      id: 'P001',
      name: '智能温控保温杯',
      supplier: '优质日品供应商',
      supplierId: 'SUP001',
      category: '日用品',
      price: 199,
      cost: 89,
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000',
      mainImages: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000'],
      description: '智能显示温度，长效保温24小时',
      submitDate: '2024-12-01',
      status: 'pending',
      aiScore: 92,
      marketPotential: 88,
      complianceScore: 95,
      qualityScore: 90,
      aiRecommendation: 'approve',
      aiReason: '市场需求大，价格合理，供应商信誉良好',
      stock: 1200,
      presaleStock: 300,
      supplierAvatar: 'https://images.unsplash.com/photo-1758600432264-b8d2a0fd7d83?w=100&h=100&fit=crop',
      supplierWechat: '王大山',
      productType: 'normal',
      tags: ['利润品', '引流品'],
      supplyMethod: '一件代发',
      source: 'supplier',
      flowStatus: '待准入审核'
    },
    {
      id: 'P002',
      name: '无线蓝牙耳机Pro',
      supplier: '电子产品批发中心',
      supplierId: 'SUP002',
      category: '电子产品',
      price: 299,
      cost: 145,
      image: 'https://picsum.photos/seed/5d3fee927c44645f/800/800',
      description: '主动降噪，超长续航48小时',
      submitDate: '2024-12-02',
      status: 'pending',
      aiScore: 85,
      marketPotential: 90,
      complianceScore: 82,
      qualityScore: 88,
      aiRecommendation: 'review',
      aiReason: '潜力大需核实合规认证',
      stock: 500,
      presaleStock: 100,
      supplierAvatar: 'https://images.unsplash.com/photo-1738566061505-556830f8b8f5?w=100&h=100&fit=crop',
      supplierWechat: '李科技',
      productType: 'cross-border',
      tags: ['门槛', '赠品'],
      supplyMethod: '云仓批发',
      source: 'platform',
      flowStatus: '需合规复核'
    },
    {
      id: 'P003',
      name: '户外运动干裤',
      supplier: '运动先锋服饰',
      supplierId: 'SUP003',
      category: '服饰',
      price: 168,
      cost: 68,
      image: 'https://picsum.photos/seed/645f01998b5da15e/800/800',
      description: '速干透气面料，四季可穿',
      submitDate: '2024-12-01',
      status: 'pending',
      aiScore: 88,
      marketPotential: 85,
      complianceScore: 90,
      qualityScore: 86,
      aiRecommendation: 'approve',
      aiReason: '时尚运动品类热销，利润率合理',
      stock: 2000,
      presaleStock: 0,
      supplierAvatar: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=100&h=100&fit=crop',
      supplierWechat: '陈运动',
      productType: 'local-life',
      tags: ['复购高'],
      supplyMethod: '实体批发',
      source: 'self',
      flowStatus: '自营资料复核'
    },
    {
      id: 'P004',
      name: 'AI会员通行证 年卡',
      supplier: '数字权益平台',
      supplierId: 'SUP004',
      category: '数字权益',
      price: 299,
      cost: 48,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000',
      description: 'AI工具权益、会员服务与自动续费管理',
      submitDate: '2024-12-03',
      status: 'pending',
      aiScore: 94,
      marketPotential: 93,
      complianceScore: 91,
      qualityScore: 90,
      aiRecommendation: 'approve',
      aiReason: '虚拟权益复购强，需确认交付链路与售后规则',
      stock: 0,
      presaleStock: 9999,
      supplierAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
      supplierWechat: '权益运营',
      productType: 'virtual',
      tags: ['引流品', '复购品'],
      supplyMethod: '在线服务',
      source: 'platform',
      flowStatus: '权益交付复核'
    },
    {
      id: 'P005',
      name: '跨境选品训练营 7天实战',
      supplier: '课程训练营',
      supplierId: 'SUP005',
      category: '在线课程',
      price: 999,
      cost: 199,
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1000',
      description: '选品方法、案例拆解与渠道实操训练',
      submitDate: '2024-12-03',
      status: 'pending',
      aiScore: 91,
      marketPotential: 89,
      complianceScore: 88,
      qualityScore: 92,
      aiRecommendation: 'review',
      aiReason: '课程内容完整，但需补充讲师资质与服务承诺',
      stock: 0,
      presaleStock: 2000,
      supplierAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      supplierWechat: '课程主理人',
      productType: 'knowledge',
      tags: ['门槛', '利润品'],
      supplyMethod: '在线服务',
      source: 'platform',
      flowStatus: '内容资质待补'
    },
    {
      id: 'P006',
      name: '私域代运营服务 90天托管',
      supplier: '增长服务商',
      supplierId: 'SUP006',
      category: '企业服务',
      price: 16800,
      cost: 6800,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000',
      description: '社群运营、内容日历、用户转化与数据复盘',
      submitDate: '2024-12-04',
      status: 'pending',
      aiScore: 89,
      marketPotential: 86,
      complianceScore: 93,
      qualityScore: 88,
      aiRecommendation: 'review',
      aiReason: '高客单服务适合企业客户，建议补充交付清单',
      stock: 0,
      presaleStock: 80,
      supplierAvatar: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=100&h=100&fit=crop',
      supplierWechat: '增长顾问',
      productType: 'business-service',
      tags: ['利润品', '复购品'],
      supplyMethod: '在线服务',
      source: 'supplier',
      flowStatus: '服务合同复核'
    },
    {
      id: 'P007',
      name: '上门安装服务 空调 / 净水器',
      supplier: '到家服务联盟',
      supplierId: 'SUP007',
      category: '本地生活',
      price: 499,
      cost: 180,
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1000',
      description: '同城预约、师傅派单、上门安装与售后保障',
      submitDate: '2024-12-04',
      status: 'pending',
      aiScore: 87,
      marketPotential: 84,
      complianceScore: 92,
      qualityScore: 86,
      aiRecommendation: 'approve',
      aiReason: '本地服务履约清晰，可作为高频到家服务案例',
      stock: 0,
      presaleStock: 500,
      supplierAvatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=100&h=100&fit=crop',
      supplierWechat: '到家调度',
      productType: 'local-life',
      tags: ['复购品', '门槛'],
      supplyMethod: '在线服务',
      source: 'supplier',
      flowStatus: '服务城市待确认'
    },
    {
      id: 'P008',
      name: '益生菌冻干粉 30条装',
      supplier: '营养健康供应链',
      supplierId: 'SUP008',
      category: '药品保健',
      price: 399,
      cost: 128,
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1000',
      description: '膳食营养补充，适合健康管理与复购场景',
      submitDate: '2024-12-05',
      status: 'pending',
      aiScore: 90,
      marketPotential: 92,
      complianceScore: 86,
      qualityScore: 89,
      aiRecommendation: 'review',
      aiReason: '健康品需求强，但需重点核对资质、批号与宣传合规',
      stock: 800,
      presaleStock: 600,
      supplierAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop',
      supplierWechat: '营养顾问',
      productType: 'medicine',
      tags: ['复购品', '利润品'],
      supplyMethod: '一件代发',
      source: 'supplier',
      flowStatus: '资质合规复核'
    }
  ];

  const getAuditProductStatus = (product: AuditProduct) => {
    if (blacklistedProductIds.includes(product.id)) return 'blacklist';
    if (product.id === 'P001') return 'pending';
    if (product.id === 'P002') return 'rejected';
    if (product.id === 'P003') return 'passed';
    if (product.aiRecommendation === 'approve' && product.aiScore >= 90) return 'passed';
    if (product.aiRecommendation === 'review' || product.complianceScore < 90) return 'rejected';
    return 'pending';
  };

  const visibleProducts = externalStatus === 'all'
    ? products
    : products.filter(product => getAuditProductStatus(product) === externalStatus);
  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / itemsPerPage));
  const paginatedProducts = visibleProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const auditStatusLabel: Record<string, string> = {
    all: '全部商品',
    pending: '待审核',
    passed: '已通过',
    rejected: '已驳回',
    blacklist: '黑名单',
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [externalStatus, itemsPerPage]);

  const renderAuditPager = () => (
    <CompactListPager
      label={auditStatusLabel[externalStatus] ?? '全部商品'}
      count={visibleProducts.length}
      currentPage={currentPage}
      totalPages={totalPages}
      itemsPerPage={itemsPerPage}
      onItemsPerPageChange={(value) => {
        setItemsPerPage(value);
        setCurrentPage(1);
      }}
      onPageChange={setCurrentPage}
    />
  );

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {!hideHeader && (
        <AcidHeader 
            title="商品审核" 
            tag="待办3" 
            onBack={onBack} 
            placeholder="搜索待审核商品..." 
            onFilterClick={() => setShowFilters(!showFilters)}
            isFilterActive={showFilters}
        />
      )}
      
      <FilterPanel isOpen={showFilters} />

      <div className="flex-1 overflow-y-auto px-4 pb-20 space-y-3 no-scrollbar">
        {hideHeader && renderAuditPager()}
        {paginatedProducts.map((p, index) => {
            const isSelected = selectedIds.includes(p.id);
            const displayIndex = (currentPage - 1) * itemsPerPage + index;
            // 判断是否显示供应商信息（假设平台邀约的供应商ID以"SUP0"开头）
            const showSupplierInfo = p.supplierId?.startsWith('SUP0');
            
            return (
              <ProductCard
                key={p.id}
                product={p}
                index={displayIndex}
                mode="audit"
                role="platform"
                productTypes={productTypes}
                isBatchMode={isBatchMode}
                isSelected={isSelected}
                showSupplierInfo={showSupplierInfo}
                onToggleSelect={() => onToggleSelect?.(p.id)}
                onCardClick={() => {
                  if (!isBatchMode) {
                    onNavigate?.('product-audit-detail', { 
                      productId: p.id,
                      productData: p 
                    });
                  }
                }}
                onNavigate={onNavigate}
              />
            );
        })}
      </div>
    </div>
  );
}

// --- Supply Center (供品中心) ---
export function MiniSupplyCenter({ 
    onBack, 
    hideHeader = false, 
    onNavigate,
    onAddToSelection,
    moduleTabs,
    movedToSelectionIds,
    incomingProducts = [],
    isBatchMode = false, 
    selectedIds = [], 
    onToggleSelect
}: { 
    onBack: () => void, 
    hideHeader?: boolean, 
    onNavigate?: (page: string, data?: any) => void,
    onAddToSelection?: (productIds: string[], products?: SupplyProduct[]) => void,
    moduleTabs?: React.ReactNode,
    movedToSelectionIds?: string[],
    incomingProducts?: any[],
    isBatchMode?: boolean, 
    selectedIds?: string[], 
    onToggleSelect?: (id: string) => void
}) {
    const [showFilters, setShowFilters] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<'ai' | 'profit' | 'sales' | 'price'>('ai');
    const [localBatchMode, setLocalBatchMode] = useState(false);
    const [localSelectedIds, setLocalSelectedIds] = useState<string[]>([]);
    const [activeStatus, setActiveStatus] = useState<'all' | 'candidate' | 'selected'>('all');
    const [selectedSource, setSelectedSource] = useState<'all' | 'platform' | 'supplier' | 'self'>('all');
    const [selectedProductType, setSelectedProductType] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const [localMovedToSelectionIds, setLocalMovedToSelectionIds] = useState<string[]>([]);
    const sortLabels: Record<typeof sortBy, string> = {
      ai: 'AI推荐',
      profit: '利润优先',
      sales: '销量优先',
      price: '价格最低',
    };
    const cycleSort = () => {
      const options: Array<typeof sortBy> = ['ai', 'profit', 'sales', 'price'];
      const currentIndex = options.indexOf(sortBy);
      setSortBy(options[(currentIndex + 1) % options.length]);
    };
    
    // 产品类型定义
    const productTypes = [
    { id: 'all', name: '全部' },
    { id: 'cross-border', name: '🌏 跨境电商' },
    { id: 'cps', name: '💰 CPS分销' },
    { id: 'knowledge', name: '📚 知识付费' },
    { id: 'virtual', name: '🎫 虚拟权益' },
    { id: 'medicine', name: '💊 药品保健' },
    { id: 'normal', name: '📦 普通商品' },
    { id: 'local-life', name: '🏪 本地生活' },
    { id: 'business-service', name: '🏢 企业服务' },
  ];
    
    const baseProducts: SupplyProduct[] = [
        {
          id: 'P001',
          name: '智能温控保温杯',
          supplier: '优质日用品供应商',
          category: '日用品',
          productType: 'normal',
          price: 199, // 建议零售价
          cost: 89,   // 进货价
          profit: 110,
          profitMargin: 55.3,
          stock: 6250,
          currentStock: 1250,
          presaleStock: 5000,
          sales: 3420,
          monthSales: 1234,
          rating: 4.8,
          reviews: 856,
          image: 'https://picsum.photos/seed/8713cdd45bdcea817/800/800',
          status: 'active',
          aiScore: 92,
          shareUsers: 856,
          tags: ['利润品', '引流品'],
          userStatus: 'listing',
          source: 'supplier',
          flowStatus: '可加入选品',
          selectionStatus: 'candidate',
          authorizationStatus: 'authorized'
        },
        {
            id: 'P002',
            name: '无线蓝牙耳机Pro',
            supplier: '电子产品批发中心',
            category: '电子产品',
            productType: 'cross-border',
            price: 299,
            cost: 145,
            profit: 154,
            profitMargin: 51.5,
            stock: 2000,
            currentStock: 800,
            presaleStock: 1200,
            sales: 5600,
            monthSales: 2100,
            rating: 4.9,
            reviews: 1200,
            image: 'https://picsum.photos/seed/5d3fee927c44645f/800/800',
            status: 'active',
            aiScore: 88,
            shareUsers: 1500,
            tags: ['门槛', '赠品'],
            userStatus: 'in_cart',
            source: 'platform',
            flowStatus: '待平台预选',
            selectionStatus: 'candidate',
            authorizationStatus: 'pending'
        },
        {
            id: 'P003',
            name: '户外运动速干裤',
            supplier: '运动先锋服饰',
            category: '服饰',
            productType: 'local-life',
            price: 168,
            cost: 68,
            profit: 100,
            profitMargin: 59.5,
            stock: 3500,
            currentStock: 1500,
            presaleStock: 2000,
            sales: 1200,
            monthSales: 450,
            rating: 4.7,
            reviews: 320,
            image: 'https://picsum.photos/seed/645f01998b5da15e/800/800',
            status: 'active',
            aiScore: 85,
            shareUsers: 320,
            tags: ['复购品', '季节性'],
            userStatus: 'none',
            source: 'self',
            flowStatus: '已加入选品中心',
            selectionStatus: 'selected',
            authorizationStatus: 'authorized'
        }
    ];
    const approvedProducts: SupplyProduct[] = incomingProducts.map((product) => {
      const price = Number(product.price) || 0;
      const cost = Number(product.cost) || 0;
      const profit = Math.max(0, price - cost);
      return {
        id: product.id,
        name: product.name || '待平台预选商品',
        supplier: product.supplier || '供应商供货',
        category: product.category || '未分类',
        productType: product.productType || 'normal',
        price,
        cost,
        profit,
        profitMargin: price ? Number(((profit / price) * 100).toFixed(1)) : 0,
        stock: Number(product.stock) || 0,
        currentStock: Number(product.stock) || 0,
        presaleStock: Number(product.presaleStock) || 0,
        sales: 0,
        monthSales: 0,
        rating: 0,
        reviews: 0,
        image: product.image || '',
        status: 'active',
        aiScore: Number(product.aiScore) || 0,
        shareUsers: 0,
        tags: product.tags || [],
        userStatus: 'none',
        source: product.source || 'supplier',
        flowStatus: '待平台预选',
        selectionStatus: 'candidate',
        authorizationStatus: 'pending',
      };
    });
    const products: SupplyProduct[] = [
      ...approvedProducts,
      ...baseProducts.filter((product) => !approvedProducts.some((approved) => approved.id === product.id)),
    ];

    const sourceFilters = [
      { id: 'all' as const, name: '全部来源' },
      { id: 'platform' as const, name: '供应链平台' },
      { id: 'supplier' as const, name: '供应商供货' },
      { id: 'self' as const, name: '自营上架' },
    ];

    const statusTabs = [
      { id: 'all' as const, name: '全部供品' },
      { id: 'candidate' as const, name: '待平台预选' },
      { id: 'selected' as const, name: '已加入选品' },
    ];

    const getSelectionStatus = (product: SupplyProduct) => (
      (movedToSelectionIds ?? localMovedToSelectionIds).includes(product.id) ? 'selected' : product.selectionStatus
    );

    const filteredProducts = products
      .filter((product) => selectedSource === 'all' || product.source === selectedSource)
      .filter((product) => selectedProductType === 'all' || product.productType === selectedProductType)
      .filter((product) => activeStatus === 'all' || getSelectionStatus(product) === activeStatus)
      .filter((product) => product.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === 'profit') return b.profitMargin - a.profitMargin;
        if (sortBy === 'sales') return b.sales - a.sales;
        if (sortBy === 'price') return a.cost - b.cost;
        return b.aiScore - a.aiScore;
      });
    const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
    const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    useEffect(() => {
      setCurrentPage(1);
    }, [activeStatus, selectedSource, selectedProductType, searchQuery, sortBy, itemsPerPage]);

    return (
        <div className="relative flex flex-col h-full bg-[#F5F7F9]">
            {!hideHeader && (
                <div className="bg-[#CCFF00] px-3 pt-3 pb-3 rounded-b-[24px] shadow-sm relative overflow-hidden shrink-0 z-20">
                    {/* Decor */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
                    
                    <div className="relative z-10 space-y-2">
                        {moduleTabs}
                        {/* Search Bar - Unified Style - Optimized */}
                        <div className="bg-black/10 p-1.5 rounded-[13px] flex items-center gap-1">
                            <div className="flex-1 min-w-[106px] bg-white rounded-[8px] h-7 flex items-center shadow-sm px-2.5 py-0">
                                <Sparkles className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
                                <input 
                                    type="text" 
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="搜索候选供品、供应商..." 
                                    className="flex-1 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black" 
                                />
                            </div>
                            <button onClick={cycleSort} className="h-7 px-2 rounded-[8px] transition-all flex items-center justify-center shadow-sm bg-white text-gray-700 hover:text-black relative text-[8px] font-black whitespace-nowrap">
                                <ArrowUpDown className="w-2.5 h-2.5 mr-0.5 text-black opacity-70" />
                                {sortLabels[sortBy]}
                            </button>
                            <button 
                              onClick={() => {
                                  setLocalBatchMode(!localBatchMode);
                                  if(localBatchMode) setLocalSelectedIds([]);
                              }}
                              className={`h-7 px-2 rounded-[8px] text-[8px] font-black tracking-wide transition-all flex items-center justify-center whitespace-nowrap shadow-sm ${localBatchMode ? 'bg-black text-[#CCFF00]' : 'bg-white text-gray-700 hover:bg-black hover:text-[#CCFF00]'}`}
                            >
                              {localBatchMode ? '完成' : '批量'}
                            </button>
                            <button onClick={() => setShowFilters(!showFilters)} className={`h-7 w-7 rounded-[8px] transition-all flex items-center justify-center shadow-sm active:scale-95 ${showFilters ? 'bg-white text-gray-700 rotate-90 scale-105' : 'bg-black text-[#CCFF00]'}`}>
                                <Filter className="w-2.5 h-2.5" />
                            </button>
                        </div>
                        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                            {sourceFilters.map((source) => {
                              const isSelected = selectedSource === source.id;
                              return (
                                <button
                                  key={source.id}
                                  onClick={() => setSelectedSource(source.id)}
                                  className={`h-7 shrink-0 px-3 rounded-[11px] text-[10px] font-semibold whitespace-nowrap border transition-all ${
                                    isSelected
                                      ? 'bg-black text-[#CCFF00] border-black shadow-sm'
                                      : 'bg-white/90 text-gray-800 border-white/60 shadow-sm hover:border-black/20'
                                  }`}
                                >
                                  {source.name}
                                </button>
                              );
                            })}
                        </div>
                    </div>
                </div>
            )}
            
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0, y: -8 }}
                  animate={{ height: 'auto', opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0, y: -8 }}
                  className="mx-4 mt-3 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
                >
                  <div className="p-3">
                    <div className="mb-2 text-[10px] font-black text-gray-800">商品类型</div>
                    <div className="flex flex-wrap gap-1.5">
                      {productTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => setSelectedProductType(type.id)}
                          className={`h-7 rounded-[9px] px-2.5 text-[9px] font-semibold transition-all ${
                            selectedProductType === type.id
                              ? 'bg-black text-[#CCFF00]'
                              : 'border border-gray-200 bg-white text-gray-700'
                          }`}
                        >
                          {type.name.replace(/^.+\s/, '')}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="flex-1 overflow-y-auto px-4 pb-20 space-y-3 no-scrollbar">
                <div className="-mx-4 bg-[#F5F7F9] px-4 pt-1 pb-0.5">
                    <div className="flex gap-1 overflow-x-auto no-scrollbar">
                      {statusTabs.map((tab) => {
                        const isActive = activeStatus === tab.id;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setActiveStatus(tab.id)}
                            className={`h-5 shrink-0 rounded-[8px] border px-2.5 text-[9px] font-semibold transition-all whitespace-nowrap ${
                              isActive
                                ? 'border-black bg-black text-[#CCFF00] shadow-[0_4px_10px_rgba(0,0,0,0.14)]'
                                : 'border-gray-200 bg-white text-gray-800 shadow-[0_2px_8px_rgba(0,0,0,0.05)]'
                            }`}
                          >
                            {tab.name}
                          </button>
                        );
                      })}
                    </div>
                    <CompactListPager
                      label="候选供品"
                      count={filteredProducts.length}
                      currentPage={currentPage}
                      totalPages={totalPages}
                      itemsPerPage={itemsPerPage}
                      pageSizeOptions={[5, 10]}
                      onItemsPerPageChange={(value) => {
                        setItemsPerPage(value);
                        setCurrentPage(1);
                      }}
                      onPageChange={setCurrentPage}
                    />
                </div>

                {paginatedProducts.map((p, index) => {
                    const isSelected = localSelectedIds.includes(p.id);
                    
                    // 映射数据结构以适配ProductCard
                    const mappedProduct = {
                        ...p,
                        flowStatus: getSelectionStatus(p) === 'selected' ? '已加入选品中心' : p.flowStatus,
                        marketPrice: p.price,
                        sales: p.sales || 0,
                        supplyMethod: '一件代发', // 默认供货方式
                        submitDate: '2024-01-15'
                    };
                    
                    return (
                      <ProductCard
                        key={p.id}
                        product={mappedProduct}
                        index={index}
                        mode="supply"
                        role="platform"
                        workflowStage="supply-preselection"
                        productTypes={productTypes}
                        isBatchMode={localBatchMode}
                        isSelected={isSelected}
                        onToggleSelect={() => {
                          if (localSelectedIds.includes(p.id)) {
                            setLocalSelectedIds(prev => prev.filter(i => i !== p.id));
                          } else {
                            setLocalSelectedIds(prev => [...prev, p.id]);
                          }
                        }}
                        onCardClick={() => {
                          if (!localBatchMode) {
                            onNavigate?.('product-detail', { productId: p.id });
                          }
                        }}
                        onNavigate={onNavigate}
                        onQuickSelect={() => {
                          onAddToSelection?.([p.id], [mappedProduct]);
                          setLocalMovedToSelectionIds((ids) => ids.includes(p.id) ? ids : [...ids, p.id]);
                          toast.success('已加入选品中心');
                        }}
                      />
                    );
                })}
            </div>

            <AnimatePresence>
              {localBatchMode && (
                <motion.div
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 80, opacity: 0 }}
                  className="absolute bottom-4 left-4 right-4 z-50 flex items-center justify-between rounded-2xl bg-black px-4 py-3 text-white shadow-2xl"
                >
                  <div className="text-xs font-bold">
                    已选 <span className="text-[#CCFF00]">{localSelectedIds.length}</span> 件
                  </div>
                  <button
                    disabled={localSelectedIds.length === 0}
                      onClick={() => {
                        if (localSelectedIds.length === 0) return;
                        onAddToSelection?.(localSelectedIds, products.filter((product) => localSelectedIds.includes(product.id)));
                        setLocalMovedToSelectionIds((ids) => Array.from(new Set([...ids, ...localSelectedIds])));
                        toast.success(`已将 ${localSelectedIds.length} 件供品加入选品中心`);
                      setLocalSelectedIds([]);
                      setLocalBatchMode(false);
                    }}
                    className="h-9 rounded-xl bg-[#CCFF00] px-4 text-[11px] font-black text-black disabled:opacity-40"
                  >
                    加入选品中心
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
        </div>
    );
}

// --- Supplier Management (供应商管理) ---
export function MiniSupplierMgr({ onBack, supplierName }: { onBack: () => void, supplierName?: string }) {
  const [activeTab, setActiveTab] = useState<'contracts' | 'licenses' | 'history'>('contracts');
  const [selectedContract, setSelectedContract] = useState<any>(null);

  // Mock Data
  const contracts = [
    { id: 1, name: "年度供货框架协议", status: "active", date: "2023-12-01", type: "采购", signatory: supplierName || "杭州XX供应链公司", amount: "¥2,000,000" },
    { id: 2, name: "质量保证协议", status: "expiring", date: "2024-01-15", type: "质控", signatory: supplierName || "杭州XX供应链公司", amount: "-" },
    { id: 3, name: "廉洁合作承诺书", status: "active", date: "2023-12-01", type: "合规", signatory: supplierName || "杭州XX供应链公司", amount: "-" },
  ];

  const licenses = [
    { id: 1, name: "营业执照", status: "active", date: "2023-12-01", type: "资质", signatory: supplierName || "杭州XX供应链公司", amount: "-" },
    { id: 2, name: "税务登记证", status: "active", date: "2023-12-01", type: "资质", signatory: supplierName || "杭州XX供应链公司", amount: "-" },
    { id: 3, name: "食品经营许可证", status: "active", date: "2023-12-01", type: "资质", signatory: supplierName || "杭州XX供应链公司", amount: "-" },
  ];

  if (selectedContract) {
      return (
          <div className="flex flex-col h-full bg-[#F5F7F9] text-gray-900 font-sans z-50 absolute inset-0">
             {/* Detail Header */}
             <div className="bg-[#CCFF00] pt-14 pb-6 px-6 rounded-b-[32px] relative z-10 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                    <button onClick={() => setSelectedContract(null)} className="w-10 h-10 bg-black/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black hover:text-[#CCFF00] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-black" />
                    </button>
                    <div className="flex flex-col items-end">
                        <h1 className="text-xl font-black text-black">合同详情</h1>
                        <span className="text-[9px] font-bold text-black/60 uppercase">Contract Details</span>
                    </div>
                </div>
                <div className="bg-black/5 p-4 rounded-2xl backdrop-blur-sm border border-black/5">
                    <h2 className="text-lg font-black text-black mb-1">{selectedContract.name}</h2>
                    <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${selectedContract.status === 'active' ? 'bg-black text-[#CCFF00]' : 'bg-red-500 text-white'}`}>
                            {selectedContract.status === 'active' ? '生效中' : '即将过期'}
                        </span>
                        <span className="text-[10px] font-bold text-black/60">编号: HT-2023-{selectedContract.id}009</span>
                    </div>
                </div>
             </div>

             {/* Detail Content */}
             <div className="flex-1 overflow-y-auto p-6 space-y-4">
                 <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-3">
                     <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                         <span className="text-xs text-gray-500 font-bold">签约方</span>
                         <span className="text-sm font-bold text-gray-900">{selectedContract.signatory}</span>
                     </div>
                     <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                         <span className="text-xs text-gray-500 font-bold">签约日期</span>
                         <span className="text-sm font-bold text-gray-900">{selectedContract.date}</span>
                     </div>
                     <div className="flex justify-between items-center">
                         <span className="text-xs text-gray-500 font-bold">合同金额</span>
                         <span className="text-sm font-bold text-black bg-[#CCFF00] px-1 rounded">{selectedContract.amount}</span>
                     </div>
                 </div>

                 {/* Mock PDF Preview */}
                 <div className="bg-white rounded-xl aspect-[3/4] relative overflow-hidden group shadow-lg border border-gray-100">
                     <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col items-center justify-center border-[8px] border-white">
                        <FileText className="w-16 h-16 text-gray-300 mb-2" />
                        <span className="text-xs font-bold text-gray-400">PDF 文档预览</span>
                        <div className="w-3/4 h-2 bg-gray-200 mt-4 rounded-full"></div>
                        <div className="w-2/3 h-2 bg-gray-200 mt-2 rounded-full"></div>
                        <div className="w-3/4 h-2 bg-gray-200 mt-2 rounded-full"></div>
                     </div>
                     {/* Overlay */}
                     <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-[2px] cursor-pointer">
                         <button aria-label="预览合同" onClick={() => toast.info(`预览合同：${selectedContract.name}`)} className="w-12 h-12 rounded-full bg-[#CCFF00] flex items-center justify-center shadow-lg hover:scale-110 transition-transform ring-4 ring-white">
                            <Eye className="w-5 h-5 text-black" />
                         </button>
                     </div>
                 </div>
             </div>

             {/* Footer */}
             <div className="p-6 bg-white border-t border-gray-100 flex gap-3 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                 <button onClick={() => toast.success('合同已加入下载队列')} className="flex-1 bg-gray-100 h-12 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    <Share2 className="w-4 h-4" />
                    下载
                 </button>
                 <button onClick={() => toast.success('续签申请已创建')} className="flex-1 bg-[#CCFF00] h-12 rounded-xl text-sm font-black text-black hover:bg-[#b3e600] transition-colors shadow-lg shadow-[#CCFF00]/20">
                    发起续签
                 </button>
             </div>
          </div>
      )
  }

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9] text-gray-900 font-sans">
      {/* Header */}
      <div className="bg-[#CCFF00] pt-14 pb-6 px-6 rounded-b-[32px] relative overflow-hidden shadow-xl z-10">
        <div className="relative z-10 flex items-center justify-between mb-6">
          <button onClick={onBack} className="w-10 h-10 bg-black/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black hover:text-[#CCFF00] transition-colors">
            <ArrowLeft className="w-5 h-5 text-black" />
          </button>
          <div className="flex flex-col items-end">
             <h1 className="text-2xl font-black text-black tracking-tighter">合作档案</h1>
             {supplierName && <span className="text-[11px] font-bold text-black mb-0.5">{supplierName}</span>}
             <span className="text-[10px] font-bold text-black/60 uppercase tracking-widest">Cooperation Archive</span>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
           <div className="bg-black/5 backdrop-blur-sm p-3 rounded-2xl border border-black/5">
              <div className="text-[20px] font-black text-black">12</div>
              <div className="text-[9px] font-bold text-black/50 mt-1">生效合同</div>
           </div>
           <div className="bg-black/5 backdrop-blur-sm p-3 rounded-2xl border border-black/5">
              <div className="text-[20px] font-black text-red-600 flex items-center gap-1">2 <AlertCircle className="w-3 h-3" /></div>
              <div className="text-[9px] font-bold text-black/50 mt-1">即将过期</div>
           </div>
           <div className="bg-black/5 backdrop-blur-sm p-3 rounded-2xl border border-black/5">
              <div className="text-[20px] font-black text-black">A+</div>
              <div className="text-[9px] font-bold text-black/50 mt-1">信用评级</div>
           </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4">
        <div className="flex bg-gray-200/50 p-1 rounded-full">
          {(['contracts', 'licenses', 'history'] as const).map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`flex-1 py-2.5 rounded-full text-xs font-bold transition-all relative ${activeTab === tab ? 'text-black' : 'text-gray-500 hover:text-gray-900'}`}
             >
               {activeTab === tab && (
                 <motion.div layoutId="archiveTab" className="absolute inset-0 bg-white rounded-full shadow-sm border border-gray-100" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
               )}
               <span className="relative z-10 flex items-center justify-center gap-1.5">
                  {tab === 'contracts' && <FileText className="w-3.5 h-3.5" />}
                  {tab === 'licenses' && <Award className="w-3.5 h-3.5" />}
                  {tab === 'history' && <Clock className="w-3.5 h-3.5" />}
                  {tab === 'contracts' ? '电子合同' : tab === 'licenses' ? '资质证照' : '大事记'}
               </span>
             </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-20 space-y-3 no-scrollbar">
         {activeTab === 'contracts' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
               {contracts.map(c => (
                  <div key={c.id} onClick={() => setSelectedContract(c)} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group active:scale-98 transition-all cursor-pointer hover:border-[#CCFF00] hover:shadow-md">
                     <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.status === 'active' ? 'bg-[#CCFF00]/20 text-black' : 'bg-red-50 text-red-500'}`}>
                           <FileText className="w-5 h-5" />
                        </div>
                        <div>
                           <div className="text-sm font-bold text-gray-900 mb-1">{c.name}</div>
                           <div className="flex items-center gap-2">
                              <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500 font-bold">{c.type}</span>
                              <span className="text-[10px] text-gray-400 font-bold">{c.date}</span>
                           </div>
                        </div>
                     </div>
                     <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#CCFF00] group-hover:text-black transition-colors">
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-black" />
                     </div>
                  </div>
               ))}
               <div className="mt-4 p-4 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 gap-2 hover:bg-white hover:border-[#CCFF00] hover:text-black transition-all cursor-pointer bg-white/50">
                  <Plus className="w-6 h-6" />
                  <span className="text-xs font-bold">发起新签约</span>
               </div>
            </motion.div>
         )}
         {activeTab === 'licenses' && (
             <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
               {licenses.map(c => (
                  <div key={c.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group active:scale-98 transition-all cursor-pointer hover:border-[#CCFF00] hover:shadow-md">
                     <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.status === 'active' ? 'bg-[#CCFF00]/20 text-black' : 'bg-red-50 text-red-500'}`}>
                           <FileText className="w-5 h-5" />
                        </div>
                        <div>
                           <div className="text-sm font-bold text-gray-900 mb-1">{c.name}</div>
                           <div className="flex items-center gap-2">
                              <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500 font-bold">{c.type}</span>
                              <span className="text-[10px] text-gray-400 font-bold">{c.date}</span>
                           </div>
                        </div>
                     </div>
                     <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#CCFF00] group-hover:text-black transition-colors">
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-black" />
                     </div>
                  </div>
               ))}
               <div className="mt-4 p-4 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 gap-2 hover:bg-white hover:border-[#CCFF00] hover:text-black transition-all cursor-pointer bg-white/50">
                  <Plus className="w-6 h-6" />
                  <span className="text-xs font-bold">发起新签约</span>
               </div>
            </motion.div>
         )}
         {activeTab === 'history' && (
             <div className="text-center py-10 text-gray-400 text-xs font-bold">暂无历史记录</div>
         )}
      </div>
    </div>
  );
}

// --- Self Upload (自营上架) ---
export { MiniSelfUpload } from './MiniSelfUpload';

// --- Selection Manifest (选品清单) ---
export function MiniSelectionManifest({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <AcidHeader title="选品清单" tag="购物车" onBack={onBack} showSearch={true} placeholder="搜索清单..." />
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-gray-400">
        <List className="w-12 h-12 mb-4 opacity-20" />
        <p className="text-sm font-bold">清单为空</p>
      </div>
    </div>
  );
}

// --- Product Library (商品库) ---
export function MiniProductLibrary({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <AcidHeader title="商品库" tag="资源" onBack={onBack} showSearch={true} placeholder="搜索商品..." />
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-gray-400">
        <Box className="w-12 h-12 mb-4 opacity-20" />
        <p className="text-sm font-bold">暂无商品数据</p>
      </div>
    </div>
  );
}

// --- Supplier Risk Audit View (供应商风险审核) ---
export function SupplierRiskAuditView({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const riskSuppliers = [
    { id: 'S001', name: '杭州XX电子供应商', risk: 'high', score: 45, reason: '资质证书即将过期，近3个月未更新', lastUpdate: '2024-10-15', type: '资质风险' },
    { id: 'S002', name: '深圳YY日用品公司', risk: 'medium', score: 68, reason: '月均供货量波动较大', lastUpdate: '2024-11-20', type: '供应稳定性' },
    { id: 'S003', name: '广州ZZ服饰工厂', risk: 'low', score: 88, reason: '运营正常，各项指标良好', lastUpdate: '2024-12-01', type: '综合评估' },
  ];

  const filteredSuppliers = activeTab === 'all'
    ? riskSuppliers
    : riskSuppliers.filter(s => s.risk === activeTab);

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {/* Header - 黄绿色风格 */}
      <div className="bg-[#CCFF00] px-4 pt-4 pb-8 rounded-b-[30px] shadow-sm relative overflow-hidden shrink-0 z-20">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <button onClick={onBack} className="w-9 h-9 bg-black/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black hover:text-[#CCFF00] transition-colors">
              <ArrowLeft className="w-5 h-5 text-black" />
            </button>
            <div className="text-right">
              <h1 className="text-xl font-black text-black">供应商风险审核</h1>
              <span className="text-[10px] font-bold text-black/60">Risk Audit</span>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-full h-11 flex items-center px-4 shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-white/60 ring-1 ring-black/5">
            <ShieldCheck className="w-4 h-4 text-black mr-2 shrink-0" />
            <input
              type="text"
              placeholder="搜索供应商..."
              className="flex-1 text-xs bg-transparent border-none outline-none placeholder:text-gray-400 font-bold text-black"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 py-4">
        <div className="flex bg-gray-200/50 p-1 rounded-full">
          {[
            { id: 'all', label: '全部', count: riskSuppliers.length },
            { id: 'high', label: '高风险', count: riskSuppliers.filter(s => s.risk === 'high').length },
            { id: 'medium', label: '中风险', count: riskSuppliers.filter(s => s.risk === 'medium').length },
            { id: 'low', label: '低风险', count: riskSuppliers.filter(s => s.risk === 'low').length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-2.5 rounded-full text-xs font-bold transition-all relative ${activeTab === tab.id ? 'text-black' : 'text-gray-500 hover:text-gray-900'}`}
            >
              {activeTab === tab.id && (
                <motion.div layoutId="riskTab" className="absolute inset-0 bg-white rounded-full shadow-sm border border-gray-100" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
              )}
              <span className="relative z-10">
                {tab.label} {tab.count > 0 && `(${tab.count})`}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-20 space-y-3 no-scrollbar">
        {filteredSuppliers.map((supplier) => (
          <motion.div
            key={supplier.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  supplier.risk === 'high' ? 'bg-red-50 text-red-500' :
                  supplier.risk === 'medium' ? 'bg-yellow-50 text-yellow-600' :
                  'bg-green-50 text-green-500'
                }`}>
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900 mb-1">{supplier.name}</div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      supplier.risk === 'high' ? 'bg-red-100 text-red-600' :
                      supplier.risk === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {supplier.type}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-black ${
                  supplier.risk === 'high' ? 'text-red-500' :
                  supplier.risk === 'medium' ? 'text-yellow-500' :
                  'text-green-500'
                }`}>
                  {supplier.score}
                </div>
                <div className="text-[9px] text-gray-400 font-bold">风险分</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 mb-3">
              <div className="text-[10px] text-gray-500 font-bold mb-1">风险原因</div>
              <div className="text-xs text-gray-900 font-medium">{supplier.reason}</div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[10px] text-gray-400 font-bold">
                最后更新: {supplier.lastUpdate}
              </span>
              <button onClick={() => toast.info(`查看${supplier.name}风险详情`)} className="text-[11px] font-bold text-black bg-[#CCFF00] px-3 py-1.5 rounded-lg hover:bg-[#b3e600] transition-colors">
                查看详情
              </button>
            </div>
          </motion.div>
        ))}

        {filteredSuppliers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <ShieldCheck className="w-12 h-12 mb-4 opacity-20" />
            <p className="text-sm font-bold">暂无{activeTab === 'all' ? '' : activeTab === 'high' ? '高' : activeTab === 'medium' ? '中' : '低'}风险供应商</p>
          </div>
        )}
      </div>
    </div>
  );
}
