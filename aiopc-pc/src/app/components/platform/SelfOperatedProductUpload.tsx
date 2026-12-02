import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Resizable } from 're-resizable';
import {
  Upload,
  Zap,
  Bot,
  Plus,
  FileText,
  Image as ImageIcon,
  Video,
  CheckCircle,
  Loader2,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Sparkles,
  Wand2,
  Save,
  Brain,
  FolderOpen,
  Film,
  Tag,
  DollarSign,
  ShieldCheck,
  Share2,
  Monitor,
  Smartphone,
  Instagram,
  Facebook,
  Globe,
  Gift,
  Home,
  Sun,
  ShoppingBag,
  Users,
  MessageCircle,
  Camera,
  Search,
  Filter,
  Package,
  Settings,
  ArrowRight,
  LayoutDashboard,
  Star,
  TrendingUp,
  Eye,
  ShoppingCart,
  Target,
  Building2,
  Truck,
  Warehouse,
  Clock,
  XCircle,
  Store,
  Layers,
  BarChart3,
  Check,
  X
} from 'lucide-react';
import { ProductCardForSelection } from "./ProductCardForSelection";
import { ProductTypeSelection } from "./upload/ProductTypeSelection";
import { AIAnalysisEngine } from "./upload/AIAnalysisEngine";

interface SelfOperatedProductUploadProps {
  initialMode?: 'hub' | 'wizard';
}

