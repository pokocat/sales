import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  Upload,
  Zap,
  Plus,
  FileText,
  Image as ImageIcon,
  Video,
  CheckCircle,
  Sparkles,
  Save,
  Brain,
  Package,
  DollarSign,
  Target,
  Camera,
  Search,
  Check,
  ChevronRight,
  Film,
  Eye,
  X,
  Users,
  Bot,
  BarChart,
  Store,
  NotebookPen,
  Mic2,
  CirclePlay,
  RefreshCw,
  Clock3,
  ShieldCheck
} from 'lucide-react';

interface MiniSelfUploadProps {
  onBack: () => void;
}

const SALES_CHANNELS = [
  { id: 'douyin', name: '抖音商城', note: '内容电商 · 强卖点与短视频' },
  { id: 'kuaishou', name: '快手小店', note: '信任成交 · 场景与口碑' },
  { id: 'wechat', name: '微信小店', note: '私域成交 · 简洁详情与分享' },
  { id: 'taobao', name: '淘宝', note: '搜索货架 · 属性与长图详情' },
  { id: 'jd', name: '京东', note: '品质货架 · 参数与服务保障' }
];

export function MiniSelfUpload({ onBack }: MiniSelfUploadProps) {
  const [activeTab, setActiveTab] = useState('basic');
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const [contentFiles, setContentFiles] = useState<any[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [marketingConfigured, setMarketingConfigured] = useState(false);
  const [contentSubTab, setContentSubTab] = useState('base');
  const [promoSubTab, setPromoSubTab] = useState('private');
  const [detailGenerated, setDetailGenerated] = useState(false);
  const [channelVersions, setChannelVersions] = useState<string[]>([]);
  const [privateOutputs, setPrivateOutputs] = useState<string[]>([]);
  const [videoScripts, setVideoScripts] = useState<string[]>([]);
  const [liveScripts, setLiveScripts] = useState<string[]>([]);
  const [knowledgeOptimized, setKnowledgeOptimized] = useState(false);
  const [knowledgeConfirmed, setKnowledgeConfirmed] = useState(false);
  const [showKnowledgeDetail, setShowKnowledgeDetail] = useState(false);
  const [showKnowledgeTree, setShowKnowledgeTree] = useState(false);
  const [showAiOptimizeChat, setShowAiOptimizeChat] = useState(false);
  const [showSkuMatchResults, setShowSkuMatchResults] = useState(false);
  const [skuSearchQuery, setSkuSearchQuery] = useState('');
  const [aiOptimizePrompt, setAiOptimizePrompt] = useState('');
  const [expandedKnowledgeFolders, setExpandedKnowledgeFolders] = useState<string[]>(['01 商品基础资料']);
  const [selectedKnowledgePath, setSelectedKnowledgePath] = useState('01 商品基础资料 / 商品说明 / 包装图');
  const [selectedKnowledgeFile, setSelectedKnowledgeFile] = useState<any | null>(null);
  const [showDuplicateReview, setShowDuplicateReview] = useState(false);
  const [activeKnowledgeIssue, setActiveKnowledgeIssue] = useState<string | null>(null);
  const [resolvedKnowledgeIssues, setResolvedKnowledgeIssues] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: '食品饮料 > 保健品',
    productType: 'normal',
    barcode: '',
    specs: '',
    unit: '',
    material: '',
    weight: '',
    origin: '',
    spu: '',
    stockQty: '',
    minOrderQty: '',
    deliveryTime: '48h',
    description: '',
    costPrice: '',
    retailPrice: '',
    supplyStatus: 'available',
    availableDate: '',
    shippingType: 'free',
    services: [] as string[]
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map(file => ({
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
        type: file.type.includes('image') ? 'image' : file.type.includes('pdf') ? 'pdf' : 'doc'
      }));
      setUploadedFiles([...uploadedFiles, ...newFiles]);
      setKnowledgeOptimized(false);
      setKnowledgeConfirmed(false);
      setResolvedKnowledgeIssues([]);
      toast.success(`已添加 ${newFiles.length} 个文件`);
    }
  };

  const handleContentFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map(file => ({
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
        type: file.type.includes('video') ? 'video' : 'image'
      }));
      setContentFiles(prev => [...prev, ...newFiles]);
      toast.success(`已添加 ${newFiles.length} 个商品内容文件`);
    }
  };

  const toggleGeneratedItem = (
    id: string,
    values: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    successMessage: string
  ) => {
    if (values.includes(id)) {
      toast.message('已打开内容编辑');
      return;
    }
    setter([...values, id]);
    toast.success(successMessage);
  };

  const startAnalysis = () => {
    if (uploadedFiles.length === 0) {
      toast.error('请先上传商品资料');
      return;
    }
    
    setAnalyzing(true);
    setKnowledgeConfirmed(false);
    setResolvedKnowledgeIssues([]);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setAnalysisProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        setAnalyzing(false);
        setTimeout(() => {
          setKnowledgeOptimized(true);
          setFormData({
            ...formData,
            name: '深海鱼油软胶囊 Omega-3',
            brand: '健康之星',
            description: '高纯度深海鱼油，富含EPA和DHA，辅助降血脂，维护心脑血管健康',
            costPrice: '85',
            retailPrice: '299'
          });
          toast.success('AI 已整理资料，请确认后进入知识库');
        }, 500);
      }
    }, 50);
  };

  const confirmKnowledgeBase = () => {
    if (!knowledgeOptimized) {
      toast.error('请先整理优化资料');
      return;
    }
    if (pendingKnowledgeIssues.length > 0) {
      toast.error(`还有 ${pendingKnowledgeIssues.length} 项资料需要确认`);
      return;
    }
    setKnowledgeConfirmed(true);
    toast.success('已确认进入商品知识库');
  };

  const handleAIMatch = () => {
    const tId = toast.loading('AI 正在深度扫描素材特征...');
    setTimeout(() => {
      toast.loading('正在比对超级商品库 (1,204W+ SKU)...', { id: tId });
      setTimeout(() => {
        toast.success('匹配成功！已自动填充标准商品信息', { id: tId });
        setFormData({
          ...formData,
          name: 'Apple iPhone 15 Pro Max 256GB',
          brand: 'Apple',
          description: '航空级钛金属设计，A17 Pro 芯片，4800万像素主摄',
          retailPrice: '9999',
          costPrice: '8850'
        });
        setShowSkuMatchResults(true);
      }, 1500);
    }, 1200);
  };

  const applyStandardProduct = () => {
    setFormData({
      ...formData,
      name: 'Apple iPhone 15 Pro Max 256GB',
      brand: 'Apple',
      category: '数码家电 > 手机通讯',
      productType: 'normal',
      barcode: '6970000000015',
      specs: '256GB',
      unit: '台',
      material: '钛金属机身',
      weight: '0.22',
      origin: '中国大陆',
      description: '航空级钛金属设计，A17 Pro 芯片，4800万像素主摄',
      costPrice: '8850',
      retailPrice: '9999'
    });
    setShowSkuMatchResults(false);
    toast.success('已采用标准商品信息');
  };

  const tabs = [
    { id: 'basic', label: '基础资料', icon: FileText },
    { id: 'assets', label: '商品内容', icon: ImageIcon },
    { id: 'marketing', label: '推广内容', icon: Target },
    { id: 'pricing', label: '建议定价', icon: DollarSign }
  ];

  const activeTabIndex = tabs.findIndex(tab => tab.id === activeTab);
  const productName = formData.name || '待识别商品';
  const requiredBaseMaterialCount = Math.min(contentFiles.length, 4);
  const contentComplete = requiredBaseMaterialCount >= 4 && detailGenerated;
  const contentVersionCount = (detailGenerated ? 1 : 0) + channelVersions.length;
  const completionItems = [
    { label: '基础', done: Boolean(formData.name && formData.brand) },
    { label: '内容', done: contentComplete },
    { label: '推广', done: marketingConfigured },
    { label: '定价', done: Boolean(formData.costPrice && formData.retailPrice) }
  ];
  const completedCount = completionItems.filter(item => item.done).length;
  const completionPercent = Math.round((completedCount / completionItems.length) * 100);
  const missingLabels = completionItems.filter(item => !item.done).map(item => item.label);
  const canPreview = Boolean(formData.name && formData.brand && formData.costPrice && formData.retailPrice);
  const sourcePlatformCode = 'OPC';
  const supplierCode = 'SUP-0286';
  const ecosystemProductCode = formData.spu || 'ECO-202607-000128';
  const productDisplayCode = `${sourcePlatformCode}-${supplierCode}-${ecosystemProductCode}`;
  const knowledgeFileCount = uploadedFiles.length;
  const optimizedFileCount = knowledgeOptimized ? Math.max(knowledgeFileCount, 1) : 0;
  const knowledgeTree = [
    {
      label: '01 商品基础资料',
      count: Math.min(knowledgeFileCount, 2),
      status: knowledgeOptimized ? '已归类' : '待整理',
      children: ['商品说明 / 包装图', '规格参数 / 条码信息', '报价单 / 成本口径']
    },
    {
      label: '02 商品内容素材',
      count: knowledgeOptimized ? 2 : 0,
      status: knowledgeOptimized ? '需确认' : '待上传',
      children: ['主图与场景图', '宝贝详情结构', '平台适配版本']
    },
    {
      label: '03 推广转化素材',
      count: knowledgeOptimized ? 1 : 0,
      status: knowledgeOptimized ? '待补齐' : '待上传',
      children: ['短视频脚本', '直播话术', '快团团 / 群接龙 / 团购笔记']
    }
  ];
  const knowledgeFilesByPath: Record<string, Array<{
    id: string;
    name: string;
    size: string;
    type: string;
    status: '已优化' | '需确认' | '待补齐';
    summary: string;
    duplicateGroup?: string;
  }>> = {
    '01 商品基础资料 / 商品说明 / 包装图': [
      { id: 'file-desc-1', name: '商品说明_包装图_v1.png', size: '0.22 MB', type: '图片', status: '已优化', summary: '识别到包装正面、规格和核心卖点。' },
      { id: 'file-desc-2', name: '商品说明_包装图_重复.png', size: '0.22 MB', type: '图片', status: '需确认', summary: '与 v1 内容高度相似，建议只保留清晰度更高的一份。', duplicateGroup: 'same-desc' },
    ],
    '01 商品基础资料 / 规格参数 / 条码信息': [
      { id: 'file-spec-1', name: '规格参数表.xlsx', size: '0.08 MB', type: '表格', status: '已优化', summary: '已识别规格、计量单位、条码和商品编码。' },
    ],
    '01 商品基础资料 / 报价单 / 成本口径': [
      { id: 'file-cost-1', name: '供应商报价单_6月.pdf', size: '0.31 MB', type: 'PDF', status: '需确认', summary: '缺少运费与售后成本口径。', duplicateGroup: 'diff-cost' },
      { id: 'file-cost-2', name: '供应商报价单_7月.pdf', size: '0.34 MB', type: 'PDF', status: '需确认', summary: '报价更新为 85 元，但增加了售后成本说明。', duplicateGroup: 'diff-cost' },
    ],
    '02 商品内容素材 / 主图与场景图': [
      { id: 'file-main-1', name: '主图_白底图.png', size: '0.42 MB', type: '图片', status: '已优化', summary: '适合淘宝、京东等货架电商。' },
      { id: 'file-main-2', name: '场景图_家庭使用.png', size: '0.56 MB', type: '图片', status: '需确认', summary: '画面可用，但建议补一张细节图。' },
    ],
    '02 商品内容素材 / 宝贝详情结构': [
      { id: 'file-detail-1', name: '宝贝详情草稿.md', size: '0.03 MB', type: '文档', status: '待补齐', summary: '已生成基础结构，缺少功效证明与服务保障段落。' },
    ],
    '02 商品内容素材 / 平台适配版本': [
      { id: 'file-channel-1', name: '微信小店详情版.md', size: '0.02 MB', type: '文档', status: '待补齐', summary: '待生成抖音、快手、淘宝、京东版本。' },
    ],
    '03 推广转化素材 / 短视频脚本': [
      { id: 'file-video-1', name: '短视频脚本_痛点版.md', size: '0.01 MB', type: '脚本', status: '待补齐', summary: '已有开头钩子，缺少 15 秒转化口播。' },
    ],
    '03 推广转化素材 / 直播话术': [
      { id: 'file-live-1', name: '直播讲品话术.md', size: '0.02 MB', type: '脚本', status: '待补齐', summary: '需补充异议处理与限时福利话术。' },
    ],
    '03 推广转化素材 / 快团团 / 群接龙 / 团购笔记': [
      { id: 'file-group-1', name: '团购笔记草稿.md', size: '0.01 MB', type: '文案', status: '待补齐', summary: '可继续生成快团团标题、群接龙介绍和团购笔记。' },
    ],
  };
  const duplicateFileGroups = [
    {
      id: 'same-desc',
      title: '商品说明包装图疑似重复',
      type: 'same',
      files: ['商品说明_包装图_v1.png', '商品说明_包装图_重复.png'],
      samePart: '包装正面、规格、卖点识别结果一致。',
      diffPart: '第二份压缩更重，边缘略模糊。',
      suggestion: '建议保留商品说明_包装图_v1.png。',
    },
    {
      id: 'diff-cost',
      title: '报价单版本不一致',
      type: 'different',
      files: ['供应商报价单_6月.pdf', '供应商报价单_7月.pdf'],
      samePart: '商品、供应商、基础规格一致。',
      diffPart: '7月报价为 ¥85，6月报价为 ¥82；7月新增售后成本和运费口径。',
      suggestion: '建议以 7月报价单为主，并用 AI 合并 6月旧备注生成一份标准成本口径。',
    },
  ];
  const knowledgeIssues = [
    { title: '类目与品牌口径需确认', detail: '商品类目、品牌和标题来源不完全一致，建议提交前确认主类目。', level: '确认' },
    { title: '报价成本缺少运费口径', detail: '报价单中未识别到运费、售后成本，建议补充后再生成建议价。', level: '补充' },
    { title: '推广素材缺少详情卖点', detail: '已识别基础资料，但宝贝详情、短视频脚本和团购笔记还可继续生成。', level: '优化' }
  ];
  const pendingKnowledgeIssues = knowledgeConfirmed
    ? []
    : knowledgeIssues.filter(issue => !resolvedKnowledgeIssues.includes(issue.title));

  const openKnowledgeIssue = (issueTitle: string) => {
    setActiveKnowledgeIssue(issueTitle);
    setAiOptimizePrompt(issueTitle);
    setShowAiOptimizeChat(true);
  };

  const getKnowledgeFiles = (path: string) => knowledgeFilesByPath[path] || [];

  const openKnowledgeFile = (path: string, file: any) => {
    setSelectedKnowledgePath(path);
    setSelectedKnowledgeFile(file);
  };

  const optimizeKnowledgeFile = (path: string, file: any) => {
    setSelectedKnowledgePath(path);
    setSelectedKnowledgeFile(file);
    setActiveKnowledgeIssue(null);
    setAiOptimizePrompt(`优化文件「${file.name}」：${file.summary}`);
    setShowAiOptimizeChat(true);
  };

  const keepDuplicateFile = (fileName: string) => {
    toast.success(`已选择保留：${fileName}`);
    setShowDuplicateReview(false);
  };

  const mergeDuplicateByAi = (groupTitle: string) => {
    setAiOptimizePrompt(`对重复资料「${groupTitle}」进行 AI 合并，保留最新价格、完整成本口径和更清晰素材。`);
    setShowDuplicateReview(false);
    setShowAiOptimizeChat(true);
  };

  const applyAiKnowledgeOptimization = () => {
    if (!aiOptimizePrompt.trim()) {
      toast.message('先输入要优化的内容');
      return;
    }
    if (activeKnowledgeIssue) {
      setResolvedKnowledgeIssues(prev => prev.includes(activeKnowledgeIssue) ? prev : [...prev, activeKnowledgeIssue]);
    }
    toast.success(activeKnowledgeIssue ? '优化已应用，这项问题已处理' : 'AI 已生成优化建议并更新草稿');
    setKnowledgeOptimized(true);
    setActiveKnowledgeIssue(null);
    setAiOptimizePrompt('');
    setShowAiOptimizeChat(false);
  };

  const toggleKnowledgeFolder = (folderLabel: string) => {
    setExpandedKnowledgeFolders(prev =>
      prev.includes(folderLabel)
        ? prev.filter(label => label !== folderLabel)
        : [...prev, folderLabel]
    );
  };

  const costPrice = Number(formData.costPrice || 0);
  const suggestedRetailPrice = Number(formData.retailPrice || 0);
  const suggestedSupplyPrice = Math.round(costPrice * 1.22);
  const marketLowPrice = Math.round(suggestedRetailPrice * 0.88);
  const marketHighPrice = Math.round(suggestedRetailPrice * 1.18);
  const grossProfit = suggestedRetailPrice - costPrice;
  const grossMargin = suggestedRetailPrice > 0 ? Math.round((grossProfit / suggestedRetailPrice) * 100) : 0;
  const formatMoney = (value: number) => value > 0 ? `¥${value}` : '--';

  return (
    <div className="relative flex flex-col h-full bg-[#F5F7F9]">
      {/* 录入状态：商品信息完成后再进入预览 */}
      <div className="bg-white px-3 py-2.5 border-b border-gray-200">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-black text-gray-900">上货资料</p>
              <span className="text-[10px] font-bold text-gray-500">
                {completedCount}/4 项完成 · 第 {activeTabIndex + 1}/4 步
              </span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-gray-100 overflow-hidden">
              <div className="h-full rounded-full bg-[#CCFF00] transition-all" style={{ width: `${completionPercent}%` }}></div>
            </div>
          </div>
          <button
            type="button"
            disabled={!canPreview}
            title={canPreview ? '预览商品卡' : '完善商品名称、品牌和价格后可预览'}
            onClick={() => setShowPreview(true)}
            className="h-9 shrink-0 rounded-lg border border-gray-200 bg-white px-3 text-[11px] font-black text-gray-800 shadow-sm flex items-center gap-1 disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none"
          >
            <Eye className="w-3.5 h-3.5" />
            预览商品
          </button>
        </div>
        {!canPreview && (
          <p className="mt-1.5 text-[10px] font-medium text-gray-400">填写商品名称、品牌及价格后可查看商品卡预览</p>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-3 py-2 grid grid-cols-4 gap-1">
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.id;
          const isDone = completionItems[index]?.done;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`min-w-0 h-9 flex items-center justify-center gap-1 rounded-lg transition-all relative ${
                isActive
                  ? 'bg-black text-[#CCFF00]'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[10px] font-bold whitespace-nowrap">{tab.label}</span>
              {isDone && !isActive && (
                <span className="absolute right-1 top-1 w-3 h-3 rounded-full bg-lime-500 flex items-center justify-center">
                  <Check className="w-2 h-2 text-black" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3 pb-24 space-y-3 no-scrollbar">
        <AnimatePresence mode="wait">
          {/* TAB 1: 基础信息 */}
          {activeTab === 'basic' && (
            <motion.div
              key="basic"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
	              className="space-y-3"
            >
              {/* 1. 资料资产处理台 */}
              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold flex items-center gap-2">
                    <Brain className="w-4 h-4 text-black" />
                    商品资料资产
                  </h3>
                  <button
                    type="button"
                    onClick={() => knowledgeOptimized ? setShowKnowledgeTree(true) : setShowKnowledgeDetail(true)}
                    className={`h-7 px-2.5 rounded-lg text-[10px] font-black flex items-center ${
                    knowledgeConfirmed ? 'bg-[#CCFF00] text-black' : knowledgeOptimized ? 'bg-lime-50 text-lime-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {knowledgeConfirmed ? '已入知识库' : knowledgeOptimized ? '待确认入库' : uploadedFiles.length ? '待整理' : '待上传'}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[
                    { value: `${uploadedFiles.length}份`, label: '原始资料' },
                    { value: knowledgeOptimized ? `${pendingKnowledgeIssues.length}项` : '--', label: '待确认' },
                    { value: knowledgeConfirmed ? '已入库' : knowledgeOptimized ? '待确认' : uploadedFiles.length ? '待整理' : '待上传', label: '当前状态' }
                  ].map(item => (
                    <div key={item.label} className="rounded-lg border border-gray-100 bg-gray-50 px-2 py-2">
                      <p className="text-[15px] leading-none font-black text-gray-950">{item.value}</p>
                      <p className="mt-1 text-[9px] font-bold text-gray-400">{item.label}</p>
                    </div>
                  ))}
                </div>

                {analyzing && (
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600">资料整理进度</span>
                      <span className="text-xs font-bold text-black">{analysisProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#CCFF00] transition-all duration-300"
                        style={{ width: `${analysisProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  accept="image/*,.pdf,.doc,.docx"
                />

                {!knowledgeOptimized ? (
                  <>
                    <div className="rounded-lg border border-dashed border-gray-200 bg-gray-50/60 p-4 text-center">
                      <Upload className="w-7 h-7 text-gray-400 mx-auto mb-2" />
                      <p className="text-[10px] font-black text-lime-700 mb-1">第一步 · 接住商品资料</p>
                      <p className="text-lg leading-none font-black text-gray-950">上传资料</p>
                      <p className="mt-2 text-[10px] leading-4 text-gray-500">商品说明、图片、文档、报价单先放进待整理区，AI 优化后再确认进入知识库。</p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="h-9 rounded-lg bg-black text-[#CCFF00] text-xs font-black flex items-center justify-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          上传
                        </button>
                        <button
                          type="button"
                          onClick={startAnalysis}
                          disabled={analyzing || uploadedFiles.length === 0}
                          className="h-9 rounded-lg bg-[#CCFF00] text-black text-xs font-black flex items-center justify-center gap-1 disabled:bg-gray-100 disabled:text-gray-400"
                        >
                          <Zap className="w-3.5 h-3.5" />
                          {analyzing ? '整理中' : '整理优化'}
                        </button>
                      </div>
                    </div>

                    {uploadedFiles.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {uploadedFiles.map((file, idx) => (
                          <div key={idx} className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
                            <FileText className="w-4 h-4 text-gray-400" />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-gray-900 truncate">{file.name}</p>
                              <p className="text-[10px] text-gray-400">{file.size}</p>
                            </div>
                            <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[8px] font-black text-gray-500">待整理</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="rounded-lg border border-gray-100 bg-gray-50 p-2.5">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-black text-gray-900">商品资料目录</p>
                        <p className="truncate text-[9px] font-bold text-gray-400">AI 已自动归档，可逐层查看和修订</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowKnowledgeTree(true)}
                        className="h-7 shrink-0 rounded-lg bg-black px-2.5 text-[9px] font-black text-[#CCFF00]"
                      >
                        展开目录
                      </button>
                    </div>

                    <div className="rounded-lg border border-gray-100 bg-white p-2">
                      <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-black">
                          <FileText className="h-3.5 w-3.5 text-[#CCFF00]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] font-black text-gray-900">商品资料根目录</p>
                          <p className="text-[9px] font-bold text-gray-400">{optimizedFileCount} 份资料 · 3 类用途</p>
                        </div>
                        <span className={`rounded px-1.5 py-1 text-[9px] font-black ${knowledgeConfirmed ? 'bg-lime-50 text-lime-700' : 'bg-amber-50 text-amber-600'}`}>
                          {knowledgeConfirmed ? '已入库' : `${pendingKnowledgeIssues.length} 项待处理`}
                        </span>
                      </div>

                      {duplicateFileGroups.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setShowDuplicateReview(true)}
                          className="mt-2 flex w-full items-center justify-between rounded-md border border-amber-100 bg-amber-50 px-2 py-1.5 text-left"
                        >
                          <span className="text-[9px] font-black text-amber-700">发现 {duplicateFileGroups.length} 组疑似重复资料</span>
                          <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-black text-amber-600">查看处理</span>
                        </button>
                      )}

                      <div className="mt-2 space-y-1.5">
                        {knowledgeTree.map((folder, folderIndex) => {
                          const isExpanded = expandedKnowledgeFolders.includes(folder.label);
                          return (
                            <div key={folder.label} className="relative pl-3">
                              <span className="absolute left-1 top-2 bottom-0 w-px bg-gray-200" />
                              <button
                                type="button"
                                onClick={() => toggleKnowledgeFolder(folder.label)}
                                aria-expanded={isExpanded}
                                className={`relative flex w-full items-center gap-1.5 rounded-md px-1.5 py-1.5 text-left ${isExpanded ? 'bg-lime-50/70' : 'bg-gray-50/70'}`}
                              >
                                <span className="absolute -left-2 top-1/2 h-px w-2 bg-gray-200" />
                                <ChevronRight className={`h-3 w-3 shrink-0 text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[9px] font-black ${folderIndex === 0 ? 'bg-[#CCFF00] text-black' : 'bg-white text-gray-500 border border-gray-100'}`}>
                                  {folder.count}
                                </span>
                                <p className="min-w-0 flex-1 truncate text-[10px] font-black text-gray-800">{folder.label}</p>
                                <span className={`shrink-0 rounded px-1 py-0.5 text-[9px] font-black ${folder.status === '需确认' ? 'bg-amber-50 text-amber-600' : folder.status === '待补齐' ? 'bg-blue-50 text-blue-600' : 'bg-lime-50 text-lime-700'}`}>
                                  {folder.status}
                                </span>
                              </button>
                              {isExpanded && (
                                <div className="ml-9 mt-1 space-y-1 border-l border-gray-100 pl-2">
                                  {folder.children.map((child, childIndex) => {
                                    const path = `${folder.label} / ${child}`;
                                    const isSelected = selectedKnowledgePath === path;
                                    const childFiles = getKnowledgeFiles(path);
                                    return (
                                      <div key={child} className="space-y-1">
                                        <button
                                          type="button"
                                          onClick={() => setSelectedKnowledgePath(path)}
                                          aria-pressed={isSelected}
                                          className={`relative flex w-full items-center justify-between gap-1 rounded-md border px-1.5 py-1.5 text-left ${isSelected ? 'border-[#CCFF00] bg-lime-50' : 'border-transparent bg-white'}`}
                                        >
                                          <span className="absolute -left-2 top-1/2 h-px w-2 bg-gray-200" />
                                          <span className="flex min-w-0 items-center gap-1">
                                            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${isSelected ? 'bg-black' : childIndex === 0 ? 'bg-[#CCFF00]' : 'bg-gray-300'}`} />
                                            <span className="truncate text-[9px] font-bold text-gray-600">{child}</span>
                                          </span>
                                          <span className="flex shrink-0 items-center gap-1">
                                            {childFiles.length > 0 && (
                                              <span className="rounded bg-gray-100 px-1 py-0.5 text-[8px] font-black text-gray-500">{childFiles.length} 份</span>
                                            )}
                                            <ChevronRight className="h-2.5 w-2.5 text-gray-300" />
                                          </span>
                                        </button>
                                        {isSelected && childFiles.length > 0 && (
                                          <div className="space-y-1 pl-2">
                                            {childFiles.map(file => (
                                              <div key={file.id} className="flex items-center gap-1 rounded-md border border-gray-100 bg-white p-1.5">
                                                <button
                                                  type="button"
                                                  onClick={() => openKnowledgeFile(path, file)}
                                                  className="min-w-0 flex-1 text-left"
                                                >
                                                  <p className="truncate text-[9px] font-black text-gray-800">{file.name}</p>
                                                  <p className="truncate text-[8px] font-bold text-gray-400">
                                                    {file.type} · {file.size}
                                                    {file.duplicateGroup ? ' · 疑似重复' : ''}
                                                  </p>
                                                </button>
                                                <button
                                                  type="button"
                                                  onClick={() => optimizeKnowledgeFile(path, file)}
                                                  className="h-6 rounded bg-black px-2 text-[8px] font-black text-[#CCFF00]"
                                                >
                                                  优化
                                                </button>
                                              </div>
                                            ))}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-2 flex items-center gap-2 rounded-lg border border-gray-100 bg-white p-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-[9px] font-black text-gray-400">当前目录</p>
                        <p className="truncate text-[10px] font-black text-gray-800">{selectedKnowledgePath}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toast.message('已打开当前目录资料')}
                        className="h-7 rounded-lg bg-gray-100 px-2 text-[9px] font-black text-gray-600"
                      >
                        查看资料
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveKnowledgeIssue(null);
                          setAiOptimizePrompt(`优化「${selectedKnowledgePath}」中的资料`);
                          setShowAiOptimizeChat(true);
                        }}
                        className="h-7 rounded-lg bg-black px-2 text-[9px] font-black text-[#CCFF00]"
                      >
                        AI 优化
                      </button>
                    </div>

                    {!knowledgeConfirmed && pendingKnowledgeIssues.length > 0 && (
                      <button
                        type="button"
                        onClick={() => openKnowledgeIssue(pendingKnowledgeIssues[0].title)}
                        className="mt-2 flex w-full items-center gap-2 rounded-lg border border-amber-100 bg-amber-50/70 p-2 text-left"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white text-[9px] font-black text-amber-600">{pendingKnowledgeIssues.length}</span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-black text-gray-900">仍需确认：{pendingKnowledgeIssues[0].title}</p>
                          <p className="truncate text-[9px] font-bold text-gray-500">处理完全部问题后才能确认入库</p>
                        </div>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                      </button>
                    )}

                    <div className="mt-2 grid grid-cols-[0.9fr_1fr_1.2fr] gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="h-9 rounded-lg bg-white text-[9px] font-black text-gray-600 border border-gray-200"
                      >
                        继续上传
                      </button>
                      <button
                        type="button"
                        onClick={() => pendingKnowledgeIssues.length ? openKnowledgeIssue(pendingKnowledgeIssues[0].title) : setShowKnowledgeTree(true)}
                        className="h-9 rounded-lg bg-gray-100 text-[9px] font-black text-gray-700"
                      >
                        {pendingKnowledgeIssues.length ? `处理问题 ${pendingKnowledgeIssues.length}` : '查看目录'}
                      </button>
                      <button
                        type="button"
                        onClick={confirmKnowledgeBase}
                        disabled={knowledgeConfirmed || pendingKnowledgeIssues.length > 0}
                        className="h-9 rounded-lg bg-[#CCFF00] text-[9px] font-black text-black disabled:bg-lime-50 disabled:text-lime-700 disabled:border disabled:border-lime-100"
                      >
                        {knowledgeConfirmed ? '已进入知识库' : '确认进入知识库'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. 超级商品信息库 */}
	              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
	                <div className="mb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-[#CCFF00] rounded-lg flex items-center justify-center">
                      <Package className="w-4 h-4 text-black" />
                    </div>
                    <div>
	                      <h3 className="text-sm font-black text-gray-950">超级商品信息库</h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-[9px] font-bold text-gray-400">1,204W+ SKU · 匹配标准商品信息</span>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleAIMatch}
	                    className="w-full h-10 bg-[#CCFF00] text-black px-4 rounded-lg font-black text-xs flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Sparkles className="w-4 h-4" />
                    AI 一键匹配
                  </button>
                </div>

	                <div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                    <input
                      type="text"
                      value={skuSearchQuery}
                      onChange={e => setSkuSearchQuery(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          setShowSkuMatchResults(true);
                        }
                      }}
	                      className="w-full h-10 bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-14 text-xs text-gray-900 placeholder:text-gray-400 focus:border-black outline-none"
                      placeholder="输入 69码 / 品名 / 品牌..."
                    />
                    {skuSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setShowSkuMatchResults(true)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-7 rounded-md bg-black px-2 text-[10px] font-black text-[#CCFF00]"
                      >
                        搜索
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* 3. 基础属性表单 */}
	              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <h3 className="text-sm font-bold flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4 text-black" />
                  基础属性
                </h3>

                <div className="space-y-3">
                  {/* 商品标题 */}
                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-1.5 block">
                      商品标题 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:border-black focus:ring-0 outline-none"
                      placeholder="输入商品标题（建议30字以内）"
                    />
                  </div>

                  {/* 商品类目 */}
                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-1.5 block">商品类目</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.category}
                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 outline-none pr-8"
                        placeholder="如：食品饮料 > 保健品"
                      />
                      <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                    </div>
                  </div>

                  {/* 品牌 & 商品类型 */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">品牌</label>
                      <input
                        type="text"
                        value={formData.brand}
                        onChange={e => setFormData({ ...formData, brand: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 outline-none"
                        placeholder="输入或选择品牌"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">商品类型</label>
                      <select
                        value={formData.productType}
                        onChange={e => setFormData({ ...formData, productType: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black outline-none"
                      >
                        <option value="normal">普通实物</option>
                        <option value="combo">组合商品</option>
                        <option value="virtual">虚拟商品</option>
                        <option value="service">服务商品</option>
                      </select>
                    </div>
                  </div>

                  {/* 系统编号 */}
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-2.5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-black text-gray-800">系统货号</span>
                      <span className="rounded bg-[#CCFF00] px-1.5 py-0.5 text-[8px] font-black text-black">自动生成</span>
                    </div>
                    <div className="rounded-md border border-gray-200 bg-white px-2.5 py-2">
                      <p className="text-[10px] font-black tracking-wide text-gray-950">{productDisplayCode}</p>
                      <p className="mt-1 text-[9px] font-medium text-gray-400">平台码 / 供应商码 / 生态商品编号，用于进货采购商品卡统一展示</p>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[
                        { label: '平台码', value: sourcePlatformCode },
                        { label: '供应商码', value: supplierCode },
                        { label: '生态编号', value: ecosystemProductCode }
                      ].map(item => (
                        <div key={item.label} className="rounded-md bg-white px-2 py-1.5">
                          <p className="text-[8px] font-bold text-gray-400">{item.label}</p>
                          <p className="mt-0.5 truncate text-[9px] font-black text-gray-800">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 商品条形码 */}
                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-1.5 block">商品条形码</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.barcode}
                        onChange={e => setFormData({ ...formData, barcode: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 outline-none pr-10"
                        placeholder="扫描或输入69开头的编码"
                      />
                      <Camera className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 cursor-pointer" />
                    </div>
                  </div>

                  {/* 规格型号 & 计量单位 */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">规格型号</label>
                      <input
                        type="text"
                        value={formData.specs}
                        onChange={e => setFormData({ ...formData, specs: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 outline-none"
                        placeholder="如：500ml"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">计量单位</label>
                      <input
                        type="text"
                        value={formData.unit}
                        onChange={e => setFormData({ ...formData, unit: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 outline-none"
                        placeholder="如：件、瓶"
                      />
                    </div>
                  </div>

                  {/* 材质成分 & 物流重量 */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">材质成分</label>
                      <input
                        type="text"
                        value={formData.material}
                        onChange={e => setFormData({ ...formData, material: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 outline-none"
                        placeholder="如：100%棉"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">重量 (kg)</label>
                      <input
                        type="number"
                        value={formData.weight}
                        onChange={e => setFormData({ ...formData, weight: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 outline-none"
                        placeholder="0.00"
                      />
                    </div>
                  </div>

                  {/* 产地/发货地 & 供应商自编号 */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">产地/发货地</label>
                      <input
                        type="text"
                        value={formData.origin}
                        onChange={e => setFormData({ ...formData, origin: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 outline-none"
                        placeholder="如：浙江杭州"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">供应商自编号</label>
                      <input
                        type="text"
                        value={formData.spu}
                        onChange={e => setFormData({ ...formData, spu: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black focus:ring-0 outline-none"
                        placeholder="可选，供应商内部货号"
                      />
                    </div>
                  </div>

                  {/* 推荐语/卖点 */}
                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-1.5 block">推荐语 / 卖点</label>
                    <textarea
                      value={formData.description}
                      onChange={e => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:border-black focus:ring-0 outline-none resize-none h-20"
                      placeholder="输入商品推荐语..."
                    />
                  </div>

                  {/* 供货状态：供应商提交履约条件，平台后续决定上架 */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-gray-700">供货状态</label>
                      <span className="text-[9px] font-bold text-gray-400">最终上架由平台配置</span>
                    </div>
                    <div className="flex flex-col gap-2 bg-gray-50 p-2 rounded-lg border border-gray-200">
                      {[
                        { label: '现货可供', value: 'available', desc: '审核通过后可立即供货' },
                        { label: '预售供货', value: 'presale', desc: '按预计日期开始供货' },
                        { label: '暂停供货', value: 'paused', desc: '仅保存资料，暂不进入选品' }
                      ].map(option => (
                        <label key={option.value} className="flex items-start gap-2 cursor-pointer rounded-md px-1 py-0.5">
                          <input
                            type="radio"
                            name="supplyStatus"
                            checked={formData.supplyStatus === option.value}
                            onChange={() => setFormData({ ...formData, supplyStatus: option.value })}
                            className="accent-black w-3.5 h-3.5"
                          />
                          <span className="min-w-0">
                            <span className="block text-xs font-bold text-gray-700">{option.label}</span>
                            <span className="block text-[9px] font-medium text-gray-400">{option.desc}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                    {formData.supplyStatus === 'presale' && (
                      <div className="mt-2">
                        <label className="text-[10px] font-bold text-gray-600 mb-1 block">预计可供货日期</label>
                        <input
                          type="date"
                          value={formData.availableDate}
                          onChange={e => setFormData({ ...formData, availableDate: e.target.value })}
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {/* 履约参数 */}
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">可供库存</label>
                      <input
                        type="number"
                        value={formData.stockQty}
                        onChange={e => setFormData({ ...formData, stockQty: e.target.value })}
                        className="w-full px-2.5 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black outline-none"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">起订量</label>
                      <input
                        type="number"
                        value={formData.minOrderQty}
                        onChange={e => setFormData({ ...formData, minOrderQty: e.target.value })}
                        className="w-full px-2.5 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black outline-none"
                        placeholder="1"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1.5 block">发货时效</label>
                      <select
                        value={formData.deliveryTime}
                        onChange={e => setFormData({ ...formData, deliveryTime: e.target.value })}
                        className="w-full px-2.5 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black outline-none"
                      >
                        <option value="24h">24小时</option>
                        <option value="48h">48小时</option>
                        <option value="72h">72小时</option>
                        <option value="presale">预售约定</option>
                      </select>
                    </div>
                  </div>

                  {/* 服务保障 */}
                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-2 block">服务保障</label>
                    <div className="flex flex-wrap gap-2">
                      {['七天无理由', '极速退款', '运费险'].map(s => (
                        <label key={s} className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.services.includes(s)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFormData({ ...formData, services: [...formData.services, s] });
                              } else {
                                setFormData({ ...formData, services: formData.services.filter(service => service !== s) });
                              }
                            }}
                            className="accent-black w-3.5 h-3.5 rounded"
                          />
                          <span className="text-[10px] text-gray-600">{s}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* 运费设置 */}
                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-2 block">运费设置</label>
                    <select
                      value={formData.shippingType}
                      onChange={e => setFormData({ ...formData, shippingType: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:border-black outline-none"
                    >
                      <option value="free">全国包邮 (默认)</option>
                      <option value="weight">按重量计费</option>
                      <option value="cod">顺丰到付</option>
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: 商品内容 */}
          {activeTab === 'assets' && (
            <motion.div
              key="assets"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
	              className="space-y-3"
            >
              <div className="grid grid-cols-4 gap-1 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
                {[
                  { id: 'base', label: '基础素材', count: `${requiredBaseMaterialCount}/4` },
                  { id: 'detail', label: '宝贝详情', count: detailGenerated ? '1/1' : '0/1' },
                  { id: 'channel', label: '渠道适配', count: `${channelVersions.length}/5` },
                  { id: 'version', label: '内容版本', count: `${contentVersionCount}个` }
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setContentSubTab(item.id)}
                    className={`h-12 rounded-md flex flex-col items-center justify-center gap-0.5 ${contentSubTab === item.id ? 'bg-black text-[#CCFF00]' : 'bg-gray-50 text-gray-500'}`}
                  >
                    <span className="text-[10px] font-black whitespace-nowrap">{item.label}</span>
                    <span className="text-[8px] font-bold opacity-70">{item.count}</span>
                  </button>
                ))}
              </div>

              {contentSubTab === 'base' && (
                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-sm font-black flex items-center gap-2">
                        <ImageIcon className="w-4 h-4 text-black" />
                        基础商品素材
                      </h3>
                      <p className="mt-1 text-[10px] font-medium text-gray-500">建立渠道适配与 AI 生成使用的原始素材库</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toast.message('AI 素材任务已创建，生成后需要人工确认')}
                      className="h-8 shrink-0 rounded-lg bg-black px-2.5 text-xs font-bold text-[#CCFF00] flex items-center gap-1"
                    >
                      <Bot className="w-3 h-3" />
                      AI生成
                    </button>
                  </div>

                  <input id="product-content-upload" type="file" multiple accept="image/*,video/*" onChange={handleContentFileUpload} className="hidden" />
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: '商品主图', required: true },
                      { label: '白底图', required: true },
                      { label: '细节图', required: true },
                      { label: '规格参数图', required: true },
                      { label: '商品视频', required: false, wide: true }
                    ].map((item, idx) => (
                      <label
                        key={item.label}
                        htmlFor="product-content-upload"
                        className={`${item.wide ? 'col-span-2 aspect-[3/1]' : 'aspect-[4/3]'} relative flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-gray-200 bg-gray-50 hover:border-[#CCFF00]`}
                      >
                        <span className={`absolute left-2 top-2 rounded px-1.5 py-0.5 text-[8px] font-black ${item.required ? 'bg-[#CCFF00] text-black' : 'border border-gray-200 bg-white text-gray-500'}`}>
                          {item.required ? '必填' : '选填'}
                        </span>
                        {item.wide ? <Video className="w-5 h-5 text-gray-400 mb-1" /> : <Plus className="w-5 h-5 text-gray-400 mb-1" />}
                        <span className="text-[10px] font-bold text-gray-600">{item.label}</span>
                        {contentFiles.length > idx && (
                          <span className="absolute right-2 top-2 rounded-full bg-lime-100 p-1">
                            <Check className="w-3 h-3 text-lime-700" />
                          </span>
                        )}
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {contentSubTab === 'detail' && (
                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-black flex items-center gap-2">
                        <NotebookPen className="w-4 h-4 text-black" />
                        标准详情母版
                      </h3>
                      <p className="mt-1 text-[10px] font-medium text-gray-500">上传已有详情或由 AI 生成，再适配各销售渠道</p>
                    </div>
                    <span className={`rounded-md px-2 py-1 text-[9px] font-black ${detailGenerated ? 'bg-lime-100 text-lime-700' : 'bg-gray-100 text-gray-500'}`}>
                      {detailGenerated ? '草稿已生成' : '待创建'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <label htmlFor="detail-master-upload" className="h-10 cursor-pointer rounded-lg border border-gray-200 bg-gray-50 text-xs font-black text-gray-700 flex items-center justify-center gap-1">
                      <Upload className="w-4 h-4" />
                      上传长图/图文
                    </label>
                    <input
                      id="detail-master-upload"
                      type="file"
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={event => {
                        if (event.target.files?.length) {
                          setDetailGenerated(true);
                          toast.success('标准详情母版已上传');
                        }
                      }}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setDetailGenerated(true);
                        toast.success('标准详情母版草稿已生成');
                      }}
                      className="h-10 rounded-lg bg-black text-xs font-black text-[#CCFF00] flex items-center justify-center gap-1"
                    >
                      <Sparkles className="w-4 h-4" />
                      AI生成详情
                    </button>
                  </div>

                  <div className="rounded-lg border border-gray-100 bg-gray-50 p-2.5">
                    {[
                      '首屏核心卖点', '成分/功能说明', '使用场景', '规格参数', '履约与服务保障'
                    ].map((name, index) => (
                      <div key={name} className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-md bg-white border border-gray-200 text-[9px] font-black text-gray-500 flex items-center justify-center">{index + 1}</span>
                          <span className="text-[10px] font-bold text-gray-700">{name}</span>
                        </div>
                        <span className={`text-[9px] font-bold ${detailGenerated ? 'text-lime-700' : 'text-gray-400'}`}>{detailGenerated ? '已生成' : '待补充'}</span>
                      </div>
                    ))}
                  </div>

                  {detailGenerated && (
                    <div className="grid grid-cols-2 gap-2">
                      <button type="button" onClick={() => toast.message('已进入详情分段编辑')} className="h-9 rounded-lg border border-gray-200 bg-white text-[10px] font-black text-gray-700">编辑母版</button>
                      <button type="button" onClick={() => toast.message('正在打开详情预览')} className="h-9 rounded-lg bg-[#CCFF00] text-[10px] font-black text-black flex items-center justify-center gap-1"><Eye className="w-3.5 h-3.5" />预览详情</button>
                    </div>
                  )}
                </div>
              )}

              {contentSubTab === 'channel' && (
                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                  <div className="mb-3">
                    <h3 className="text-sm font-black flex items-center gap-2"><Store className="w-4 h-4" />渠道适配</h3>
                    <p className="mt-1 text-[10px] font-medium text-gray-500">基于标准母版生成渠道标题、主图、详情和短视频建议</p>
                  </div>
                  <div className="space-y-2">
                    {SALES_CHANNELS.map(channel => {
                      const generated = channelVersions.includes(channel.id);
                      return (
                        <div key={channel.id} className="flex items-center gap-2 rounded-lg border border-gray-100 bg-gray-50 p-2.5">
                          <div className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center ${generated ? 'bg-[#CCFF00]' : 'bg-white border border-gray-200'}`}>
                            <Store className="w-4 h-4 text-black" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <p className="text-[11px] font-black text-gray-900">{channel.name}</p>
                              <span className={`text-[8px] font-black ${generated ? 'text-lime-700' : 'text-gray-400'}`}>{generated ? '已生成' : '待适配'}</span>
                            </div>
                            <p className="truncate text-[9px] font-medium text-gray-400">{channel.note}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (generated) {
                                toast.success(`${channel.name}适配版本已重新生成`);
                                return;
                              }
                              setChannelVersions([...channelVersions, channel.id]);
                              toast.success(`${channel.name}适配版本已生成`);
                            }}
                            className={`h-8 shrink-0 rounded-lg px-2.5 text-[9px] font-black ${generated ? 'border border-gray-200 bg-white text-gray-600' : 'bg-black text-[#CCFF00]'}`}
                          >
                            {generated ? '重新生成' : '生成'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {contentSubTab === 'version' && (
                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-sm font-black flex items-center gap-2"><Clock3 className="w-4 h-4" />渠道内容版本</h3>
                      <p className="mt-1 text-[10px] font-medium text-gray-500">{detailGenerated ? '1 个母版' : '母版待创建'} · {channelVersions.length} 个渠道版本</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowVersionHistory(true)}
                      className="h-8 shrink-0 rounded-lg border border-gray-200 bg-white px-2.5 text-[9px] font-black text-gray-600"
                    >
                      版本记录
                    </button>
                  </div>
                  <div className="space-y-2">
                    {detailGenerated ? (
                      <div className="rounded-lg border border-lime-200 bg-lime-50 p-2.5 flex items-center justify-between">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-[11px] font-black text-gray-900">标准详情母版</p>
                            <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-black text-lime-700">v1</span>
                          </div>
                          <p className="mt-0.5 text-[9px] font-medium text-gray-500">所有渠道内容的统一来源 · 刚刚更新</p>
                        </div>
                        <button type="button" onClick={() => toast.message('正在预览标准详情母版')} className="h-8 rounded-lg bg-[#CCFF00] px-3 text-[9px] font-black text-black">预览</button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setContentSubTab('detail')}
                        className="w-full rounded-lg border border-dashed border-gray-200 bg-gray-50 p-3 text-left"
                      >
                        <p className="text-[11px] font-black text-gray-700">尚未创建标准详情母版</p>
                        <p className="mt-0.5 text-[9px] font-medium text-gray-500">先上传或 AI 生成母版，再创建渠道版本</p>
                      </button>
                    )}
                    {channelVersions.length === 0 ? (
                      <div className="rounded-lg border border-dashed border-gray-200 p-5 text-center">
                        <RefreshCw className="mx-auto w-5 h-5 text-gray-300" />
                        <p className="mt-2 text-[10px] font-bold text-gray-500">生成渠道适配后在这里管理版本</p>
                      </div>
                    ) : channelVersions.map(id => {
                      const channel = SALES_CHANNELS.find(item => item.id === id);
                      if (!channel) return null;
                      return (
                        <div key={id} className="rounded-lg border border-gray-100 bg-gray-50 p-2.5 flex items-center gap-2">
                          <div className="w-8 h-8 shrink-0 rounded-lg bg-white border border-gray-200 flex items-center justify-center">
                            <Store className="w-4 h-4 text-gray-700" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <p className="text-[11px] font-black text-gray-900">{channel.name}</p>
                              <span className="rounded bg-lime-100 px-1.5 py-0.5 text-[8px] font-black text-lime-700">v1</span>
                            </div>
                            <p className="mt-0.5 text-[9px] font-medium text-gray-500">已校验 · 可提交审核 · 刚刚更新</p>
                          </div>
                          <button type="button" onClick={() => toast.message(`正在预览${channel.name}版本`)} className="h-8 shrink-0 rounded-lg bg-white border border-gray-200 px-3 text-[9px] font-black text-gray-600">预览</button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 3: 推广内容 */}
          {activeTab === 'marketing' && (
            <motion.div
              key="marketing"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
	              className="space-y-3"
            >
              <div className="grid grid-cols-4 gap-1 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
                {[
                  { id: 'private', label: '私域团购', count: `${privateOutputs.length}/5` },
                  { id: 'video', label: '短视频脚本', count: `${videoScripts.length}/4` },
                  { id: 'live', label: '直播脚本', count: `${liveScripts.length}/6` },
                  { id: 'brief', label: '营销资料', count: marketingConfigured ? '已保存' : '待完善' }
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPromoSubTab(item.id)}
                    className={`h-12 rounded-md flex flex-col items-center justify-center gap-0.5 ${promoSubTab === item.id ? 'bg-black text-[#CCFF00]' : 'bg-gray-50 text-gray-500'}`}
                  >
                    <span className="text-[10px] font-black whitespace-nowrap">{item.label}</span>
                    <span className="text-[8px] font-bold opacity-70">{item.count}</span>
                  </button>
                ))}
              </div>

              {promoSubTab === 'private' && (
                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-sm font-black flex items-center gap-2"><Users className="w-4 h-4" />私域团购内容</h3>
                      <p className="mt-1 text-[10px] font-medium text-gray-500">为团购工具、朋友圈和社群生成可直接使用的内容</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPrivateOutputs(['kuaituantuan', 'qunjielong', 'note', 'moments', 'community']);
                        toast.success('私域团购内容已批量生成');
                      }}
                      className="h-8 shrink-0 rounded-lg bg-black px-2.5 text-[9px] font-black text-[#CCFF00] flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" />批量生成
                    </button>
                  </div>
                  <div className="space-y-2">
                    {[
                      { id: 'kuaituantuan', name: '快团团素材', desc: '团购标题、卖点图、商品介绍、开团话术' },
                      { id: 'qunjielong', name: '群接龙素材', desc: '接龙标题、规格说明、成团规则、分享文案' },
                      { id: 'note', name: '团购笔记', desc: '种草开篇、体验描述、购买理由、行动引导' },
                      { id: 'moments', name: '朋友圈文案', desc: '预热、开团、催单、截团四阶段内容' },
                      { id: 'community', name: '社群开团话术', desc: '群公告、产品介绍、答疑与促单话术' }
                    ].map(item => {
                      const generated = privateOutputs.includes(item.id);
                      return (
                        <div key={item.id} className="flex items-center gap-2 rounded-lg border border-gray-100 bg-gray-50 p-2.5">
                          <div className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center ${generated ? 'bg-[#CCFF00]' : 'bg-white border border-gray-200'}`}>
                            <NotebookPen className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-black text-gray-900">{item.name}</p>
                            <p className="truncate text-[9px] font-medium text-gray-400">{item.desc}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleGeneratedItem(item.id, privateOutputs, setPrivateOutputs, `${item.name}已生成`)}
                            className={`h-8 shrink-0 rounded-lg px-2.5 text-[9px] font-black ${generated ? 'border border-gray-200 bg-white text-gray-600' : 'bg-black text-[#CCFF00]'}`}
                          >
                            {generated ? '编辑' : 'AI生成'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {promoSubTab === 'video' && (
                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                  <div className="mb-3">
                    <h3 className="text-sm font-black flex items-center gap-2"><CirclePlay className="w-4 h-4" />短视频脚本模板</h3>
                    <p className="mt-1 text-[10px] font-medium text-gray-500">输出镜头、口播、字幕、时长和行动引导</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'pain', name: '痛点切入', time: '15秒', desc: '问题钩子 → 产品解法' },
                      { id: 'unboxing', name: '开箱种草', time: '30秒', desc: '开箱 → 细节 → 体验' },
                      { id: 'compare', name: '对比测评', time: '60秒', desc: '差异对比 → 购买理由' },
                      { id: 'demo', name: '功能演示', time: '30秒', desc: '步骤演示 → 效果展示' }
                    ].map(item => {
                      const generated = videoScripts.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleGeneratedItem(item.id, videoScripts, setVideoScripts, `${item.name}脚本已生成`)}
                          className={`min-h-28 rounded-lg border p-2.5 text-left ${generated ? 'border-lime-300 bg-lime-50' : 'border-gray-100 bg-gray-50'}`}
                        >
                          <div className="flex items-center justify-between">
                            <Film className="w-4 h-4 text-black" />
                            <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-black text-gray-500">{item.time}</span>
                          </div>
                          <p className="mt-3 text-[11px] font-black text-gray-900">{item.name}</p>
                          <p className="mt-1 text-[9px] leading-4 font-medium text-gray-400">{item.desc}</p>
                          <p className={`mt-2 text-[9px] font-black ${generated ? 'text-lime-700' : 'text-gray-500'}`}>{generated ? '已生成 · 点击编辑' : '点击 AI 生成'}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {promoSubTab === 'live' && (
                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                  <div className="mb-3">
                    <h3 className="text-sm font-black flex items-center gap-2"><Mic2 className="w-4 h-4" />直播脚本模板</h3>
                    <p className="mt-1 text-[10px] font-medium text-gray-500">按直播节奏组合模块，平台运营可继续调整</p>
                  </div>
                  <div className="space-y-2">
                    {[
                      { id: 'opening', name: '开场暖场', desc: '欢迎、利益预告、停留引导' },
                      { id: 'explain', name: '产品讲解', desc: '卖点、场景、使用方法' },
                      { id: 'objection', name: '异议处理', desc: '价格、效果、信任问题' },
                      { id: 'closing', name: '促单转化', desc: '限时利益、库存、行动指令' },
                      { id: 'transition', name: '转场串词', desc: '承上启下、节奏恢复' },
                      { id: 'ending', name: '结束预告', desc: '复盘、关注、下场预告' }
                    ].map((item, index) => {
                      const generated = liveScripts.includes(item.id);
                      return (
                        <div key={item.id} className="flex items-center gap-2 rounded-lg border border-gray-100 bg-gray-50 p-2.5">
                          <span className={`w-6 h-6 shrink-0 rounded-md flex items-center justify-center text-[9px] font-black ${generated ? 'bg-[#CCFF00] text-black' : 'bg-white border border-gray-200 text-gray-500'}`}>{index + 1}</span>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-black text-gray-900">{item.name}</p>
                            <p className="truncate text-[9px] font-medium text-gray-400">{item.desc}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleGeneratedItem(item.id, liveScripts, setLiveScripts, `${item.name}脚本已生成`)}
                            className={`h-8 shrink-0 rounded-lg px-2.5 text-[9px] font-black ${generated ? 'border border-gray-200 bg-white text-gray-600' : 'bg-black text-[#CCFF00]'}`}
                          >
                            {generated ? '编辑' : '生成'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {promoSubTab === 'brief' && (
                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 space-y-3">
                  <div>
                    <h3 className="text-sm font-black flex items-center gap-2"><Target className="w-4 h-4" />营销资料</h3>
                    <p className="mt-1 text-[10px] font-medium text-gray-500">为 AI 生成内容提供真实商品依据，不直接决定平台活动与佣金</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-600 mb-1 block">目标人群</label>
                    <input type="text" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs outline-none focus:border-black" placeholder="如：关注健康管理的 30-55 岁人群" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-600 mb-1 block">核心使用场景</label>
                    <input type="text" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs outline-none focus:border-black" placeholder="如：日常营养补充、节日送礼" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-600 mb-1 block">内容注意事项</label>
                    <textarea className="h-20 w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs outline-none focus:border-black" placeholder="填写品牌语气、禁用表述、必须展示的资质或服务信息" />
                  </div>
                  <div className="rounded-lg border border-amber-100 bg-amber-50 p-2.5 flex gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0 text-amber-600" />
                    <p className="text-[9px] leading-4 font-medium text-amber-800">系统将在提交前检查夸大宣传、绝对化用语、平台禁用词和资质缺失风险。</p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setMarketingConfigured(true);
                  toast.success('推广内容已确认');
                }}
                className="w-full h-11 rounded-lg bg-black text-[#CCFF00] text-xs font-black flex items-center justify-center gap-1"
              >
                <Check className="w-4 h-4" />
                {marketingConfigured ? '推广内容已确认' : '确认推广内容'}
              </button>
            </motion.div>
          )}

          {/* TAB 4: 定价策略 */}
          {activeTab === 'pricing' && (
            <motion.div
              key="pricing"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
	              className="space-y-3"
            >
              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <BarChart className="w-4 h-4 text-lime-600" />
                      <h2 className="text-[16px] font-black text-gray-950">平台建议定价</h2>
                    </div>
                    <p className="mt-0.5 text-[10px] font-bold text-gray-400">
                      给平台操盘手判断价格带、毛利空间和上架动作
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#CCFF00] px-2 py-1 text-[10px] font-black text-black">
                    AI推荐
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="inline-flex rounded border border-black bg-[#CCFF00] px-1.5 text-[10px] font-black">建议零售价</span>
                    </div>
                    <p className="mt-1 text-[22px] leading-none font-black text-gray-950">{formatMoney(suggestedRetailPrice)}</p>
                  </div>
                  <div>
                    <span className="inline-flex rounded border border-black bg-[#CCFF00] px-1.5 text-[10px] font-black">平台毛利</span>
                    <p className="mt-1 text-[22px] leading-none font-black text-gray-950">{formatMoney(grossProfit)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-500">毛利率</p>
                    <p className="mt-1 text-[22px] leading-none font-black text-lime-700">{grossMargin}%</p>
                  </div>
                </div>

                <div className="mt-3 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full bg-[#CCFF00]" style={{ width: `${Math.min(grossMargin, 100)}%` }}></div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-black">价格模型</h3>
                  <span className="text-[10px] font-bold text-lime-700 bg-lime-50 border border-lime-100 rounded-md px-2 py-1">
                    随审核提交
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: '供货成本', value: formatMoney(costPrice), desc: '供应商提交/系统识别' },
                    { label: '建议供货价', value: formatMoney(suggestedSupplyPrice), desc: '给平台采购参考' },
                    { label: '市场价格带', value: marketLowPrice > 0 ? `¥${marketLowPrice}-${marketHighPrice}` : '--', desc: '同类商品区间' },
                    { label: '建议零售价', value: formatMoney(suggestedRetailPrice), desc: '平台在售参考价' }
                  ].map(item => (
                    <div key={item.label} className="rounded-lg border border-gray-100 bg-gray-50 p-2.5">
                      <p className="text-[10px] font-bold text-gray-500">{item.label}</p>
                      <p className="mt-1 text-[17px] font-black text-gray-950">{item.value}</p>
                      <p className="mt-0.5 text-[9px] font-bold text-gray-400">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <h3 className="text-sm font-black mb-3">策略建议</h3>
                <div className="space-y-2">
                  {[
                    { name: '主推策略', value: '利润优先 · 中高价位', desc: '当前毛利空间充足，建议保留品牌感和服务溢价。' },
                    { name: '平台参考', value: '审核通过后再决定在售价', desc: '平台可在上架配置中继续补充授权、库存、运费与分润规则。' },
                    { name: '风险提醒', value: '价格偏高需绑定卖点', desc: '详情页需突出材质、功效、服务承诺或稀缺性。' }
                  ].map(item => (
                    <div key={item.name} className="flex gap-2 rounded-lg bg-gray-50 p-2.5">
                      <CheckCircle className="mt-0.5 w-4 h-4 text-lime-600 shrink-0" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-black text-gray-900">{item.name}</span>
                          <span className="text-[11px] font-black text-lime-700">{item.value}</span>
                        </div>
                        <p className="mt-0.5 text-[10px] leading-4 font-bold text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <div className="flex gap-2 rounded-lg border border-lime-100 bg-lime-50 p-2.5">
                  <ShieldCheck className="mt-0.5 w-4 h-4 shrink-0 text-lime-700" />
                  <div>
                    <h3 className="text-[11px] font-black text-gray-900">提交给平台的价格建议</h3>
                    <p className="mt-0.5 text-[10px] leading-4 font-medium text-gray-600">
                      该建议随商品资料进入审核，不会直接修改平台售价。最终售价、活动、分润和渠道规则由平台在上架配置中决定。
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="shrink-0 bg-white/95 backdrop-blur border-t border-gray-200 px-3 pt-2 pb-3 grid grid-cols-[1fr_1.3fr] gap-2">
        <button
          onClick={() => toast.success('草稿已保存')}
          className="h-11 rounded-lg bg-gray-100 text-gray-700 text-xs font-black flex items-center justify-center gap-1"
        >
          <Save className="w-4 h-4" />
          保存草稿
        </button>
        <button
          onClick={() => {
            if (missingLabels.length) {
              toast.message(`仍需补充：${missingLabels.join('、')}`);
              return;
            }
            toast.success('商品已提交审核');
            onBack();
          }}
          className="h-11 rounded-lg bg-black text-[#CCFF00] text-xs font-black flex items-center justify-center gap-1 shadow-lg"
        >
          <CheckCircle className="w-4 h-4" />
          提交审核
        </button>
      </div>

      <AnimatePresence>
        {showKnowledgeDetail && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowKnowledgeDetail(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="w-full rounded-t-lg bg-[#F5F7F9] p-3 pb-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-gray-950">资料处理明细</h2>
                  <p className="text-[10px] font-medium text-gray-500">上传、优化和入库的当前状态</p>
                </div>
                <button
                  type="button"
                  aria-label="关闭资料处理明细"
                  onClick={() => setShowKnowledgeDetail(false)}
                  className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-700" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: '待整理', value: uploadedFiles.length, desc: '上传后进入' },
                  { label: '已优化', value: knowledgeOptimized ? Math.max(uploadedFiles.length, 1) : 0, desc: 'AI去重分类' },
                  { label: '知识库', value: knowledgeConfirmed ? Math.max(uploadedFiles.length, 1) : 0, desc: '确认后生效' }
                ].map(item => (
                  <div key={item.label} className="rounded-lg border border-gray-100 bg-white p-2.5">
                    <p className="text-[18px] leading-none font-black text-gray-950">{item.value}</p>
                    <p className="mt-1 text-[10px] font-black text-gray-700">{item.label}</p>
                    <p className="mt-0.5 text-[8px] font-bold text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-lg bg-white border border-gray-100 p-2.5 space-y-2">
                {uploadedFiles.length === 0 ? (
                  <div className="py-4 text-center">
                    <Upload className="mx-auto w-6 h-6 text-gray-300" />
                    <p className="mt-2 text-xs font-black text-gray-700">还没有上传资料</p>
                    <p className="mt-1 text-[10px] text-gray-400">先上传商品说明、图片、报价单或文档。</p>
                  </div>
                ) : (
                  uploadedFiles.map((file, index) => (
                    <div key={`${file.name}-${index}`} className="flex items-center gap-2 rounded-lg bg-gray-50 p-2">
                      <FileText className="w-4 h-4 shrink-0 text-gray-400" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-gray-900">{file.name}</p>
                        <p className="text-[9px] text-gray-400">{file.size} · {file.type}</p>
                      </div>
                      <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[8px] font-black text-gray-500">
                        {knowledgeConfirmed ? '已入库' : knowledgeOptimized ? '已优化' : '待整理'}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    fileInputRef.current?.click();
                    setShowKnowledgeDetail(false);
                  }}
                  className="h-10 rounded-lg bg-gray-100 text-[10px] font-black text-gray-700"
                >
                  继续上传
                </button>
                <button
                  type="button"
                  onClick={startAnalysis}
                  disabled={uploadedFiles.length === 0 || analyzing}
                  className="h-10 rounded-lg bg-black text-[10px] font-black text-[#CCFF00] disabled:bg-gray-100 disabled:text-gray-400"
                >
                  整理优化
                </button>
                <button
                  type="button"
                  onClick={confirmKnowledgeBase}
                  disabled={!knowledgeOptimized || knowledgeConfirmed || pendingKnowledgeIssues.length > 0}
                  className="h-10 rounded-lg bg-[#CCFF00] text-[10px] font-black text-black disabled:bg-gray-100 disabled:text-gray-400"
                >
                  {knowledgeConfirmed ? '已入库' : pendingKnowledgeIssues.length ? `待处理 ${pendingKnowledgeIssues.length}` : '确认入库'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showKnowledgeTree && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowKnowledgeTree(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="max-h-[82%] w-full overflow-y-auto rounded-t-lg bg-[#F5F7F9] p-3 pb-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-gray-950">资料树形分类</h2>
                  <p className="text-[10px] font-medium text-gray-500">AI 已按上货、内容和推广用途自动归档</p>
                </div>
                <button
                  type="button"
                  aria-label="关闭资料树形分类"
                  onClick={() => setShowKnowledgeTree(false)}
                  className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-700" />
                </button>
              </div>

              <div className="rounded-lg border border-gray-100 bg-white p-3">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-black text-gray-900">商品资料根目录</p>
                    <p className="text-[9px] font-bold text-gray-400">{knowledgeFileCount} 份原始资料 · {optimizedFileCount} 份已优化</p>
                  </div>
                  <span className={`rounded-lg px-2 py-1 text-[9px] font-black ${
                    knowledgeConfirmed ? 'bg-[#CCFF00] text-black' : 'bg-lime-50 text-lime-700'
                  }`}>
                    {knowledgeConfirmed ? '已入知识库' : '待确认入库'}
                  </span>
                </div>

                {duplicateFileGroups.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowDuplicateReview(true)}
                    className="mb-3 flex w-full items-center justify-between rounded-lg border border-amber-100 bg-amber-50/70 p-2 text-left"
                  >
                    <div>
                      <p className="text-[10px] font-black text-gray-900">重复资料待处理</p>
                      <p className="text-[9px] font-bold text-amber-700">发现 {duplicateFileGroups.length} 组疑似重复，需确认保留或 AI 合并</p>
                    </div>
                    <span className="rounded-lg bg-black px-2 py-1 text-[9px] font-black text-[#CCFF00]">查看</span>
                  </button>
                )}

                <div className="space-y-3">
                  {knowledgeTree.map((folder, folderIndex) => {
                    const isExpanded = expandedKnowledgeFolders.includes(folder.label);
                    return (
                      <div key={folder.label} className="relative pl-4">
                        <span className="absolute left-1 top-3 bottom-0 w-px bg-gray-200" />
                        <button
                          type="button"
                          onClick={() => toggleKnowledgeFolder(folder.label)}
                          className={`relative flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left ${
                            isExpanded ? 'border-lime-200 bg-lime-50/70' : 'border-gray-100 bg-gray-50'
                          }`}
                        >
                          <span className="absolute -left-3 top-1/2 h-px w-3 bg-gray-200" />
                          <ChevronRight className={`h-3.5 w-3.5 shrink-0 text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                          <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                            folderIndex === 0 ? 'bg-[#CCFF00]' : 'bg-white border border-gray-200'
                          }`}>
                            <FileText className="w-3.5 h-3.5 text-gray-800" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-black text-gray-900">{folder.label}</p>
                            <p className="text-[9px] font-bold text-gray-400">{folder.count} 份资料 · {folder.status}</p>
                          </div>
                        </button>
                        {isExpanded && (
                          <div className="ml-8 mt-1.5 space-y-1.5 border-l border-gray-100 pl-2">
                            {folder.children.map((child, childIndex) => {
                              const path = `${folder.label} / ${child}`;
                              const isSelected = selectedKnowledgePath === path;
                              const childFiles = getKnowledgeFiles(path);
                              return (
                                <div key={child} className="space-y-1">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedKnowledgePath(path)}
                                    aria-pressed={isSelected}
                                    className={`relative flex w-full items-center justify-between rounded-md px-2 py-1.5 border text-left ${
                                      isSelected ? 'border-[#CCFF00] bg-lime-50' : 'border-gray-100 bg-white'
                                    }`}
                                  >
                                    <span className="absolute -left-2 top-1/2 h-px w-2 bg-gray-200" />
                                    <span className="min-w-0 truncate text-[10px] font-bold text-gray-700">{child}</span>
                                    <span className="ml-2 flex shrink-0 items-center gap-1">
                                      {childFiles.length > 0 && (
                                        <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[8px] font-black text-gray-500">{childFiles.length} 份</span>
                                      )}
                                      <span className={`rounded px-1.5 py-0.5 text-[8px] font-black ${
                                        isSelected ? 'bg-black text-[#CCFF00]' : folderIndex === 2 || (folderIndex === 1 && childIndex > 0)
                                          ? 'bg-amber-50 text-amber-600'
                                          : 'bg-lime-50 text-lime-700'
                                      }`}>
                                        {isSelected ? '当前' : folderIndex === 2 || (folderIndex === 1 && childIndex > 0) ? '待优化' : '已归档'}
                                      </span>
                                    </span>
                                  </button>
                                  {isSelected && childFiles.length > 0 && (
                                    <div className="space-y-1 pl-2">
                                      {childFiles.map(file => (
                                        <div key={file.id} className="flex items-center gap-2 rounded-lg border border-gray-100 bg-gray-50 p-2">
                                          <button
                                            type="button"
                                            onClick={() => openKnowledgeFile(path, file)}
                                            className="min-w-0 flex-1 text-left"
                                          >
                                            <p className="truncate text-[10px] font-black text-gray-900">{file.name}</p>
                                            <p className="truncate text-[9px] font-bold text-gray-400">
                                              {file.summary}
                                              {file.duplicateGroup ? ' · 疑似重复' : ''}
                                            </p>
                                          </button>
                                          <span className={`shrink-0 rounded px-1.5 py-0.5 text-[8px] font-black ${
                                            file.status === '已优化' ? 'bg-lime-50 text-lime-700' : file.status === '需确认' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                                          }`}>
                                            {file.status}
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => optimizeKnowledgeFile(path, file)}
                                            className="h-7 shrink-0 rounded-lg bg-black px-2 text-[9px] font-black text-[#CCFF00]"
                                          >
                                            优化
                                          </button>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 rounded-lg border border-gray-100 bg-white p-3">
                <p className="text-[9px] font-black text-gray-400">当前目录</p>
                <p className="mt-1 text-[11px] font-black text-gray-900">{selectedKnowledgePath}</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => toast.message('已打开当前目录资料')}
                    className="h-9 rounded-lg bg-gray-100 text-[10px] font-black text-gray-700"
                  >
                    查看资料
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowKnowledgeTree(false);
                      setActiveKnowledgeIssue(null);
                      setAiOptimizePrompt(`优化「${selectedKnowledgePath}」中的资料`);
                      setShowAiOptimizeChat(true);
                    }}
                    className="h-9 rounded-lg bg-black text-[10px] font-black text-[#CCFF00]"
                  >
                    AI 优化当前目录
                  </button>
                </div>
              </div>

              {pendingKnowledgeIssues.length > 0 && (
              <div className="mt-3 rounded-lg border border-amber-100 bg-white p-3">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-black text-gray-900">待确认问题</p>
                  <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[8px] font-black text-amber-600">{pendingKnowledgeIssues.length} 项</span>
                </div>
                <div className="space-y-2">
                  {pendingKnowledgeIssues.map(issue => (
                    <button key={issue.title} type="button" onClick={() => {
                      setShowKnowledgeTree(false);
                      openKnowledgeIssue(issue.title);
                    }} className="w-full rounded-lg bg-amber-50/60 p-2 text-left">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-black text-gray-900">{issue.title}</p>
                        <span className="shrink-0 rounded bg-white px-1.5 py-0.5 text-[8px] font-black text-amber-600">{issue.level}</span>
                      </div>
                      <p className="mt-1 text-[9px] leading-4 font-medium text-gray-500">{issue.detail}</p>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowKnowledgeTree(false);
                    setShowAiOptimizeChat(true);
                  }}
                  className="mt-3 h-10 w-full rounded-lg bg-black text-[11px] font-black text-[#CCFF00] flex items-center justify-center gap-1"
                >
                  <Bot className="w-4 h-4" />
                  用 AI 继续优化
                </button>
              </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedKnowledgeFile && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedKnowledgeFile(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="w-full rounded-t-lg bg-[#F5F7F9] p-3 pb-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="min-w-0">
                  <h2 className="text-base font-black text-gray-950">查看资料文件</h2>
                  <p className="truncate text-[10px] font-medium text-gray-500">{selectedKnowledgePath}</p>
                </div>
                <button
                  type="button"
                  aria-label="关闭资料文件"
                  onClick={() => setSelectedKnowledgeFile(null)}
                  className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-700" />
                </button>
              </div>

              <div className="rounded-lg border border-gray-100 bg-white p-3">
                <div className="flex items-start gap-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-black">
                    <FileText className="h-5 w-5 text-[#CCFF00]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-black text-gray-950">{selectedKnowledgeFile.name}</p>
                    <p className="mt-1 text-[10px] font-bold text-gray-400">{selectedKnowledgeFile.type} · {selectedKnowledgeFile.size}</p>
                  </div>
                  <span className={`shrink-0 rounded px-2 py-1 text-[9px] font-black ${
                    selectedKnowledgeFile.status === '已优化' ? 'bg-lime-50 text-lime-700' : selectedKnowledgeFile.status === '需确认' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {selectedKnowledgeFile.status}
                  </span>
                </div>

                <div className="mt-3 rounded-lg bg-gray-50 p-2.5">
                  <p className="text-[10px] font-black text-gray-500">AI 摘要</p>
                  <p className="mt-1 text-[11px] leading-5 font-bold text-gray-800">{selectedKnowledgeFile.summary}</p>
                </div>

                {selectedKnowledgeFile.duplicateGroup && (
                  <button
                    type="button"
                    onClick={() => setShowDuplicateReview(true)}
                    className="mt-3 flex w-full items-center justify-between rounded-lg border border-amber-100 bg-amber-50 p-2 text-left"
                  >
                    <div>
                      <p className="text-[10px] font-black text-gray-900">疑似重复资料</p>
                      <p className="text-[9px] font-bold text-amber-700">建议先对比差异，再决定保留或合并</p>
                    </div>
                    <span className="rounded bg-white px-2 py-1 text-[9px] font-black text-amber-600">查看重复</span>
                  </button>
                )}

                <div className="mt-3 grid grid-cols-[1fr_1.2fr] gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedKnowledgeFile(null)}
                    className="h-10 rounded-lg bg-gray-100 text-[10px] font-black text-gray-600"
                  >
                    关闭
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      optimizeKnowledgeFile(selectedKnowledgePath, selectedKnowledgeFile);
                      setSelectedKnowledgeFile(null);
                    }}
                    className="h-10 rounded-lg bg-black text-[10px] font-black text-[#CCFF00] flex items-center justify-center gap-1"
                  >
                    <Sparkles className="w-4 h-4" />
                    AI 优化这份资料
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showDuplicateReview && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDuplicateReview(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="max-h-[82%] w-full overflow-y-auto rounded-t-lg bg-[#F5F7F9] p-3 pb-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-gray-950">重复资料处理</h2>
                  <p className="text-[10px] font-medium text-gray-500">相同文件保留一份，不同版本可 AI 合并成标准稿</p>
                </div>
                <button
                  type="button"
                  aria-label="关闭重复资料处理"
                  onClick={() => setShowDuplicateReview(false)}
                  className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-700" />
                </button>
              </div>

              <div className="space-y-3">
                {duplicateFileGroups.map(group => (
                  <div key={group.id} className="rounded-lg border border-gray-100 bg-white p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-black text-gray-950">{group.title}</p>
                        <p className="mt-1 text-[10px] font-bold text-gray-400">{group.type === 'same' ? '内容基本一致' : '内容存在差异'}</p>
                      </div>
                      <span className={`shrink-0 rounded px-2 py-1 text-[9px] font-black ${group.type === 'same' ? 'bg-lime-50 text-lime-700' : 'bg-amber-50 text-amber-600'}`}>
                        {group.type === 'same' ? '可去重' : '需对比'}
                      </span>
                    </div>

                    <div className="mt-3 space-y-1">
                      {group.files.map(fileName => (
                        <div key={fileName} className="flex items-center justify-between gap-2 rounded-lg bg-gray-50 p-2">
                          <span className="min-w-0 truncate text-[10px] font-black text-gray-800">{fileName}</span>
                          <button
                            type="button"
                            onClick={() => keepDuplicateFile(fileName)}
                            className="h-7 shrink-0 rounded-lg bg-white px-2 text-[9px] font-black text-gray-700"
                          >
                            保留
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-lime-50 p-2">
                        <p className="text-[9px] font-black text-lime-700">相同部分</p>
                        <p className="mt-1 text-[10px] leading-4 font-bold text-gray-700">{group.samePart}</p>
                      </div>
                      <div className="rounded-lg bg-amber-50 p-2">
                        <p className="text-[9px] font-black text-amber-700">不同部分</p>
                        <p className="mt-1 text-[10px] leading-4 font-bold text-gray-700">{group.diffPart}</p>
                      </div>
                    </div>

                    <div className="mt-3 rounded-lg border border-[#CCFF00]/40 bg-lime-50/70 p-2">
                      <p className="text-[9px] font-black text-lime-700">系统建议</p>
                      <p className="mt-1 text-[10px] leading-4 font-bold text-gray-800">{group.suggestion}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => mergeDuplicateByAi(group.title)}
                      className="mt-3 h-10 w-full rounded-lg bg-black text-[10px] font-black text-[#CCFF00] flex items-center justify-center gap-1"
                    >
                      <Bot className="w-4 h-4" />
                      AI 优化成一份标准资料
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAiOptimizeChat && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAiOptimizeChat(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="max-h-[82%] w-full overflow-y-auto rounded-t-lg bg-[#F5F7F9] p-3 pb-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-gray-950">AI 资料优化</h2>
                  <p className="text-[10px] font-medium text-gray-500">
                    {activeKnowledgeIssue ? `正在处理：${activeKnowledgeIssue}` : `当前目录：${selectedKnowledgePath}`}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="关闭 AI 资料优化"
                  onClick={() => setShowAiOptimizeChat(false)}
                  className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-700" />
                </button>
              </div>

              <div className="rounded-lg border border-gray-100 bg-white p-3">
                <div className="mb-3 rounded-lg bg-black p-3 text-white">
                  <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4 text-[#CCFF00]" />
                    <p className="text-xs font-black">AI 整理建议</p>
                  </div>
                  <p className="mt-2 text-[10px] leading-4 font-medium text-gray-300">
                    我已把资料分成基础资料、商品内容素材和推广转化素材。当前建议先确认类目口径，再补齐成本项，最后生成各渠道素材版本。
                  </p>
                </div>

                <div className="space-y-2">
                  {pendingKnowledgeIssues.map(issue => (
                    <button
                      key={issue.title}
                      type="button"
                      onClick={() => {
                        setActiveKnowledgeIssue(issue.title);
                        setAiOptimizePrompt(issue.title);
                      }}
                      className="w-full rounded-lg border border-gray-100 bg-gray-50 p-2 text-left"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-black text-gray-900">{issue.title}</p>
                        <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-black text-gray-500">{issue.level}</span>
                      </div>
                      <p className="mt-1 text-[9px] leading-4 font-medium text-gray-500">{issue.detail}</p>
                    </button>
                  ))}
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {['优化卖点', '补齐详情', '生成素材'].map(action => (
                    <button
                      key={action}
                      type="button"
                      onClick={() => setAiOptimizePrompt(action)}
                      className="h-8 rounded-lg bg-lime-50 text-[10px] font-black text-lime-700"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 rounded-lg border border-gray-100 bg-white p-2">
                <textarea
                  value={aiOptimizePrompt}
                  onChange={event => setAiOptimizePrompt(event.target.value)}
                  className="h-20 w-full resize-none rounded-lg bg-gray-50 p-2 text-xs font-medium text-gray-900 outline-none placeholder:text-gray-400"
                  placeholder="例如：把卖点改成适合微信小店的表达，并补齐团购笔记标题..."
                />
                <div className="mt-2 grid grid-cols-[1fr_1.2fr] gap-2">
                  <button
                    type="button"
                    onClick={() => setAiOptimizePrompt('')}
                    className="h-10 rounded-lg bg-gray-100 text-[10px] font-black text-gray-600"
                  >
                    清空
                  </button>
                  <button
                    type="button"
                    onClick={applyAiKnowledgeOptimization}
                    className="h-10 rounded-lg bg-black text-[10px] font-black text-[#CCFF00] flex items-center justify-center gap-1"
                  >
                    <Sparkles className="w-4 h-4" />
                    {activeKnowledgeIssue ? '应用并标记已处理' : '生成并应用优化'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSkuMatchResults && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSkuMatchResults(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="w-full rounded-t-lg bg-[#F5F7F9] p-3 pb-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-gray-950">商品库匹配结果</h2>
                  <p className="text-[10px] font-medium text-gray-500">{skuSearchQuery || formData.name || 'AI 自动识别'} · 发现 2 个候选</p>
                </div>
                <button
                  type="button"
                  aria-label="关闭商品库匹配结果"
                  onClick={() => setShowSkuMatchResults(false)}
                  className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-700" />
                </button>
              </div>

              <div className="space-y-2">
                {[
                  { name: 'Apple iPhone 15 Pro Max 256GB', code: 'ECO-202607-000128', match: '98%', category: '数码家电 > 手机通讯', brand: 'Apple' },
                  { name: 'iPhone 15 Pro Max 标准版', code: 'ECO-202607-000091', match: '86%', category: '数码家电 > 手机通讯', brand: 'Apple' }
                ].map((item, index) => (
                  <div key={item.code} className={`rounded-lg border bg-white p-3 ${index === 0 ? 'border-[#CCFF00]' : 'border-gray-100'}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded bg-[#CCFF00] px-1.5 py-0.5 text-[8px] font-black text-black">{item.match}</span>
                          <span className="truncate font-mono text-[9px] font-black text-gray-400">{item.code}</span>
                        </div>
                        <p className="mt-1 text-sm font-black text-gray-950">{item.name}</p>
                        <p className="mt-1 text-[10px] font-bold text-gray-500">{item.brand} · {item.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={applyStandardProduct}
                        className="h-8 shrink-0 rounded-lg bg-black px-3 text-[10px] font-black text-[#CCFF00]"
                      >
                        采用
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPreview && canPreview && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPreview(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="w-full rounded-t-lg bg-[#F5F7F9] p-3 pb-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-gray-950">商品预览</h2>
                  <p className="text-[10px] font-medium text-gray-500">提交审核前的商品卡展示</p>
                </div>
                <button
                  type="button"
                  aria-label="关闭商品预览"
                  onClick={() => setShowPreview(false)}
                  className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-700" />
                </button>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="rounded-md bg-[#CCFF00] px-1.5 py-0.5 text-[10px] font-black text-black">#UP</span>
                    <span className="truncate font-mono text-[10px] font-black text-gray-400">{productDisplayCode}</span>
                    <span className="shrink-0 text-[9px] font-black text-purple-600">·生态</span>
                  </div>
                  <span className="rounded-md bg-gray-100 px-2 py-1 text-[10px] font-black text-gray-600">预览</span>
                </div>

                <div className="flex gap-3">
                  <div className="w-24 h-24 shrink-0 rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-center">
                    <Package className="w-9 h-9 text-gray-300" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[17px] leading-6 font-black text-gray-950 line-clamp-2">{productName}</h3>
                    <p className="mt-0.5 text-[10px] font-bold text-gray-400">{formData.brand} · {formData.category}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      <span className="rounded-md bg-black px-2 py-1 text-[10px] font-black text-[#CCFF00]">
                        {formData.productType === 'combo' ? '组合商品' : formData.productType === 'virtual' ? '虚拟商品' : formData.productType === 'service' ? '服务商品' : '普通实物'}
                      </span>
                      <span className="rounded-md border border-gray-200 bg-gray-50 px-2 py-1 text-[10px] font-black text-gray-600">供应商自营</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-gray-100 pt-3">
                  <div>
                    <span className="inline-flex rounded border border-black bg-[#CCFF00] px-1.5 text-[10px] font-black">供货价</span>
                    <p className="mt-1 text-lg leading-none font-black">{formatMoney(costPrice)}</p>
                  </div>
                  <div>
                    <span className="inline-flex rounded border border-black bg-[#CCFF00] px-1.5 text-[10px] font-black">建议价</span>
                    <p className="mt-1 text-lg leading-none font-black">{formatMoney(suggestedRetailPrice)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-500">参考毛利率</p>
                    <p className="mt-1 text-lg leading-none font-black text-lime-700">{grossMargin}%</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showVersionHistory && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowVersionHistory(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="w-full max-h-[72%] overflow-y-auto rounded-t-lg bg-[#F5F7F9] p-3 pb-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-gray-950">版本记录</h2>
                  <p className="text-[10px] font-medium text-gray-500">查看标准详情母版的修改与恢复记录</p>
                </div>
                <button
                  type="button"
                  aria-label="关闭版本记录"
                  onClick={() => setShowVersionHistory(false)}
                  className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-700" />
                </button>
              </div>

              {!detailGenerated ? (
                <div className="rounded-lg border border-dashed border-gray-200 bg-white p-6 text-center">
                  <Clock3 className="mx-auto w-6 h-6 text-gray-300" />
                  <p className="mt-2 text-xs font-black text-gray-700">暂无版本记录</p>
                  <p className="mt-1 text-[10px] font-medium text-gray-500">创建标准详情母版后，系统会自动保存修改记录。</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {[
                    { version: 'v1', time: '刚刚', note: '生成渠道适配前的当前母版', current: true },
                    { version: 'v0.9', time: '今天 14:20', note: '优化核心卖点与规格参数', current: false },
                    { version: 'v0.8', time: '昨天 18:45', note: '首次 AI 生成详情草稿', current: false }
                  ].map(item => (
                    <div key={item.version} className={`rounded-lg border p-3 flex items-center gap-2 ${item.current ? 'border-lime-200 bg-lime-50' : 'border-gray-100 bg-white'}`}>
                      <div className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center ${item.current ? 'bg-[#CCFF00]' : 'bg-gray-100'}`}>
                        <Clock3 className="w-4 h-4 text-gray-800" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <p className="text-[11px] font-black text-gray-900">标准详情母版 {item.version}</p>
                          {item.current && <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-black text-lime-700">当前</span>}
                        </div>
                        <p className="mt-0.5 truncate text-[9px] font-medium text-gray-500">{item.note} · {item.time}</p>
                      </div>
                      {item.current ? (
                        <button type="button" onClick={() => toast.message('正在预览当前母版')} className="h-8 shrink-0 rounded-lg border border-gray-200 bg-white px-3 text-[9px] font-black text-gray-600">预览</button>
                      ) : (
                        <button type="button" onClick={() => toast.success(`已恢复到 ${item.version}`)} className="h-8 shrink-0 rounded-lg bg-black px-3 text-[9px] font-black text-[#CCFF00]">恢复</button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