export function SelfOperatedProductUpload({ initialMode = 'hub' }: SelfOperatedProductUploadProps) {
  const [mode, setMode] = useState<'hub' | 'wizard'>(initialMode);
  const [activeTab, setActiveTab] = useState('basic');
  
  // Workflow Stages: upload -> analysis -> form
  const [stage, setStage] = useState<'upload' | 'analysis' | 'form'>('upload');
  
  // Analysis State
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [scannedFiles, setScannedFiles] = useState<any[]>([]);
  
  // Form Data
  const [formData, setFormData] = useState({
    category: '',
    name: '',
    description: '',
    specs: '',
    costPrice: '',
    retailPrice: '',
    strategy: 'AI智能定价',
    compliance: [] as string[]
  });

  // Mock Uploaded Files
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);

  // Device & Panel State
  const [device, setDevice] = useState('iphone-16-pro-max');
  const [leftPanelWidth, setLeftPanelWidth] = useState(280);
  const [isLeftPanelCollapsed, setIsLeftPanelCollapsed] = useState(false);

  // HUB MODE STATES
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [expandedProducts, setExpandedProducts] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'default' | 'sales-desc' | 'rating-desc' | 'profit-desc' | 'price-asc' | 'price-desc'>('default');

  // AI Image Generation State
  const [isGeneratingImages, setIsGeneratingImages] = useState(false);
  const [showImageResults, setShowImageResults] = useState(false);
  const [generatedResultImages, setGeneratedResultImages] = useState<string[]>([]);

  const handleGenerateImages = () => {
    setIsGeneratingImages(true);
    toast.promise(new Promise((resolve) => setTimeout(resolve, 3000)), {
      loading: 'AI 正在根据您的描述绘制商品图...',
      success: '绘制完成！',
      error: '绘制失败'
    });

    setTimeout(() => {
        setIsGeneratingImages(false);
        setGeneratedResultImages([
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1571781926291-28b46c5a1435?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1585776245991-cf79dd40fd01?auto=format&fit=crop&w=800&q=80"
        ]);
        setShowImageResults(true);
    }, 3000);
  };

  // Simulate File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map(file => ({
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
        type: file.type.includes('image') ? 'image' : file.type.includes('pdf') ? 'pdf' : 'doc'
      }));
      setUploadedFiles([...uploadedFiles, ...newFiles]);
      toast.success(`已添加 ${newFiles.length} 个文件到知识库`);
    }
  };

  // Simulate AI Analysis
  const startAnalysis = () => {
    setStage('analysis');
    setAnalyzing(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 2;
      setAnalysisProgress(progress);
      
      // Simulate finding files
      if (progress === 20) setScannedFiles(prev => [...prev, { name: '产品主图.jpg', path: '素材/图片/主图', type: 'image' }]);
      if (progress === 40) setScannedFiles(prev => [...prev, { name: '规格说明书.pdf', path: '素材/文档/规格', type: 'pdf' }]);
      if (progress === 60) setScannedFiles(prev => [...prev, { name: '质检报告_2023.pdf', path: '合规/证书', type: 'pdf' }]);
      if (progress === 80) setScannedFiles(prev => [...prev, { name: '宣传视频.mp4', path: '素材/视频', type: 'video' }]);

      if (progress >= 100) {
        clearInterval(interval);
        setAnalyzing(false);
        setTimeout(() => {
          setStage('form');
          // Auto-fill form mock
          setFormData({
            category: 'health_supplements',
            name: '深海鱼油软胶囊 (Omega-3)',
            description: '高纯度深海鱼油，富含EPA和DHA，辅助降血脂，维护心脑血管健康。',
            specs: '100粒/瓶 x 2',
            costPrice: '85.00',
            retailPrice: '299.00',
            strategy: '高端溢价策略',
            compliance: ['ISO9001认证', 'GMP生产标准', '进口食品注册']
          });
          toast.success('AI已自动提取信息并完成填充');
        }, 1000);
      }
    }, 50);
  };

  const toggleProductExpand = (productId: string) => {
    setExpandedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleProductSelect = (productId: string) => {
    setSelectedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Mock Self-Operated Products
  const selfOperatedProducts: any[] = [
    {
      id: 'S001',
      barcode: '6971234567890',
      name: '自营高端咖啡豆',
      category: '食品饮料',
      price: 128,
      cost: 45,
      stockAvailable: 500,
      sales: 1200,
      image: '☕',
      addedDate: '2024-01-15',
      aiScore: 95,
      completeness: 100,
      productMode: 'normal',
      supplyMethods: ['自营上架'],
      tags: ['高利润', '复购强'],
      images: 5,
      totalSales: 3500,
      monthlySales: 450,
      shareCount: 120,
      conversionRate: 8.5,
      source: '自营'
    },
    {
      id: 'S002',
      barcode: '6971234567891',
      name: '定制款运动水壶',
      category: '运动户外',
      price: 89,
      cost: 25,
      stockAvailable: 1200,
      sales: 800,
      image: '🧊',
      addedDate: '2024-01-20',
      aiScore: 88,
      completeness: 90,
      productMode: 'normal',
      supplyMethods: ['自营上架'],
      tags: ['季节性', '引流款'],
      images: 3,
      totalSales: 2100,
      monthlySales: 300,
      shareCount: 80,
      conversionRate: 6.2,
      source: '自营'
    }
  ];

  // --- HUB MODE RENDER ---
  if (mode === 'hub') {
    return (
      <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
        {/* Header Section */}
        <div className="bg-white border-b px-6 py-4 flex-shrink-0">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Package className="w-7 h-7 text-blue-600" />
                  自营上货中心
                </h1>
                <p className="text-sm text-gray-500 mt-1">管理自营商品库，或使用AI助手发布新品</p>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('OPEN_TAB_AI_UPLOAD'))}
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2.5 rounded-xl font-bold shadow-lg shadow-purple-200 hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2 animate-pulse"
                >
                  <Sparkles className="w-5 h-5" />
                  AI 智能上货
                </button>
                 <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('OPEN_TAB_AI_UPLOAD'))}
                  className="bg-white border border-purple-200 text-purple-700 px-4 py-2.5 rounded-xl font-bold shadow-sm hover:bg-purple-50 transition-all flex items-center gap-2"
                >
                  <Wand2 className="w-5 h-5" />
                  批量智能发布
                </button>
              </div>
            </div>

            {/* Filters Bar */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索自营商品..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-sm"
                />
              </div>
              
              <div className="flex items-center gap-2 border-l pl-3 ml-2">
                <select 
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="all">全部分类</option>
                  <option value="food">食品饮料</option>
                  <option value="electronics">电子产品</option>
                  <option value="clothing">服饰箱包</option>
                </select>
                
                <select 
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                >
                  <option value="default">默认排序</option>
                  <option value="sales-desc">销量从高到低</option>
                  <option value="price-asc">价格从低到高</option>
                  <option value="profit-desc">利润率优先</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-1 gap-4 max-w-7xl mx-auto">
            {selfOperatedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <ProductCardForSelection
                  product={product}
                  index={index}
                  isSelected={selectedProducts.includes(product.id)}
                  isExpanded={expandedProducts.includes(product.id)}
                  onToggleSelect={() => toggleProductSelect(product.id)}
                  onToggleExpand={() => toggleProductExpand(product.id)}
                />
                
                {/* Actions Footer */}
                <div className="bg-gray-50 px-4 py-2 border-t border-gray-100 flex justify-end gap-2">
                   <button className="text-xs text-gray-600 hover:text-blue-600 px-3 py-1.5 rounded bg-white border hover:border-blue-300 transition-colors">
                     编辑商品
                   </button>
                   <button className="text-xs text-gray-600 hover:text-green-600 px-3 py-1.5 rounded bg-white border hover:border-green-300 transition-colors">
                     库存管理
                   </button>
                   <button className="text-xs text-gray-600 hover:text-purple-600 px-3 py-1.5 rounded bg-white border hover:border-purple-300 transition-colors">
                     营销推广
                   </button>
                </div>
              </motion.div>
            ))}
            
            {/* Empty State / More Products Placeholder */}
            {selfOperatedProducts.length < 5 && (
               <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                 <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                   <Package className="w-8 h-8 text-gray-400" />
                 </div>
                 <h3 className="text-gray-900 font-medium mb-1">暂无更多自营商品</h3>
                 <p className="text-gray-500 text-sm mb-6">快去使用 AI 助手发布新商品吧</p>
                 <button 
                   onClick={() => window.dispatchEvent(new CustomEvent('OPEN_TAB_AI_UPLOAD'))}
                   className="inline-flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                 >
                   <Sparkles className="w-4 h-4" />
                   立即 AI 上货
                 </button>
               </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- WIZARD MODE RENDER ---
  const tabs = [
    { id: 'basic', label: '基础信息', icon: FileText, desc: '必填信息 / 规格 / 素材' },
    { id: 'assets', label: '素材模块', icon: ImageIcon, desc: 'AI作图 / 视频合成' },
    { id: 'marketing', label: '营销计划', icon: Target, desc: '卖点 / 人群 / 推广' },
    { id: 'pricing', label: '定价策略', icon: DollarSign, desc: '利润 / 成本 / 竞对' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7]">
      {/* Header */}
      <div className="bg-white border-b px-6 py-3 flex items-center justify-between flex-shrink-0 shadow-sm z-10 sticky top-0">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-black rounded-lg text-[#CCFF00]">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              AI 智能上货助手
              <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[10px] rounded font-bold">PRO</span>
            </h1>
            <p className="text-xs text-gray-500">基于知识库的自动化商品发布流程</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
           <div className="flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full">
              <span className={`w-2 h-2 rounded-full ${analyzing ? 'bg-purple-500 animate-pulse' : 'bg-green-500'}`}></span>
              <span className="text-xs font-bold text-gray-600">{analyzing ? 'AI 正在分析知识库...' : 'AI 引擎就绪'}</span>
           </div>
           <button className="bg-black text-[#CCFF00] px-4 py-2 rounded-lg font-bold text-xs shadow-lg hover:bg-gray-800 transition-colors flex items-center gap-2">
              <Save className="w-3.5 h-3.5" />
              保存草稿
           </button>
           <button 
              className="bg-[#CCFF00] text-black px-4 py-2 rounded-lg font-bold text-xs shadow-lg shadow-[#CCFF00]/20 hover:bg-[#bce600] transition-colors flex items-center gap-2"
              onClick={() => {
                  toast.success('商品发布成功！');
                  setMode('hub');
              }}
           >
              <CheckCircle className="w-3.5 h-3.5" />
              立即发布
           </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden p-4 gap-4 max-w-[1920px] mx-auto w-full">
         
         {/* LEFT PANEL: AI Command Center */}
         <div className={`hidden lg:flex shrink-0 h-full relative transition-all duration-300 ${isLeftPanelCollapsed ? 'w-12' : ''}`} style={{ width: isLeftPanelCollapsed ? 48 : leftPanelWidth }}>
             <AnimatePresence mode="wait">
             {isLeftPanelCollapsed ? (
                <motion.div 
                   key="collapsed"
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   className="h-full flex flex-col items-center pt-4 bg-white border border-gray-200 rounded-2xl shadow-sm"
                >
                   <button 
                      onClick={() => setIsLeftPanelCollapsed(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-black transition-colors mb-4"
                   >
                      <ChevronRight className="w-5 h-5" />
                   </button>
                   <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center text-[#CCFF00] shadow-sm mb-6">
                      <Sparkles className="w-3.5 h-3.5" />
                   </div>
                   <div className="flex-1 w-full flex justify-center">
                       <div className="writing-vertical text-xs font-bold tracking-widest uppercase text-gray-300 select-none" style={{ writingMode: 'vertical-rl' }}>AI Command Center</div>
                   </div>
                </motion.div>
             ) : (
                <motion.div key="expanded" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full">
                <Resizable 
                   size={{ width: leftPanelWidth, height: '100%' }}
                   onResizeStop={(e, direction, ref, d) => setLeftPanelWidth(leftPanelWidth + d.width)}
                   minWidth={240}
                   maxWidth={400}
                   enable={{ right:true }}
                   className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden h-full"
                >
                   {/* Reuse existing AI Command Center Content */}
                   <div className="p-3 border-b border-gray-100 flex items-center justify-between bg-white shrink-0 z-20">
                      <div className="flex items-center gap-2">
                         <button onClick={() => setIsLeftPanelCollapsed(true)} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 transition-colors">
                            <ChevronLeft className="w-4 h-4" />
                         </button>
                         <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center text-[#CCFF00] shadow-sm">
                            <Sparkles className="w-3.5 h-3.5" />
                         </div>
                         <div className="flex flex-col">
                            <span className="text-xs font-bold text-gray-900">AI 智控中枢</span>
                            <div className="flex items-center gap-1">
                               <span className="w-1 h-1 bg-[#CCFF00] rounded-full animate-pulse"/>
                               <span className="text-[9px] text-gray-400 font-medium">Online</span>
                            </div>
                         </div>
                      </div>
                   </div>
                   <div className="flex-1 bg-gray-50/50 p-3 overflow-y-auto custom-scrollbar">
                      {/* Placeholder for AI logs - simplified for this view */}
                      <div className="text-center text-xs text-gray-400 py-10">AI 助手已就绪</div>
                   </div>
                </Resizable>
                </motion.div>
             )}
             </AnimatePresence>
         </div>

         {/* RIGHT PANEL: Main Tabbed Workbench (Expanded to include Preview) */}
         <div className="flex-1 flex flex-col min-w-0 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden h-full">
            {/* Tabs Header */}
            <div className="sticky top-0 z-20 flex flex-col border-b border-gray-100 bg-white/95 backdrop-blur-md flex-shrink-0">
               <div className="flex items-center gap-2 p-2">
                   {tabs.map(tab => {
                      const isActive = activeTab === tab.id;
                      return (
                         <button 
                           key={tab.id}
                           onClick={() => setActiveTab(tab.id)}
                           className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl transition-all relative group overflow-hidden ${
                              isActive 
                                 ? 'bg-black text-[#CCFF00] shadow-md' 
                                 : 'bg-white text-gray-500 hover:bg-white hover:text-gray-900 border border-transparent hover:border-gray-200 hover:shadow-sm'
                           }`}
                         >
                           <div className={`p-1.5 rounded-lg ${isActive ? 'bg-[#CCFF00]/20 text-[#CCFF00]' : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200 group-hover:text-gray-600'}`}>
                              <tab.icon className="w-4 h-4" />
                           </div>
                           <div className="flex flex-col items-start">
                              <span className={`text-xs font-bold ${isActive ? 'text-white' : ''}`}>{tab.label}</span>
                              <span className={`text-[9px] ${isActive ? 'text-gray-400' : 'text-gray-400/80'}`}>{tab.desc}</span>
                           </div>
                           {isActive && <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-[#CCFF00]/20 to-transparent rounded-bl-full"></div>}
                         </button>
                      )
                   })}
               </div>

               <AnimatePresence>
                 {activeTab === 'basic' && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-2 pb-2 overflow-hidden"
                    >
{/* 超级商品库模块已从顶部移除，将移动至知识库下方 */}
                    </motion.div>
                 )}
               </AnimatePresence>
            </div>

            {/* Split Content Area */}
            <div className="flex-1 flex overflow-hidden relative">
                {/* Mobile Preview Panel */}
                <div className="w-[380px] xl:w-[420px] bg-gray-50/50 border-r border-gray-200 flex flex-col h-full shrink-0">
                    <DeviceSimulator formData={formData} device={device} setDevice={setDevice} />
                </div>

                {/* Tab Content */}
                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-gray-50/30">
                   <AnimatePresence mode="wait">
                      {/* TAB 1: BASIC INFO */}
                      {activeTab === 'basic' && (
                         <motion.div 
                            key="basic"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-4 max-w-4xl mx-auto"
                         >
                            {/* 1. Knowledge Base & Analysis */}
                            <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                               <div className="flex items-center justify-between mb-4">
                                  <h3 className="text-sm font-bold flex items-center gap-2">
                                     <Brain className="w-4 h-4 text-black" />
                                     知识库与 AI 分析
                                  </h3>
                                  <button onClick={startAnalysis} disabled={analyzing} className="text-xs bg-black text-[#CCFF00] px-3 py-1.5 rounded-lg font-bold hover:scale-105 transition-transform flex items-center gap-1">
                                     <Zap className="w-3 h-3" />
                                     {analyzing ? '分析中...' : '重新分析'}
                                  </button>
                               </div>
                               <AIAnalysisEngine 
                                  analyzing={analyzing} 
                                  analysisProgress={analysisProgress} 
                                  uploadedFiles={uploadedFiles} 
                                  setUploadedFiles={setUploadedFiles} 
                                  handleFileUpload={handleFileUpload} 
                                  startAnalysis={startAnalysis} 
                               />
                            </div>

                            {/* Super Product Library (V3.0 Pro) */}
                            <div className="bg-black text-white rounded-xl p-5 shadow-lg relative overflow-hidden group/lib border border-gray-800/50">
                               {/* Background Effects */}
                               <div className="absolute top-0 right-0 w-64 h-64 bg-[#CCFF00] rounded-full blur-[100px] opacity-10 pointer-events-none group-hover/lib:opacity-20 transition-opacity"></div>
                               <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500 rounded-full blur-[80px] opacity-5 pointer-events-none"></div>

                               {/* Header */}
                               <div className="flex items-center justify-between mb-5 relative z-10">
                                  <div className="flex items-center gap-4">
                                     <div className="w-12 h-12 rounded-2xl bg-[#CCFF00] flex items-center justify-center text-black shadow-[0_0_20px_rgba(204,255,0,0.3)] relative overflow-hidden">
                                         <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover/lib:translate-x-full transition-transform duration-700 ease-in-out"></div>
                                         <Package className="w-6 h-6 relative z-10" /> 
                                     </div>
                                     <div>
                                         <h3 className="text-base font-bold text-white flex items-center gap-2">
                                            超级商品信息库
                                            <span className="text-[9px] bg-[#CCFF00]/10 text-[#CCFF00] px-1.5 py-0.5 rounded border border-[#CCFF00]/20 font-mono tracking-tight">V3.0 Pro</span>
                                         </h3>
                                         <div className="flex items-center gap-2 mt-1">
                                             <div className="flex items-center gap-1">
                                                 <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                                 <span className="text-[10px] text-gray-400">1,204W+ SKU</span>
                                             </div>
                                             <span className="w-0.5 h-2 bg-gray-800"></span>
                                             <div className="flex items-center gap-1">
                                                 <Sparkles className="w-2.5 h-2.5 text-[#CCFF00]" />
                                                 <span className="text-[10px] text-gray-400">AI 实时校准</span>
                                             </div>
                                         </div>
                                     </div>
                                  </div>
                                  <button 
                                    onClick={() => {
                                        const tId = toast.loading("AI 正在深度扫描素材特征...");
                                        // Simulate AI analysis process
                                        setTimeout(() => {
                                            toast.loading("正在比对超级商品库 (1,204W+ SKU)...", { id: tId });
                                            setTimeout(() => {
                                                toast.success("匹配成功！已自动填充标准商品信息", { 
                                                    id: tId,
                                                    description: "已匹配：iPhone 15 Pro Max (256GB / 钛金属)",
                                                    duration: 3000,
                                                    icon: <CheckCircle className="w-4 h-4 text-green-500" />
                                                });
                                                setFormData(prev => ({
                                                    ...prev,
                                                    name: "Apple iPhone 15 Pro Max 256GB 钛金属原色",
                                                    description: "【官方国行】iPhone 15 Pro Max。航空级钛金属设计，A17 Pro 芯片，4800 万像素主摄，USB-C 接口。支持 5G 全网通，超长续航。",
                                                    retailPrice: "9999",
                                                    costPrice: "8850",
                                                    strategy: "智能定价：全网最低"
                                                }));
                                            }, 1500);
                                        }, 1200);
                                    }}
                                    className="group/btn relative overflow-hidden text-[10px] bg-[#CCFF00] text-black px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-white active:scale-95 transition-all shadow-lg shadow-[#CCFF00]/10 hover:shadow-[#CCFF00]/30 hover:-translate-y-0.5 cursor-pointer"
                                  >
                                      <span className="absolute inset-0 bg-white/40 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></span>
                                      <Sparkles className="w-3.5 h-3.5 relative z-10" /> 
                                      <span className="relative z-10">AI 一键匹配</span>
                                  </button>
                               </div>
                               
                               {/* Search Area */}
                               <div className="relative z-10 space-y-3">
                                   <div className="relative flex-1 group/search">
                                       <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within/search:text-[#CCFF00] transition-colors" />
                                       <input 
                                          type="text" 
                                          className="w-full bg-gray-900/80 border border-gray-700/50 rounded-xl pl-11 pr-32 py-3.5 text-xs text-white placeholder:text-gray-500 focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00]/50 transition-all outline-none"
                                          placeholder="输入 69码 / 品名 / 品牌 / 型号..." 
                                       />
                                       <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                            <button className="flex items-center gap-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 px-2.5 py-1.5 rounded-lg border border-gray-700 transition-colors group/scan">
                                                <Camera className="w-3.5 h-3.5 group-hover/scan:text-white" />
                                                <span className="text-[10px] group-hover/scan:text-white">扫码</span>
                                            </button>
                                            <span className="text-[10px] text-gray-600 bg-gray-900 px-1.5 py-0.5 rounded ml-1">⏎</span>
                                       </div>
                                   </div>
                                   
                                   {/* Quick Tags */}
                                   <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                                       <span className="text-[10px] text-gray-500 shrink-0">热门搜索:</span>
                                       {['iPhone 15 Pro', 'SK-II 神仙水', 'Dyson 吹风机', 'Nike Air Force'].map(tag => (
                                           <button key={tag} className="text-[10px] bg-gray-900 border border-gray-800 hover:border-[#CCFF00] text-gray-400 hover:text-[#CCFF00] px-2.5 py-1 rounded-full transition-colors whitespace-nowrap">
                                               {tag}
                                           </button>
                                       ))}
                                   </div>
                               </div>
                            </div>

                            {/* 2. Product Classification */}
                            <ProductTypeSelection formData={formData} setFormData={setFormData} />

                            {/* 3. Media Upload (Simplified for Layout) */}
                            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm relative overflow-hidden group/media">
                               <div className="absolute top-0 right-0 p-2 opacity-0 group-hover/media:opacity-100 transition-opacity pointer-events-none z-20">
                                   <div className="pointer-events-auto flex items-center gap-1 bg-black text-[#CCFF00] text-[10px] px-2 py-1 rounded-full shadow-lg transform translate-x-2 group-hover/media:translate-x-0 transition-transform">
                                       <Sparkles className="w-3 h-3" />
                                       <span>AI 素材工坊</span>
                                   </div>
                               </div>
                               
                               <h3 className="text-sm font-bold flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
                                  <div className="p-1.5 bg-black rounded-lg text-[#CCFF00] shadow-sm">
                                      <ImageIcon className="w-3.5 h-3.5" />
                                  </div>
                                  <span className="tracking-tight">AI 多媒体资产矩阵</span>
                                  <div className="flex items-center gap-1 text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full border border-green-100 font-medium ml-auto">
                                    <CheckCircle className="w-3 h-3" />
                                    <span>素材完整度 85%</span>
                                  </div>
                               </h3>

                               <div className="space-y-6">
                                  {/* Section 1: White BG Images */}
                                  <div>
                                      <div className="flex items-center justify-between mb-3">
                                          <h4 className="text-xs font-bold flex items-center gap-2 text-gray-800">
                                              <div className="w-1 h-3 bg-black rounded-full"></div>
                                              商品主图
                                              <div className="flex items-center gap-1 bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded border border-blue-100">
                                                  <FolderOpen className="w-2.5 h-2.5" />
                                                  <span className="text-[9px] font-medium">知识库已同步</span>
                                              </div>
                                          </h4>
                                          <div className="flex items-center gap-2">
                                              <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full p-1 pl-2.5 shadow-sm hover:shadow-md transition-shadow">
                                                  <span className="text-[9px] text-gray-400 mr-0.5">底色</span>
                                                  <div className="flex items-center gap-1.5">
                                                      {[
                                                          { id: 'white', c: 'bg-white', border: 'border-gray-200', n: '白底', active: true },
                                                          { id: 'transparent', c: 'bg-[url(\'https://placehold.co/10x10/eeeeee/cccccc?text=\')]', border: 'border-gray-200', n: '透明', active: false },
                                                          { id: 'gray', c: 'bg-gray-100', border: 'border-transparent', n: '浅灰', active: false },
                                                          { id: 'promo', c: 'bg-[#CCFF00]', border: 'border-transparent', n: '活动', active: false },
                                                      ].map((color, i) => (
                                                          <div 
                                                              key={i} 
                                                              className={`w-4 h-4 rounded-full cursor-pointer transition-all relative ${color.c} ${color.border} border ${color.active ? 'ring-1 ring-offset-1 ring-black scale-100 z-10' : 'hover:scale-110 hover:z-10 opacity-80 hover:opacity-100'}`} 
                                                              title={color.n}
                                                          >
                                                              {color.active && (
                                                                  <div className="absolute inset-0 flex items-center justify-center">
                                                                      <Check className="w-2.5 h-2.5 text-black" strokeWidth={3} />
                                                                  </div>
                                                              )}
                                                          </div>
                                                      ))}
                                                  </div>
                                              </div>
                                              {(() => {
                                                  const [status, setStatus] = useState<'idle' | 'menu' | 'loading' | 'success'>('idle');
                                                  const [action, setAction] = useState('');
                                                  const [points, setPoints] = useState(1240);
                                                  const menuRef = useRef<HTMLDivElement>(null);

                                                  useEffect(() => {
                                                      const handleClickOutside = (event: MouseEvent) => {
                                                          if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                                                              setStatus('idle');
                                                          }
                                                      };
                                                      if (status === 'menu') {
                                                          document.addEventListener('mousedown', handleClickOutside);
                                                      }
                                                      return () => document.removeEventListener('mousedown', handleClickOutside);
                                                  }, [status]);
                                                  
                                                  const handleAction = (act: string, cost: number) => {
                                                      if (points < cost) {
                                                          toast.error("算力不足，请充值");
                                                          return;
                                                      }
                                                      setStatus('loading');
                                                      setAction(act);
                                                      setTimeout(() => {
                                                          setPoints(p => p - cost);
                                                          setStatus('success');
                                                          toast.success(`AI ${act}完成，消耗 ${cost} 算力`);
                                                          setTimeout(() => setStatus('idle'), 2000);
                                                      }, 2000);
                                                  };

                                                  return (
                                                      <div className="relative" ref={menuRef}>
                                                          <button 
                                                              onClick={() => status === 'idle' ? setStatus('menu') : null}
                                                              disabled={status === 'loading' || status === 'success'}
                                                              className={`
                                                                  text-[10px] px-3 py-1 rounded-full flex items-center gap-1.5 transition-all shadow-sm border
                                                                  ${status === 'idle' || status === 'menu' ? 'bg-black text-[#CCFF00] border-black hover:bg-gray-900 hover:shadow-md' : ''}
                                                                  ${status === 'loading' ? 'bg-gray-50 text-gray-500 border-gray-200 cursor-wait' : ''}
                                                                  ${status === 'success' ? 'bg-[#CCFF00] text-black border-[#CCFF00]' : ''}
                                                              `}
                                                          >
                                                              {status === 'loading' ? (
                                                                  <>
                                                                      <Loader2 className="w-3 h-3 animate-spin" />
                                                                      <span>正在{action}...</span>
                                                                  </>
                                                              ) : status === 'success' ? (
                                                                  <>
                                                                      <Check className="w-3 h-3" />
                                                                      <span>处理完成</span>
                                                                  </>
                                                              ) : (
                                                                  <>
                                                                      <Bot className="w-3 h-3" /> 
                                                                      <span>AI 制作主图</span>
                                                                      <ChevronDown className={`w-2.5 h-2.5 ml-0.5 transition-transform ${status === 'menu' ? 'rotate-180' : ''}`} />
                                                                  </>
                                                              )}
                                                          </button>

                                                          {status === 'menu' && (
                                                              <div className="absolute right-0 top-full mt-1.5 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
                                                                  {/* Header: Balance */}
                                                                  <div className="bg-gray-50 px-3 py-2 flex items-center justify-between border-b border-gray-100">
                                                                      <div className="flex items-center gap-1.5">
                                                                          <Zap className="w-3 h-3 text-orange-500 fill-orange-500" />
                                                                          <span className="text-[10px] font-bold text-gray-700">可用算力: {points}</span>
                                                                      </div>
                                                                      <button className="text-[9px] bg-black text-white px-2 py-0.5 rounded-full hover:bg-gray-800 transition-colors">充值</button>
                                                                  </div>
                                                                  
                                                                  <div className="p-1.5 flex flex-col gap-1">
                                                                      <div className="px-2 py-1 text-[9px] text-gray-400 font-medium">智能生成 (调用知识库)</div>
                                                                      <button 
                                                                          onClick={() => handleAction('自动生成', 20)}
                                                                          className="w-full text-left px-2 py-2 rounded-lg hover:bg-gray-50 flex items-center justify-between group transition-colors"
                                                                      >
                                                                          <div className="flex items-center gap-2">
                                                                              <div className="p-1.5 bg-purple-50 rounded-md group-hover:bg-purple-100 text-purple-600 transition-colors">
                                                                                  <Wand2 className="w-3.5 h-3.5" />
                                                                              </div>
                                                                              <div>
                                                                                  <div className="text-[10px] font-bold text-gray-700 flex items-center gap-1">
                                                                                      自动生成主图
                                                                                      <span className="px-1 py-0.5 rounded bg-gray-100 text-gray-500 text-[8px] font-normal">电商布局</span>
                                                                                  </div>
                                                                                  <div className="text-[8px] text-gray-400 mt-0.5">参考参考图/知识库自动排版</div>
                                                                              </div>
                                                                          </div>
                                                                          <div className="text-[10px] font-bold text-orange-500">-20 <span className="text-[8px]">算力</span></div>
                                                                      </button>

                                                                      <div className="px-2 py-1 text-[9px] text-gray-400 font-medium mt-1">单图优化</div>
                                                                      <button 
                                                                          onClick={() => handleAction('画质增强', 5)}
                                                                          className="w-full text-left px-2 py-2 rounded-lg hover:bg-gray-50 flex items-center justify-between group transition-colors"
                                                                      >
                                                                          <div className="flex items-center gap-2">
                                                                              <div className="p-1.5 bg-yellow-50 rounded-md group-hover:bg-[#CCFF00]/20 text-yellow-600 transition-colors">
                                                                                  <Sparkles className="w-3.5 h-3.5" />
                                                                              </div>
                                                                              <div>
                                                                                  <div className="text-[10px] font-bold text-gray-700">画质增强优化</div>
                                                                                  <div className="text-[8px] text-gray-400 mt-0.5">提升分辨率至 4K 级</div>
                                                                              </div>
                                                                          </div>
                                                                          <div className="text-[10px] font-bold text-orange-500">-5 <span className="text-[8px]">算力</span></div>
                                                                      </button>
                                                                      
                                                                      <button 
                                                                          onClick={() => handleAction('智能换底', 10)}
                                                                          className="w-full text-left px-2 py-2 rounded-lg hover:bg-gray-50 flex items-center justify-between group transition-colors"
                                                                      >
                                                                          <div className="flex items-center gap-2">
                                                                              <div className="p-1.5 bg-blue-50 rounded-md group-hover:bg-blue-100 text-blue-600 transition-colors">
                                                                                  <Layers className="w-3.5 h-3.5" />
                                                                              </div>
                                                                              <div>
                                                                                  <div className="text-[10px] font-bold text-gray-700">智能底色替换</div>
                                                                                  <div className="text-[8px] text-gray-400 mt-0.5">精准抠图并合成背景</div>
                                                                              </div>
                                                                          </div>
                                                                          <div className="text-[10px] font-bold text-orange-500">-10 <span className="text-[8px]">算力</span></div>
                                                                      </button>
                                                                  </div>
                                                              </div>
                                                          )}
                                                      </div>
                                                  );
                                              })()}
                                          </div>
                                      </div>
                                      <div className="grid grid-cols-5 gap-3">
                                          {[
                                              { label: "正面 (主图)", req: "必填", icon: Star, active: true },
                                              { label: "背面视图", req: "必填", icon: ImageIcon },
                                              { label: "侧面视图", req: "必填", icon: ImageIcon },
                                              { label: "细节特写", req: "选填", icon: Search },
                                              { label: "包装展示", req: "选填", icon: Package }
                                          ].map((item, idx) => (
                                              <div key={idx} className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer transition-all relative group overflow-hidden ${item.active ? 'border-dashed border-gray-300 hover:border-[#CCFF00] bg-gray-50' : 'border-dashed border-gray-200 hover:border-gray-400 bg-white'}`}>
                                                  {idx === 0 && formData.productImage ? (
                                                      <>
                                                          <img src={formData.productImage} className="w-full h-full object-cover rounded-[9px]" />
                                                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                              <Eye className="w-4 h-4 text-white" />
                                                          </div>
                                                      </>
                                                  ) : (
                                                      <>
                                                          <div className={`p-2 rounded-full mb-1 transition-colors ${item.active ? 'bg-white shadow-sm group-hover:scale-110' : 'bg-gray-50 text-gray-300 group-hover:text-gray-500'}`}>
                                                              {item.active ? <Upload className="w-4 h-4 text-gray-600" /> : <Plus className="w-4 h-4" />}
                                                          </div>
                                                          <span className={`text-[10px] font-medium ${item.active ? 'text-gray-800' : 'text-gray-400'}`}>{item.label}</span>
                                                          <span className="text-[9px] text-gray-300 mt-0.5 scale-90">{item.req}</span>
                                                      </>
                                                  )}
                                                  {idx === 0 && <div className="absolute top-0 left-0 bg-[#CCFF00] text-black text-[8px] font-bold px-1.5 py-0.5 rounded-br">MASTER</div>}
                                              </div>
                                          ))}
                                      </div>
                                  </div>

                                  {/* Section 2: Marketing & Scene */}
                                  <div className="space-y-6">
                                      {/* Section 2: Marketing Materials */}
                                      <div>
                                          <div className="flex items-center justify-between mb-3">
                                              <h4 className="text-xs font-bold flex items-center gap-2 text-gray-800">
                                                  <div className="w-1 h-3 bg-[#CCFF00] rounded-full"></div>
                                                  营销素材
                                                  <span className="text-[10px] text-gray-400 font-normal bg-gray-50 px-1.5 py-0.5 rounded">2-4张 • 卖点突出 • 促销标签</span>
                                              </h4>
                                              <button className="text-[10px] text-black hover:bg-yellow-50 px-2 py-1 rounded transition-colors flex items-center gap-1 group/btn">
                                                  <Bot className="w-3 h-3 group-hover/btn:text-[#CCFF00] transition-colors" /> 
                                                  <span>AI 智能生成海报</span>
                                              </button>
                                          </div>
                                          <div className="grid grid-cols-5 gap-3">
                                              {[
                                                  { label: "营销主图", req: "必填", icon: Target, active: true },
                                                  { label: "活动透出", req: "必填", icon: Tag },
                                                  { label: "卖点海报", req: "选填", icon: FileText },
                                                  { label: "权益展示", req: "选填", icon: Gift },
                                                  { label: "横版Banner", req: "选填", icon: LayoutDashboard }
                                              ].map((item, idx) => (
                                                  <div key={idx} className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer transition-all relative group overflow-hidden ${item.active ? 'border-dashed border-gray-300 hover:border-[#CCFF00] bg-gray-50' : 'border-dashed border-gray-200 hover:border-gray-400 bg-white'}`}>
                                                      <div className={`p-2 rounded-full mb-1 transition-colors ${item.active ? 'bg-white shadow-sm group-hover:scale-110' : 'bg-gray-50 text-gray-300 group-hover:text-gray-500'}`}>
                                                          {item.active ? <Upload className="w-4 h-4 text-gray-600" /> : <Plus className="w-4 h-4" />}
                                                      </div>
                                                      <span className={`text-[10px] font-medium ${item.active ? 'text-gray-800' : 'text-gray-400'}`}>{item.label}</span>
                                                      <span className="text-[9px] text-gray-300 mt-0.5 scale-90">{item.req}</span>
                                                      {idx === 0 && <div className="absolute top-0 left-0 bg-[#CCFF00] text-black text-[8px] font-bold px-1.5 py-0.5 rounded-br">HOT</div>}
                                                  </div>
                                              ))}
                                          </div>
                                      </div>

                                      {/* Section 3: Scene Images */}
                                      <div>
                                          <div className="flex items-center justify-between mb-3">
                                              <h4 className="text-xs font-bold flex items-center gap-2 text-gray-800">
                                                  <div className="w-1 h-3 bg-purple-500 rounded-full"></div>
                                                  场景实拍
                                                  <span className="text-[10px] text-gray-400 font-normal bg-gray-50 px-1.5 py-0.5 rounded">2-4张 • 真实感 • 生活化</span>
                                              </h4>
                                              <button className="text-[10px] text-purple-600 hover:bg-purple-50 px-2 py-1 rounded transition-colors flex items-center gap-1">
                                                  <Wand2 className="w-3 h-3" /> AI 场景融合
                                              </button>
                                          </div>
                                          <div className="grid grid-cols-5 gap-3">
                                              {[
                                                  { label: "核心场景", req: "必填", icon: Home, active: true },
                                                  { label: "搭配展示", req: "必填", icon: Layers },
                                                  { label: "氛围特写", req: "选填", icon: Sun },
                                                  { label: "实拍图", req: "选填", icon: Camera },
                                                  { label: "用户买家秀", req: "选填", icon: Users }
                                              ].map((item, idx) => (
                                                  <div key={idx} className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer transition-all relative group overflow-hidden ${item.active ? 'border-dashed border-gray-300 hover:border-purple-500 bg-purple-50/10' : 'border-dashed border-gray-200 hover:border-gray-400 bg-white'}`}>
                                                      <div className={`p-2 rounded-full mb-1 transition-colors ${item.active ? 'bg-white shadow-sm group-hover:scale-110' : 'bg-gray-50 text-gray-300 group-hover:text-gray-500'}`}>
                                                          {item.active ? <ImageIcon className="w-4 h-4 text-purple-500" /> : <Plus className="w-4 h-4" />}
                                                      </div>
                                                      <span className={`text-[10px] font-medium ${item.active ? 'text-gray-800' : 'text-gray-400'}`}>{item.label}</span>
                                                      <span className="text-[9px] text-gray-300 mt-0.5 scale-90">{item.req}</span>
                                                  </div>
                                              ))}
                                          </div>
                                      </div>
                                  </div>

                                  {/* Section 3: Video Matrix */}
                                  <div>
                                      <div className="flex items-center justify-between mb-3">
                                          <h4 className="text-xs font-bold flex items-center gap-2 text-gray-800">
                                              <div className="w-1 h-3 bg-blue-500 rounded-full"></div>
                                              短视频矩阵
                                              <span className="text-[10px] text-gray-400 font-normal bg-gray-50 px-1.5 py-0.5 rounded">4-6条 • 15-60s • 竖屏最佳</span>
                                          </h4>
                                          <button className="text-[10px] text-blue-600 hover:bg-blue-50 px-2 py-1 rounded transition-colors flex items-center gap-1">
                                              <Film className="w-3 h-3" /> AI 脚本库
                                          </button>
                                      </div>
                                      <div className="grid grid-cols-6 gap-2">
                                          {[
                                              { label: "主宣传片", desc: "核心卖点", req: "必填" },
                                              { label: "功能演示", desc: "操作细节", req: "必填" },
                                              { label: "开箱视频", desc: "包装/配件", req: "必填" },
                                              { label: "使用教程", desc: "步骤指引", req: "必填" },
                                              { label: "达人推荐", desc: "口碑背书", req: "选填" },
                                              { label: "生产实拍", desc: "工厂溯源", req: "选填" }
                                          ].map((item, idx) => (
                                              <div key={idx} className="aspect-[3/4] bg-slate-50 rounded-lg border border-dashed border-slate-200 hover:border-blue-400 hover:bg-blue-50 hover:shadow-md transition-all cursor-pointer flex flex-col items-center justify-center group relative overflow-hidden">
                                                  <div className="w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center mb-1 group-hover:text-blue-500 transition-colors">
                                                      <Video className="w-3 h-3 text-slate-400" />
                                                  </div>
                                                  <span className="text-[9px] font-bold text-slate-700">{item.label}</span>
                                                  <span className="text-[8px] text-slate-400 scale-90">{item.desc}</span>
                                                  {idx < 4 && <div className="absolute top-1 right-1 w-1 h-1 bg-red-500 rounded-full"></div>}
                                                  
                                                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                      <Plus className="w-4 h-4 text-white" />
                                                  </div>
                                              </div>
                                          ))}
                                      </div>
                                  </div>
                               </div>
                            </div>

                            {/* 4. Basic Info Form */}
                            <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm relative group/card">
                               <div className="flex items-center justify-between mb-4">
                                  <h3 className="text-sm font-bold flex items-center gap-2">
                                     <FileText className="w-4 h-4 text-black" />
                                     基础属性
                                  </h3>
                                  <button 
                                    onClick={() => toast.success("AI 正在分析图片与视频内容...")}
                                    className="text-[10px] bg-black text-[#CCFF00] px-2.5 py-1 rounded-md font-bold hover:bg-gray-800 transition-colors flex items-center gap-1.5 opacity-0 group-hover/card:opacity-100 translate-x-2 group-hover/card:translate-x-0 transition-all duration-300"
                                  >
                                     <Sparkles className="w-3 h-3" />
                                     AI 智能完善
                                  </button>
                               </div>
                               
                               <div className="space-y-4">
                                  {/* Title */}
                                  <div className="group/field">
                                     <div className="flex items-center justify-between mb-1.5">
                                        <label className="text-xs font-bold text-gray-700">商品标题 <span className="text-red-500">*</span></label>
                                        <button className="text-[10px] text-gray-400 hover:text-black flex items-center gap-1 opacity-0 group-hover/field:opacity-100 transition-all">
                                           <Wand2 className="w-3 h-3" /> 优化标题
                                        </button>
                                     </div>
                                     <input 
                                        type="text" 
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:border-black focus:ring-0 transition-all font-medium"
                                        placeholder="输入商品标题（建议30字以内）"
                                     />
                                  </div>

                                  {/* AI Category & Type */}
                                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between group/cat">
                                      <div className="flex items-center gap-3">
                                          <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                                              <Layers className="w-4 h-4 text-black" />
                                          </div>
                                          <div>
                                              <div className="text-[10px] text-gray-400 font-medium mb-0.5">AI 推荐类目</div>
                                              <div className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                                                  服饰内衣 <ChevronRight className="w-3 h-3 text-gray-400" /> 女装 <ChevronRight className="w-3 h-3 text-gray-400" /> 连衣裙
                                              </div>
                                          </div>
                                      </div>
                                      <button className="text-[10px] bg-white border border-gray-200 px-2 py-1 rounded hover:border-black transition-colors opacity-0 group-hover/cat:opacity-100">
                                          修改
                                      </button>
                                  </div>
                                  
                                  {/* Detailed Attributes Grid - Expanded for Product Card Info */}
                                  <div className="grid grid-cols-2 gap-4">
                                      <div className="group/field">
                                         <label className="text-xs font-bold text-gray-700 block mb-1.5">品牌 Brand</label>
                                         <div className="relative">
                                            <input 
                                               type="text" 
                                               className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 transition-all"
                                               placeholder="输入或选择品牌"
                                            />
                                         </div>
                                      </div>
                                      <div className="group/field">
                                         <label className="text-xs font-bold text-gray-700 block mb-1.5">商品条形码</label>
                                         <div className="relative">
                                            <input 
                                               type="text" 
                                               className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 transition-all"
                                               placeholder="扫描或输入69开头的编码"
                                            />
                                            <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover/field:opacity-100 transition-opacity">
                                                <Camera className="w-3 h-3 text-gray-400 hover:text-black cursor-pointer" />
                                            </div>
                                         </div>
                                      </div>

                                      <div className="group/field">
                                         <label className="text-xs font-bold text-gray-700 block mb-1.5">规格型号</label>
                                         <input 
                                            type="text" 
                                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 transition-all"
                                            placeholder="如：500ml / 红色"
                                         />
                                      </div>
                                      <div className="group/field">
                                         <label className="text-xs font-bold text-gray-700 block mb-1.5">计量单位</label>
                                         <input 
                                            type="text" 
                                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 transition-all"
                                            placeholder="如：件、双、台"
                                         />
                                      </div>

                                      <div className="group/field">
                                         <label className="text-xs font-bold text-gray-700 block mb-1.5">材质成分</label>
                                         <input 
                                            type="text" 
                                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 transition-all"
                                            placeholder="如：100% 棉"
                                         />
                                      </div>
                                      <div className="group/field">
                                         <label className="text-xs font-bold text-gray-700 block mb-1.5">物流重量 (kg)</label>
                                         <input 
                                            type="number" 
                                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 transition-all"
                                            placeholder="0.00"
                                         />
                                      </div>

                                      <div className="group/field">
                                         <label className="text-xs font-bold text-gray-700 block mb-1.5">产地/发货地</label>
                                         <input 
                                            type="text" 
                                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 transition-all"
                                            placeholder="如：浙江杭州"
                                         />
                                      </div>
                                      <div className="group/field">
                                         <label className="text-xs font-bold text-gray-700 block mb-1.5">商品编码 (SPU)</label>
                                         <input 
                                            type="text" 
                                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 transition-all"
                                            placeholder="商家内部编码"
                                         />
                                      </div>
                                      <div className="group/field">
                                         <label className="text-xs font-bold text-gray-700 block mb-1.5">平台商品 ID</label>
                                         <div className="relative group/copy">
                                            <input 
                                               type="text" 
                                               value="P-88291023" 
                                               readOnly
                                               className="w-full px-3 py-2 bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-500 font-mono focus:outline-none select-all"
                                            />
                                            <button 
                                                onClick={() => toast.success("已复制商品 ID")}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] bg-white border border-gray-200 px-1.5 py-0.5 rounded text-gray-500 hover:text-black hover:border-black transition-colors opacity-0 group-hover/copy:opacity-100"
                                            >
                                                复制
                                            </button>
                                         </div>
                                      </div>
                                  </div>

                                  {/* Description */}
                                  <div className="group/field">
                                     <div className="flex items-center justify-between mb-1.5">
                                        <label className="text-xs font-bold text-gray-700">推荐语 / 卖点</label>
                                        <button className="text-[10px] text-gray-400 hover:text-black flex items-center gap-1 opacity-0 group-hover/field:opacity-100 transition-all">
                                           <Wand2 className="w-3 h-3" /> 提炼卖点
                                        </button>
                                     </div>
                                     <textarea 
                                        value={formData.description}
                                        onChange={e => setFormData({...formData, description: e.target.value})}
                                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:border-black focus:ring-0 transition-all resize-none h-24 leading-relaxed custom-scrollbar"
                                        placeholder="输入商品推荐语..."
                                     />
                                  </div>
                                  
                                  {/* Listing Settings */}
                                  <div className="group/field">
                                      <label className="text-xs font-bold text-gray-700 block mb-2">上架设置</label>
                                      <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-lg border border-gray-200">
                                          {['立即上架', '定时上架', '放入仓库'].map((s, i) => (
                                              <label key={s} className="flex items-center gap-2 cursor-pointer hover:text-black text-gray-600 transition-colors">
                                                  <input type="radio" name="status" defaultChecked={i===0} className="accent-black w-3.5 h-3.5 cursor-pointer" />
                                                  <span className="text-xs font-medium">{s}</span>
                                              </label>
                                          ))}
                                      </div>
                                  </div>

                                  {/* Service Tags & Shipping */}
                                  <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-4">
                                     <div>
                                         <label className="text-xs font-bold text-gray-700 block mb-2">服务保障</label>
                                         <div className="flex flex-wrap gap-2">
                                             {['七天无理由', '极速退款', '��费险'].map(s => (
                                                 <div key={s} className="flex items-center gap-1 cursor-pointer group/check">
                                                     <div className="w-3 h-3 rounded border border-gray-300 flex items-center justify-center group-hover/check:border-black bg-white">
                                                         <Check className="w-2 h-2 text-black opacity-0 group-hover/check:opacity-100 transition-opacity" />
                                                     </div>
                                                     <span className="text-[10px] text-gray-600 group-hover/check:text-gray-900">{s}</span>
                                                 </div>
                                             ))}
                                         </div>
                                     </div>
                                      <div>
                                         <label className="text-xs font-bold text-gray-700 block mb-2">运费设置</label>
                                         <select className="w-full px-2 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black outline-none appearance-none cursor-pointer">
                                             <option>全国包邮 (默认)</option>
                                             <option>按重量计费</option>
                                             <option>顺丰到付</option>
                                         </select>
                                     </div>
                                  </div>
                               </div>
                            </div>
                         </motion.div>
                      )}

                      {/* TAB 2: ASSETS MODULE */}
                      {activeTab === 'assets' && (
                         <motion.div 
                            key="assets"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-4 max-w-4xl mx-auto"
                         >
                            <div className="bg-black text-white p-6 rounded-2xl relative overflow-hidden">
                               <div className="absolute top-0 right-0 w-64 h-64 bg-[#CCFF00] rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
                               <h2 className="text-xl font-bold mb-2 relative z-10">AI 素材工场</h2>
                               <p className="text-gray-400 text-sm relative z-10 max-w-lg">
                                  利用生成式 AI 创建高转化的商品主图与短视频。支持文生图、图生图及智能视频剪辑。
                               </p>
                            </div>

                            {/* Video Generation Tool (Preserved) */}
                            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                               <div className="flex items-center justify-between mb-4">
                                  <h3 className="text-sm font-bold flex items-center gap-2">
                                     <Film className="w-4 h-4 text-black" />
                                     短视频智能合成
                                  </h3>
                                  <span className="bg-black text-[#CCFF00] px-2 py-0.5 rounded text-[10px] font-bold">AI Agent</span>
                               </div>
                               
                               <div className="grid grid-cols-2 gap-4">
                                  {/* Scene Selection - Updated with "Video Content Planning Scheme" */}
                                  <div>
                                      <div className="flex items-center justify-between mb-2">
                                         <label className="text-[10px] font-bold text-gray-500 uppercase">视频内容策划方案选择</label>
                                         <button className="text-[9px] text-black hover:underline">查看更多</button>
                                      </div>
                                      <div className="grid grid-cols-2 gap-2">
                                         <div className="border-2 border-black bg-gray-50 p-2.5 rounded-lg cursor-pointer shadow-sm relative overflow-hidden group/item">
                                            <div className="flex items-center gap-1.5 mb-1">
                                               <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
                                               <div className="text-[11px] font-bold text-black">全链路转化</div>
                                            </div>
                                            <div className="text-[9px] text-gray-600 leading-snug">痛点引入 + 核心卖点 + 信任背书 + 促销逼单</div>
                                            <div className="absolute top-1 right-1">
                                               <CheckCircle className="w-3.5 h-3.5 text-black" />
                                            </div>
                                            <div className="mt-1.5 flex gap-1">
                                               <span className="text-[8px] bg-white px-1 rounded text-gray-700 border border-gray-200">真人实拍</span>
                                               <span className="text-[8px] bg-white px-1 rounded text-gray-700 border border-gray-200">快节奏</span>
                                            </div>
                                         </div>
                                         <div className="border border-gray-100 bg-gray-50 p-2.5 rounded-lg cursor-pointer hover:border-black hover:bg-white transition-all group/item">
                                            <div className="flex items-center gap-1.5 mb-1">
                                               <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover/item:bg-black"></span>
                                               <div className="text-[11px] font-bold text-gray-700 group-hover/item:text-black">暴力种草</div>
                                            </div>
                                            <div className="text-[9px] text-gray-400 leading-snug group-hover/item:text-gray-500">高光时刻混剪 + 快节奏BGM + 达人推荐</div>
                                            <div className="mt-1.5 flex gap-1 opacity-50 group-hover/item:opacity-100 transition-opacity">
                                               <span className="text-[8px] bg-white px-1 rounded text-gray-500 border border-gray-200">混剪风</span>
                                            </div>
                                         </div>
                                      </div>
                                  </div>
                                  
                                  {/* Options */}
                                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                                      <div className="mb-3">
                                         <label className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 block">视频时长</label>
                                         <div className="flex bg-white rounded-md border border-gray-200 p-0.5">
                                            {['15s', '30s', '45s'].map((t, i) => (
                                               <button key={t} className={`flex-1 text-[10px] py-1 rounded transition-all ${i===1 ? 'bg-black text-[#CCFF00] font-bold' : 'text-gray-400 hover:text-gray-600'}`}>{t}</button>
                                            ))}
                                         </div>
                                      </div>
                                      <button className="w-full bg-black text-[#CCFF00] py-2 rounded-lg text-xs font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                                         <Wand2 className="w-3.5 h-3.5" />
                                         开始合成视频
                                      </button>
                                  </div>
                               </div>
                            </div>

                            {/* Image Generator Tool */}
                            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                               <h3 className="text-sm font-bold flex items-center gap-2 mb-4">
                                  <ImageIcon className="w-4 h-4 text-black" />
                                  AI 绘图工作室
                               </h3>
                               <div className="space-y-4">
                                   <textarea 
                                      className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs focus:outline-none focus:border-black h-24 resize-none"
                                      placeholder="描述您想要的图片效果，例如：极简风格，白色背景，柔和光照..."
                                      defaultValue="保持现有商品主体，生成高品质电商展示图，背景干净，光线自然。"
                                   />
                                   <button 
                                      onClick={handleGenerateImages} 
                                      disabled={isGeneratingImages}
                                      className="w-full bg-black text-[#CCFF00] py-2.5 rounded-lg font-bold text-xs hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                                   >
                                      {isGeneratingImages ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                                      {isGeneratingImages ? '正在生成...' : '生成商品图'}
                                   </button>
                               </div>
                            </div>
                         </motion.div>
                      )}

                      {/* TAB 3: MARKETING */}
                      {activeTab === 'marketing' && (
                         <motion.div 
                            key="marketing" 
                            initial={{ opacity: 0, y: 10 }} 
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-4 max-w-4xl mx-auto"
                         >
                            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm text-center py-12">
                               <Target className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                               <h3 className="text-gray-900 font-bold mb-2">营销计划模块</h3>
                               <p className="text-gray-500 text-xs">AI 将在此处生成详细的推广方案与人群定向策略。</p>
                            </div>
                         </motion.div>
                      )}

                      {/* TAB 4: PRICING */}
                      {activeTab === 'pricing' && (
                         <motion.div 
                            key="pricing" 
                            initial={{ opacity: 0, y: 10 }} 
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-4 max-w-4xl mx-auto"
                         >
                            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                               <h3 className="text-xs font-bold text-gray-900 mb-4 flex items-center gap-1.5">
                                  <DollarSign className="w-3.5 h-3.5 text-black" /> 价格与库存
                               </h3>
                               <div className="grid grid-cols-2 gap-4 mb-4">
                                  <div>
                                     <label className="block text-xs font-bold text-gray-500 mb-1.5">供应成本价</label>
                                     <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold">¥</span>
                                        <input type="text" value={formData.costPrice} readOnly className="w-full pl-8 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg font-mono font-bold text-gray-900 text-sm" />
                                     </div>
                                  </div>
                                  <div>
                                     <label className="block text-xs font-bold text-gray-500 mb-1.5">建议零售价</label>
                                     <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold">¥</span>
                                        <input type="text" value={formData.retailPrice} readOnly className="w-full pl-8 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg font-mono font-bold text-gray-900 text-sm" />
                                     </div>
                                  </div>
                               </div>
                               
                               <div className="p-3 bg-[#CCFF00]/10 rounded-lg border border-[#CCFF00]/20 flex items-start gap-3">
                                  <Sparkles className="w-4 h-4 text-black mt-0.5" />
                                  <div>
                                     <div className="font-bold text-black text-xs mb-0.5">{formData.strategy}</div>
                                     <p className="text-[10px] text-gray-600 leading-relaxed">AI 根据全网竞品数据分析，建议采用高��溢价策略，预计利润率提升 15%</p>
                                  </div>
                               </div>
                            </div>
                         </motion.div>
                      )}
                   </AnimatePresence>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function StepIndicator({ step, currentStep, label }: { step: number, currentStep: number, label: string }) {
  const isCompleted = currentStep > step;
  const isActive = currentStep === step;

  return (
    <div className="flex items-center gap-2">
      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
        isCompleted ? 'bg-green-500 text-white' : 
        isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 ring-2 ring-blue-100' : 
        'bg-gray-100 text-gray-400'
      }`}>
        {isCompleted ? <Check className="w-3.5 h-3.5" /> : step}
      </div>
      <span className={`text-xs font-bold transition-colors ${
        isActive ? 'text-gray-900' : 
        isCompleted ? 'text-gray-900' : 'text-gray-400'
      }`}>
        {label}
      </span>
    </div>
  );
}

function MobilePreview({ formData, device = 'iphone-16-pro-max' }: { formData: any, device?: string }) {
  const isMax = device === 'iphone-16-pro-max';
  
  // iPhone 16 Pro Max dimensions
  const dimensions = isMax 
    ? { w: 'w-[400px]', h: 'h-[866px]', r: 'rounded-[50px]', notch: 'w-[120px]', notchH: 'h-[35px]' }
    : { w: 'w-[360px]', h: 'h-[780px]', r: 'rounded-[40px]', notch: 'w-[100px]', notchH: 'h-[30px]' };

  // Supply Center Parameters (Mocked for synchronization demonstration)
  const supplyParams = {
      brand: '同仁堂',
      origin: '安徽亳州',
      unit: '盒',
      stock: '999+',
      sales: '3.2w',
      services: ['一件代发', '极速退款', '运险'],
      source: '极客优品供应链'
  };

  return (
    <div className={`${dimensions.w} ${dimensions.h} bg-black ${dimensions.r} border-[10px] border-[#1a1a1a] shadow-2xl overflow-hidden relative select-none transition-all duration-500 ring-4 ring-gray-900/20`}>
      {/* Dynamic Island / Notch */}
      <div className={`absolute top-3 left-1/2 -translate-x-1/2 ${dimensions.notch} ${dimensions.notchH} bg-black rounded-full z-[60]`}></div>
      
      {/* Screen Content */}
      <div className="w-full h-full bg-[#f8f8f8] overflow-y-auto hide-scrollbar text-gray-900 font-sans flex flex-col relative">
        
        {/* WeChat Mini Program Header */}
        <div className="absolute top-0 left-0 right-0 z-50 pointer-events-none">
            {/* Status Bar */}
            <div className="h-14 px-7 pt-4 flex items-start justify-between text-black font-medium text-[15px]">
                 <span className="font-semibold tracking-wide">9:41</span>
                 <div className="flex gap-1.5 items-center opacity-90">
                    <div className="flex items-end gap-[1px]">
                        <div className="w-1 h-1.5 bg-black rounded-[1px]"></div>
                        <div className="w-1 h-2 bg-black rounded-[1px]"></div>
                        <div className="w-1 h-2.5 bg-black rounded-[1px]"></div>
                        <div className="w-1 h-3 bg-black rounded-[1px]"></div>
                    </div>
                    <div className="w-6 h-3 border border-gray-900/30 rounded-[3px] relative ml-1">
                        <div className="absolute inset-0.5 bg-black rounded-[1px] w-4/5"></div>
                        <div className="absolute top-1 -right-0.5 w-0.5 h-1 bg-gray-900/30 rounded-r-[1px]"></div>
                    </div>
                 </div>
            </div>

            {/* Navigation Bar */}
            <div className="h-11 flex items-center justify-between px-3 mt-1 pointer-events-auto">
                 <div className="w-8 h-8 flex items-center justify-center -ml-1">
                     <ChevronLeft className="w-6 h-6 text-gray-900" />
                 </div>
                 
                 {/* Capsule Button */}
                 <div className="h-8 bg-white/80 backdrop-blur-md rounded-full flex items-center px-3 border border-gray-200/60 shadow-sm ml-auto mr-4">
                     <div className="flex gap-[3px]">
                        <div className="w-1 h-1 bg-black rounded-full"></div>
                        <div className="w-1.5 h-1 bg-black rounded-full"></div>
                        <div className="w-1 h-1 bg-black rounded-full"></div>
                     </div>
                     <div className="w-[1px] h-4 bg-gray-300 mx-3"></div>
                     <div className="w-4 h-4 rounded-full border-2 border-gray-900 relative box-border">
                        <div className="absolute inset-[3px] bg-gray-900 rounded-full"></div>
                     </div>
                 </div>
            </div>
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto pb-24 relative">
            {/* Product Media */}
            <div className="aspect-square bg-white relative group overflow-hidden">
              {(formData as any).activeMediaType === 'video' && (formData as any).productVideo ? (
                 <div className="w-full h-full bg-black relative">
                    <video 
                       src={(formData as any).productVideo}
                       className="w-full h-full object-cover"
                       autoPlay
                       loop
                       muted
                       playsInline
                    />
                    {/* Video Controls Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 z-20">
                        <div className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
                            <div className="h-full w-1/3 bg-[#CCFF00] rounded-full shadow-[0_0_10px_rgba(204,255,0,0.5)]"></div>
                        </div>
                        <span className="text-[10px] text-white font-mono opacity-90">00:12</span>
                    </div>
                 </div>
              ) : (formData as any).productImage ? (
                 <motion.img 
                    key={(formData as any).productImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    src={(formData as any).productImage} 
                    className="w-full h-full object-cover" 
                 />
              ) : (
                 <div className="w-full h-full flex items-center justify-center text-gray-300 bg-gray-100">
                   <div className="flex flex-col items-center gap-2">
                     <ImageIcon className="w-10 h-10 opacity-30" />
                     <span className="text-sm font-medium opacity-50">等待上传素材</span>
                   </div>
                 </div>
              )}
              {/* Pagination Indicator */}
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-[#CCFF00] text-[10px] px-3 py-1 rounded-full font-bold tracking-wide z-20 border border-[#CCFF00]/20">
                1 / 5
              </div>
            </div>

            {/* Product Info Card */}
            <div className="bg-white p-5 pb-6 mb-2 rounded-b-[2rem] shadow-sm relative z-10 -mt-4 pt-6">
                 {/* Price Row */}
                 <div className="flex items-end justify-between mb-3">
                    <div className="flex items-baseline gap-1 font-bold text-black">
                       <span className="text-sm font-medium">¥</span>
                       <span className="text-[32px] font-din tracking-tight leading-none">{formData.retailPrice || '0.00'}</span>
                    </div>
                    <span className="text-[11px] text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded-full flex items-center gap-1">
                       <TrendingUp className="w-3 h-3 text-black" />
                       已售 {supplyParams.sales}
                    </span>
                 </div>
                 
                 {/* Title & Badge */}
                 <h1 className="text-[17px] font-bold text-black leading-[1.5] mb-3">
                    <span className="align-middle bg-black text-[#CCFF00] text-[9px] px-1.5 py-0.5 rounded mr-1.5 font-bold inline-block relative -top-0.5 shadow-sm">
                        {supplyParams.source}
                    </span>
                    {formData.name || '等待 AI 从知识库提取商品标题...'}
                 </h1>

                 {/* Service Tags */}
                 <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4">
                     {supplyParams.services.map((tag, i) => (
                        <div key={i} className="flex items-center gap-1 text-[11px] text-gray-500">
                            <CheckCircle className="w-3 h-3 text-black fill-[#CCFF00]" />
                            <span className="font-medium">{tag}</span>
                        </div>
                     ))}
                 </div>

                 {/* Feature Tags */}
                 <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] font-bold bg-[#CCFF00] text-black px-2 py-1 rounded flex items-center gap-1 shadow-sm shadow-[#CCFF00]/20">
                        <Sparkles className="w-3 h-3" />
                        AI 严选
                    </span>
                    {(formData.compliance || []).map((tag:string, i:number) => (
                      <span key={i} className="text-[10px] font-medium bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-100">
                         {tag}
                      </span>
                    ))}
                 </div>
            </div>

            {/* Specs / Selection */}
            <div className="bg-white p-4 mx-3 rounded-2xl mb-3 flex items-center justify-between shadow-sm">
                 <div className="flex gap-3 text-sm font-medium">
                    <span className="text-gray-400">规格</span>
                    <span className="text-black">默认规格, 1件</span>
                 </div>
                 <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>

            {/* Product Parameters */}
            <div className="bg-white p-4 mx-3 rounded-2xl mb-3 shadow-sm">
                 <div className="flex items-center justify-between mb-3 border-b border-gray-50 pb-2">
                    <h3 className="text-[13px] font-bold text-black flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-[#CCFF00] fill-black" />
                        参数信息
                    </h3>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
                 </div>
                 <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                     <div className="flex items-center gap-3 text-[11px]">
                         <span className="text-gray-400 min-w-[3em]">品牌</span>
                         <span className="text-gray-900 font-bold truncate">{supplyParams.brand}</span>
                     </div>
                     <div className="flex items-center gap-3 text-[11px]">
                         <span className="text-gray-400 min-w-[3em]">产地</span>
                         <span className="text-gray-900 font-bold truncate">{supplyParams.origin}</span>
                     </div>
                     <div className="flex items-center gap-3 text-[11px]">
                         <span className="text-gray-400 min-w-[3em]">单位</span>
                         <span className="text-gray-900 font-bold truncate">{supplyParams.unit}</span>
                     </div>
                     <div className="flex items-center gap-3 text-[11px]">
                         <span className="text-gray-400 min-w-[3em]">库存</span>
                         <span className="text-gray-900 font-bold truncate">{supplyParams.stock}</span>
                     </div>
                 </div>
            </div>

            {/* Details Section */}
            <div className="bg-white p-5 mx-3 rounded-2xl min-h-[400px] shadow-sm mb-6 pb-10">
                 <div className="flex items-center gap-2 mb-5">
                    <div className="w-1.5 h-5 bg-[#CCFF00] rounded-full"></div>
                    <h2 className="text-[16px] font-bold text-black">商品详情</h2>
                 </div>
                 <div className="text-[13px] text-gray-600 leading-loose text-justify">
                    {formData.description || (
                        <div className="space-y-4 opacity-50">
                           <div className="h-3 bg-gray-100 rounded w-full"></div>
                           <div className="h-3 bg-gray-100 rounded w-full"></div>
                           <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                           <div className="aspect-video bg-gray-50 rounded-lg mt-4 flex items-center justify-center text-gray-300 text-xs border border-dashed border-gray-200">
                              AI 生成详情图预览
                           </div>
                        </div>
                    )}
                 </div>
            </div>
        </div>

        {/* Bottom Action Bar (Black & Yellow-Green Theme) */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 pb-8 z-30 flex items-center gap-4 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
            {/* Action Icons */}
            <div className="flex gap-6 px-1">
                <div className="flex flex-col items-center gap-0.5 text-black">
                    <Store className="w-5 h-5" />
                    <span className="text-[10px] font-medium">店铺</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-black relative">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-[10px] font-medium">客服</span>
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#CCFF00] rounded-full border-2 border-white"></div>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-black">
                    <ShoppingCart className="w-5 h-5" />
                    <span className="text-[10px] font-medium">购物车</span>
                </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex-1 flex gap-3 text-[13px] font-bold h-11">
                <button className="flex-1 rounded-full bg-[#111] text-white flex items-center justify-center shadow-lg shadow-black/10 active:scale-95 transition-transform hover:bg-black">
                    加入购物车
                </button>
                <button className="flex-1 rounded-full bg-[#CCFF00] text-black flex items-center justify-center shadow-lg shadow-[#CCFF00]/30 active:scale-95 transition-transform hover:bg-[#bce600]">
                    立即购买
                </button>
            </div>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[120px] h-[5px] bg-black rounded-full z-50"></div>
      </div>
    </div>
  );
}

function DeviceSimulator({ formData, device, setDevice }: { formData: any, device: string, setDevice: (d: string) => void }) {
  const [scale, setScale] = useState(0.85);
  
  return (
    <div className="flex-1 flex flex-col relative overflow-hidden h-full">
       {/* Toolbar */}
       <div className="absolute top-4 left-0 right-0 px-4 z-20 flex justify-between items-start pointer-events-none">
          <div className="bg-white/90 backdrop-blur shadow-sm border border-gray-200 rounded-lg p-1 pointer-events-auto flex flex-col gap-1">
             <button 
               onClick={() => setDevice('iphone-16-pro-max')}
               className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors text-left flex items-center gap-2 ${device === 'iphone-16-pro-max' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
             >
               <Smartphone className="w-3 h-3" />
               iPhone 16 Pro Max
             </button>
             <button 
               onClick={() => setDevice('iphone-14-pro')}
               className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors text-left flex items-center gap-2 ${device === 'iphone-14-pro' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
             >
               <Smartphone className="w-3 h-3" />
               iPhone 14 Pro
             </button>
          </div>

          <div className="bg-white/90 backdrop-blur shadow-sm border border-gray-200 rounded-lg p-1 pointer-events-auto flex flex-col items-center gap-1">
             <button onClick={() => setScale(s => Math.min(1.5, s + 0.1))} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-md text-gray-600 transition-colors">
                <Plus className="w-4 h-4" />
             </button>
             <div className="text-[9px] font-mono text-gray-400">{Math.round(scale * 100)}%</div>
             <button onClick={() => setScale(s => Math.max(0.5, s - 0.1))} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-md text-gray-600 transition-colors">
                <span className="text-sm font-bold">-</span>
             </button>
          </div>
       </div>

       {/* Viewport */}
       <div className="flex-1 flex items-center justify-center overflow-auto custom-scrollbar p-8">
         <div style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }} className="transition-transform duration-200">
           <MobilePreview formData={formData} device={device} />
         </div>
       </div>
    </div>
  );
}