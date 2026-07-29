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
  ShieldCheck,
  GripVertical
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

type MaterialAssetState = 'empty' | 'uploaded' | 'ai';
type MainImageActionTarget = { index: number; label: string; state: MaterialAssetState };
type MainImageConversationMessage = { role: 'assistant' | 'user'; text: string };
type PendingMainImageUpload = { index: number; label: string; fileName: string; preview?: string; aiReady: boolean; aiMode: boolean };

const MATERIALS_PER_GROUP = 5;

const BASE_MATERIAL_GROUPS = [
  { id: 'main', label: '商品主图', description: '封面、白底、角度与核心卖点图', required: true, kind: 'image' },
  { id: 'scene', label: '场景图', description: '真实使用场景、人群与氛围表达', required: false, kind: 'image' },
  { id: 'detail', label: '详情图', description: '参数、材质、工艺与购买理由', required: true, kind: 'image' },
  { id: 'video', label: '商品视频', description: '功能演示、开箱、口播与短视频素材', required: false, kind: 'video' },
] as const;

const MAIN_MATERIAL_GROUP = BASE_MATERIAL_GROUPS[0];
const CONTENT_MATERIAL_GROUPS = BASE_MATERIAL_GROUPS.filter(group => group.id !== 'main' && group.id !== 'detail');
const getMaterialSlotId = (groupId: string, index: number) => `${groupId}::${index}`;
const MAIN_IMAGE_SLOT_LABELS = ['封面主图', '白底展示', '细节展示', '多角度展示', '核心卖点'];
const BASIC_VISUAL_ASSET_GROUPS = [
  {
    id: 'marketing-main',
    label: '营销主图',
    description: '投放、种草与活动主视觉',
    labels: ['利益点主图', '场景转化图', '活动氛围图'],
    slotClass: 'w-[112px] aspect-[3/4]'
  },
  {
    id: 'marketing-banner',
    label: '营销 Banner',
    description: '渠道横幅、利益点与活动头图',
    labels: ['品牌横幅', '利益点横幅', '活动横幅'],
    slotClass: 'w-[176px] aspect-[16/7]'
  },
  {
    id: 'detail-page',
    label: '商品详情页图',
    description: '详情首屏、卖点、参数、场景与服务保障',
    labels: ['详情首屏', '核心卖点', '参数说明', '使用场景', '服务保障'],
    slotClass: 'w-[116px] aspect-square'
  }
] as const;
const getAssetSlotCount = (groupId: string) => BASIC_VISUAL_ASSET_GROUPS.find(group => group.id === groupId)?.labels.length || MATERIALS_PER_GROUP;

const recognizeMainImageSlot = (fileName: string) => {
  const name = fileName.toLowerCase();
  if (['白底', 'white', 'whitebg', 'background'].some(keyword => name.includes(keyword))) return 1;
  if (['细节', 'detail', 'closeup', 'close-up'].some(keyword => name.includes(keyword))) return 2;
  if (['角度', '多角度', 'angle', 'view'].some(keyword => name.includes(keyword))) return 3;
  if (['卖点', 'selling', 'feature', 'highlight'].some(keyword => name.includes(keyword))) return 4;
  if (['封面', '主图', 'cover', 'main', 'hero'].some(keyword => name.includes(keyword))) return 0;
  return null;
};

export function MiniSelfUpload({ onBack }: MiniSelfUploadProps) {
  const [activeTab, setActiveTab] = useState('basic');
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const [, setContentFiles] = useState<any[]>([]);
  const [materialAssets, setMaterialAssets] = useState<Record<string, MaterialAssetState>>({});
  const [materialAssetPreviews, setMaterialAssetPreviews] = useState<Record<string, string>>({});
  const [selectedMaterialSlot, setSelectedMaterialSlot] = useState<string>(getMaterialSlotId('main', 0));
  const [showMaterialGenerator, setShowMaterialGenerator] = useState(false);
  const [showMainImageOptimizer, setShowMainImageOptimizer] = useState(false);
  const [mainImageActionTarget, setMainImageActionTarget] = useState<MainImageActionTarget | null>(null);
  const [mainImageAiTarget, setMainImageAiTarget] = useState<MainImageActionTarget | null>(null);
  const [pendingMainImageUpload, setPendingMainImageUpload] = useState<PendingMainImageUpload | null>(null);
  const [batchUploadGroupId, setBatchUploadGroupId] = useState<string | null>(null);
  const [draggedMainImageIndex, setDraggedMainImageIndex] = useState<number | null>(null);
  const [recognizedMainImageSlots, setRecognizedMainImageSlots] = useState<string[]>([]);
  const [showKnowledgeImageImport, setShowKnowledgeImageImport] = useState(false);
  const [selectedKnowledgeImageNames, setSelectedKnowledgeImageNames] = useState<string[]>([]);
  const [mainImageAiPrompt, setMainImageAiPrompt] = useState('');
  const [mainImageConversation, setMainImageConversation] = useState<MainImageConversationMessage[]>([]);
  const [mainImageBackground, setMainImageBackground] = useState('pure-white');
  const [mainImageOptimizeScope, setMainImageOptimizeScope] = useState<'current' | 'all'>('current');
  const [mainImageEnhancements, setMainImageEnhancements] = useState<string[]>(['主体居中', '增强清晰度']);
  const [mainImageOptimizing, setMainImageOptimizing] = useState(false);
  const [optimizedMainImageSlots, setOptimizedMainImageSlots] = useState<string[]>([]);
  const [materialPrompt, setMaterialPrompt] = useState('突出商品核心卖点，保持品牌视觉和商品真实规格一致。');
  const [aiMaterialGroup, setAiMaterialGroup] = useState<string>('scene');
  const [generatingMaterials, setGeneratingMaterials] = useState(false);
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
  const materialInputRef = useRef<HTMLInputElement>(null);
  const mainImageReferenceInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map(file => ({
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
        type: file.type.includes('image') ? 'image' : file.type.includes('pdf') ? 'pdf' : 'doc',
        preview: file.type.includes('image') ? URL.createObjectURL(file) : undefined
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
        type: file.type.includes('video') ? 'video' : 'image',
        preview: file.type.includes('image') ? URL.createObjectURL(file) : undefined
      }));
      const [groupId, indexText] = selectedMaterialSlot.split('::');
      const startIndex = Number(indexText) || 0;
      if (batchUploadGroupId === groupId) {
        const imageFiles = newFiles.filter(file => file.type === 'image');
        const slotCount = getAssetSlotCount(groupId);
        const occupiedSlots = new Set(Array.from({ length: slotCount }, (_, index) => index)
          .filter(index => materialAssets[getMaterialSlotId(groupId, index)] && materialAssets[getMaterialSlotId(groupId, index)] !== 'empty'));
        const assignedSlots = new Set<number>();
        const assignments = imageFiles.slice(0, slotCount).flatMap(file => {
          const recognizedIndex = groupId === 'main' ? recognizeMainImageSlot(file.name) : null;
          const fallbackIndex = Array.from({ length: slotCount }, (_, index) => index)
            .find(index => !occupiedSlots.has(index) && !assignedSlots.has(index));
          const targetIndex = recognizedIndex !== null && !occupiedSlots.has(recognizedIndex) && !assignedSlots.has(recognizedIndex)
            ? recognizedIndex
            : fallbackIndex;
          if (targetIndex === undefined) return [];
          assignedSlots.add(targetIndex);
          return [{ file, index: targetIndex }];
        });
        setBatchUploadGroupId(null);
        e.target.value = '';
        if (assignments.length === 0) {
          toast.error('没有可用的图片位置，请替换已有图片');
          return;
        }
        setMaterialAssets(current => assignments.reduce<Record<string, MaterialAssetState>>(
          (next, assignment) => ({ ...next, [getMaterialSlotId(groupId, assignment.index)]: 'uploaded' }),
          current
        ));
        setMaterialAssetPreviews(current => assignments.reduce<Record<string, string>>(
          (next, assignment) => assignment.file.preview ? { ...next, [getMaterialSlotId(groupId, assignment.index)]: assignment.file.preview } : next,
          current
        ));
        if (groupId === 'main') {
          setRecognizedMainImageSlots(current => Array.from(new Set([
            ...current,
            ...assignments.map(assignment => getMaterialSlotId('main', assignment.index))
          ])));
        }
        const groupLabel = groupId === 'main' ? '商品主图' : BASIC_VISUAL_ASSET_GROUPS.find(group => group.id === groupId)?.label || '商品素材';
        toast.success(`${groupId === 'main' ? '已自动识别并放入' : '已批量添加'} ${assignments.length} 张${groupLabel}`);
        return;
      }
      if (groupId === 'main') {
        const file = newFiles[0];
        if (file.type !== 'image') {
          toast.error('商品主图仅支持 JPG、PNG 等图片文件');
          e.target.value = '';
          return;
        }
        const labels = MAIN_IMAGE_SLOT_LABELS;
        setPendingMainImageUpload({
          index: startIndex,
          label: labels[startIndex] || '商品主图',
          fileName: file.name,
          preview: file.preview,
          aiReady: false,
          aiMode: true
        });
        setMainImageAiTarget({ index: startIndex, label: labels[startIndex] || '商品主图', state: 'uploaded' });
        setMainImageOptimizeScope('current');
        setMainImageAiPrompt('');
        setMainImageConversation([
          { role: 'assistant', text: '想怎么优化这张图？' }
        ]);
        e.target.value = '';
        return;
      }
      const availableCount = Math.max(getAssetSlotCount(groupId) - startIndex, 0);
      const filesForGroup = newFiles.slice(0, availableCount);
      const group = BASE_MATERIAL_GROUPS.find(item => item.id === groupId) || BASIC_VISUAL_ASSET_GROUPS.find(item => item.id === groupId);

      if (filesForGroup.length === 0) {
        toast.error('当前分类的 5 个素材位已满，请替换已有素材');
        return;
      }

      setContentFiles(prev => [...prev, ...filesForGroup]);
      setMaterialAssets(current => filesForGroup.reduce<Record<string, MaterialAssetState>>(
        (next, _, fileIndex) => ({ ...next, [getMaterialSlotId(groupId, startIndex + fileIndex)]: 'uploaded' }),
        current
      ));
      setMaterialAssetPreviews(current => filesForGroup.reduce<Record<string, string>>(
        (next, file, fileIndex) => file.preview ? { ...next, [getMaterialSlotId(groupId, startIndex + fileIndex)]: file.preview } : next,
        current
      ));
      toast.success(`已添加 ${filesForGroup.length} 个文件到「${group?.label || '商品素材'}」`);
    }
  };

  const startMaterialUpload = (groupId: string, preferredIndex?: number) => {
    setBatchUploadGroupId(null);
    const firstEmptyIndex = Array.from({ length: getAssetSlotCount(groupId) }, (_, index) => index)
      .find(index => !materialAssets[getMaterialSlotId(groupId, index)] || materialAssets[getMaterialSlotId(groupId, index)] === 'empty');
    setSelectedMaterialSlot(getMaterialSlotId(groupId, preferredIndex ?? firstEmptyIndex ?? 0));
    materialInputRef.current?.click();
  };

  const startMainImageBatchUpload = () => {
    startAssetBatchUpload('main');
  };

  const startAssetBatchUpload = (groupId: string) => {
    setBatchUploadGroupId(groupId);
    setSelectedMaterialSlot(getMaterialSlotId(groupId, 0));
    materialInputRef.current?.click();
  };

  const moveMainImage = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex) return;
    const fromSlotId = getMaterialSlotId('main', fromIndex);
    const toSlotId = getMaterialSlotId('main', toIndex);
    setMaterialAssets(current => ({
      ...current,
      [fromSlotId]: current[toSlotId] || 'empty',
      [toSlotId]: current[fromSlotId] || 'empty'
    }));
    setMaterialAssetPreviews(current => {
      const next = { ...current };
      const fromPreview = current[fromSlotId];
      const toPreview = current[toSlotId];
      if (toPreview) next[fromSlotId] = toPreview; else delete next[fromSlotId];
      if (fromPreview) next[toSlotId] = fromPreview; else delete next[toSlotId];
      return next;
    });
    setOptimizedMainImageSlots(current => {
      const fromOptimized = current.includes(fromSlotId);
      const toOptimized = current.includes(toSlotId);
      const next = current.filter(slotId => slotId !== fromSlotId && slotId !== toSlotId);
      if (toOptimized) next.push(fromSlotId);
      if (fromOptimized) next.push(toSlotId);
      return next;
    });
    setRecognizedMainImageSlots(current => {
      const fromRecognized = current.includes(fromSlotId);
      const toRecognized = current.includes(toSlotId);
      const next = current.filter(slotId => slotId !== fromSlotId && slotId !== toSlotId);
      if (toRecognized) next.push(fromSlotId);
      if (fromRecognized) next.push(toSlotId);
      return next;
    });
    toast.success(`已调整为 ${MAIN_IMAGE_SLOT_LABELS[toIndex]}`);
  };

  const confirmPendingMainImageUpload = () => {
    if (!pendingMainImageUpload) return;
    const slotId = getMaterialSlotId('main', pendingMainImageUpload.index);
    setMaterialAssets(current => ({ ...current, [slotId]: pendingMainImageUpload.aiReady ? 'ai' : 'uploaded' }));
    setMaterialAssetPreviews(current => pendingMainImageUpload.preview
      ? { ...current, [slotId]: pendingMainImageUpload.preview }
      : current
    );
    if (pendingMainImageUpload.aiReady) {
      setOptimizedMainImageSlots(current => Array.from(new Set([...current, slotId])));
    }
    setRecognizedMainImageSlots(current => current.filter(item => item !== slotId));
    toast.success(`${pendingMainImageUpload.aiReady ? 'AI 优化草稿已' : '图片已'}上传到「${pendingMainImageUpload.label}」`);
    setPendingMainImageUpload(null);
  };

  const openMainImageAiDialog = (target: MainImageActionTarget | null, scope: 'current' | 'all') => {
    const targetLabel = target?.label || '全部商品主图';
    setMainImageAiTarget(target);
    setMainImageOptimizeScope(scope);
    setMainImageAiPrompt('');
    setMainImageConversation([
      {
        role: 'assistant',
        text: target?.state === 'empty'
          ? `我会为「${targetLabel}」生成 800 × 800 商品图草稿。告诉我想突出的卖点、背景或构图。`
          : `我会以「${targetLabel}」原图为基础进行优化。告诉我需要保留或调整的内容。`
      }
    ]);
    setShowMainImageOptimizer(true);
  };

  const openPendingMainImageAiEditor = () => {
    if (!pendingMainImageUpload) return;
    const target = { index: pendingMainImageUpload.index, label: pendingMainImageUpload.label, state: 'uploaded' as MaterialAssetState };
    setMainImageAiTarget(target);
    setMainImageOptimizeScope('current');
    setMainImageAiPrompt('');
    setMainImageConversation([
      { role: 'assistant', text: '想怎么优化这张图？' }
    ]);
    setPendingMainImageUpload(current => current ? { ...current, aiMode: true } : current);
  };

  const sendMainImageAiPrompt = () => {
    const prompt = mainImageAiPrompt.trim();
    if (!prompt) return;
    setMainImageConversation(current => [
      ...current,
      { role: 'user', text: prompt },
      { role: 'assistant', text: '已记录，我会保持商品主体、规格和品牌信息一致，并生成可审核草稿。' }
    ]);
    setMainImageAiPrompt('');
  };

  const importKnowledgeImages = () => {
    const selectedImages = uploadedFiles
      .filter(file => file.type === 'image' && selectedKnowledgeImageNames.includes(file.name))
      .slice(0, MATERIALS_PER_GROUP);
    if (selectedImages.length === 0) return;
    setMaterialAssets(current => selectedImages.reduce<Record<string, MaterialAssetState>>(
      (next, _, index) => ({ ...next, [getMaterialSlotId('main', index)]: 'uploaded' }),
      current
    ));
    setMaterialAssetPreviews(current => selectedImages.reduce<Record<string, string>>(
      (next, file, index) => file.preview ? { ...next, [getMaterialSlotId('main', index)]: file.preview } : next,
      current
    ));
    setShowKnowledgeImageImport(false);
    toast.success(`已从知识库导入 ${selectedImages.length} 张商品主图`);
  };

  const handleMainImageReferenceUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!mainImageActionTarget || !event.target.files?.length) return;
    const slotId = getMaterialSlotId('main', mainImageActionTarget.index);
    const target = { ...mainImageActionTarget, state: 'uploaded' as MaterialAssetState };
    setMaterialAssets(current => ({ ...current, [slotId]: 'uploaded' }));
    setMaterialAssetPreviews(current => ({ ...current, [slotId]: URL.createObjectURL(event.target.files[0]) }));
    setMainImageActionTarget(null);
    openMainImageAiDialog(target, 'current');
    toast.success(`已添加「${target.label}」参考图，可继续通过 AI 对话生成草稿`);
    event.target.value = '';
  };

  const fillMaterialGroup = (groupId: string) => {
    const emptySlotIds = Array.from({ length: getAssetSlotCount(groupId) }, (_, index) => getMaterialSlotId(groupId, index))
      .filter(slotId => !materialAssets[slotId] || materialAssets[slotId] === 'empty');
    const group = BASE_MATERIAL_GROUPS.find(item => item.id === groupId) || BASIC_VISUAL_ASSET_GROUPS.find(item => item.id === groupId);
    if (emptySlotIds.length === 0) {
      toast.message(`「${group?.label || '当前分类'}」的 5 个素材位已齐全`);
      return;
    }
    setMaterialAssets(current => emptySlotIds.reduce<Record<string, MaterialAssetState>>((next, id) => ({ ...next, [id]: 'ai' }), current));
    toast.success(`已为「${group?.label || '当前分类'}」生成 ${emptySlotIds.length} 项素材草稿，请逐项确认后入库`);
  };

  const toggleMainImageEnhancement = (enhancement: string) => {
    setMainImageEnhancements(current => current.includes(enhancement)
      ? current.filter(item => item !== enhancement)
      : [...current, enhancement]);
  };

  const applyMainImageOptimization = () => {
    const currentSlot = mainImageAiTarget
      ? getMaterialSlotId('main', mainImageAiTarget.index)
      : selectedMaterialSlot.startsWith('main::') ? selectedMaterialSlot : getMaterialSlotId('main', 0);
    const targetSlotIds = mainImageOptimizeScope === 'all'
      ? Array.from({ length: MATERIALS_PER_GROUP }, (_, index) => getMaterialSlotId('main', index))
      : [currentSlot];
    const backgroundName = ({ 'pure-white': '纯白', 'warm-white': '暖白', 'soft-gray': '浅灰', charcoal: '深灰' } as Record<string, string>)[mainImageBackground];

    setMainImageOptimizing(true);
    window.setTimeout(() => {
      if (pendingMainImageUpload && mainImageAiTarget && pendingMainImageUpload.index === mainImageAiTarget.index) {
        setPendingMainImageUpload(current => current ? { ...current, aiReady: true } : current);
        setMainImageOptimizing(false);
        setShowMainImageOptimizer(false);
        setMainImageAiTarget(null);
        setMainImageConversation([]);
        toast.success(`已按${backgroundName}底色生成优化草稿，请确认上传`);
        return;
      }
      setMaterialAssets(current => targetSlotIds.reduce<Record<string, MaterialAssetState>>((next, slotId) => (
        next[slotId] && next[slotId] !== 'empty' ? next : { ...next, [slotId]: 'ai' }
      ), current));
      setOptimizedMainImageSlots(current => Array.from(new Set([
        ...current,
        ...targetSlotIds.filter(slotId => materialAssets[slotId] && materialAssets[slotId] !== 'empty')
      ])));
      setMainImageOptimizing(false);
      setShowMainImageOptimizer(false);
      setMainImageAiTarget(null);
      setMainImageConversation([]);
      toast.success(`已按${backgroundName}底色生成商品主图优化草稿`);
    }, 650);
  };

  const generateMaterialDrafts = () => {
    const emptySlotIds = Array.from({ length: getAssetSlotCount(aiMaterialGroup) }, (_, index) => getMaterialSlotId(aiMaterialGroup, index))
      .filter(slotId => !materialAssets[slotId] || materialAssets[slotId] === 'empty');
    const group = BASE_MATERIAL_GROUPS.find(item => item.id === aiMaterialGroup);

    if (emptySlotIds.length === 0) {
      toast.message(`「${group?.label || '当前分类'}」的 5 个素材位已齐全`);
      return;
    }
    setGeneratingMaterials(true);
    window.setTimeout(() => {
      setMaterialAssets(current => emptySlotIds.reduce<Record<string, MaterialAssetState>>((next, id) => ({ ...next, [id]: 'ai' }), current));
      setGeneratingMaterials(false);
      setShowMaterialGenerator(false);
      toast.success(`已为「${group?.label || '当前分类'}」生成 ${emptySlotIds.length} 项素材草稿，请逐项确认后入库`);
    }, 700);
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
  const materialGroupCounts = BASE_MATERIAL_GROUPS.reduce<Record<string, number>>((counts, group) => {
    counts[group.id] = Array.from({ length: MATERIALS_PER_GROUP }, (_, index) => materialAssets[getMaterialSlotId(group.id, index)])
      .filter(state => state && state !== 'empty').length;
    return counts;
  }, {});
  const contentMaterialAssetCount = CONTENT_MATERIAL_GROUPS.reduce((total, group) => total + materialGroupCounts[group.id], 0);
  const knowledgeImageFiles = uploadedFiles.filter(file => file.type === 'image' && file.preview);
  const contentComplete = CONTENT_MATERIAL_GROUPS.filter(group => group.required)
    .every(group => materialGroupCounts[group.id] === MATERIALS_PER_GROUP) && detailGenerated;
  const contentVersionCount = (detailGenerated ? 1 : 0) + channelVersions.length;
  const completionItems = [
    { label: '基础', done: Boolean(formData.name && formData.brand && materialGroupCounts.main === MATERIALS_PER_GROUP) },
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

  const renderBasicVisualAssetGroup = (group: typeof BASIC_VISUAL_ASSET_GROUPS[number]) => {
    const filledCount = group.labels.filter((_, index) => {
      const state = materialAssets[getMaterialSlotId(group.id, index)];
      return state && state !== 'empty';
    }).length;
    return (
      <div key={group.id} className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-start gap-2">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-lime-50 text-lime-700"><ImageIcon className="h-4 w-4" /></span>
            <div className="min-w-0">
              <h3 className="text-sm font-black text-gray-950">{group.label}</h3>
              <p className="mt-0.5 text-[9px] font-medium text-gray-400">{group.description}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" onClick={() => startAssetBatchUpload(group.id)} className="flex h-7 items-center justify-center gap-1 rounded-md border border-gray-200 bg-white px-2 text-[9px] font-black text-gray-700" aria-label={`批量上传${group.label}`}><Upload className="h-3.5 w-3.5" />批量</button>
            <button type="button" onClick={() => fillMaterialGroup(group.id)} className="flex h-7 items-center justify-center gap-1 rounded-md bg-black px-2 text-[9px] font-black text-[#CCFF00]" aria-label={`AI生成${group.label}`}><Sparkles className="h-3.5 w-3.5" />AI生成</button>
          </div>
        </div>
        <div className="mt-3 -mr-3 overflow-hidden">
          <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto pr-3 no-scrollbar">
            {group.labels.map((label, index) => {
              const slotId = getMaterialSlotId(group.id, index);
              const state = materialAssets[slotId] || 'empty';
              const preview = materialAssetPreviews[slotId];
              return (
                <div key={slotId} className={`relative flex shrink-0 snap-start flex-col items-center justify-center overflow-hidden rounded-md border border-dashed ${group.slotClass} ${state === 'empty' ? 'border-gray-200 bg-gray-50' : state === 'ai' ? 'border-lime-300 bg-lime-50' : 'border-sky-200 bg-sky-50'}`}>
                  {preview && <img src={preview} alt={`${label}预览`} className="absolute inset-0 h-full w-full object-cover" />}
                  {preview && <span className="absolute inset-0 bg-black/10" />}
                  <span className={`absolute right-2 top-2 rounded px-1 py-0.5 text-[8px] font-black ${preview ? 'bg-black/60 text-white' : 'text-gray-400'}`}>{index + 1}/{group.labels.length}</span>
                  {state === 'empty' ? (
                    <button type="button" onClick={() => startMaterialUpload(group.id, index)} className="absolute inset-0 flex flex-col items-center justify-center" aria-label={`添加${label}`}><Plus className="h-5 w-5 text-gray-400" /><span className="mt-1 text-[9px] font-black text-gray-400">{label}</span></button>
                  ) : (
                    <>
                      {!preview && <ImageIcon className={`h-5 w-5 ${state === 'ai' ? 'text-lime-700' : 'text-sky-700'}`} />}
                      <span className={`relative mt-1 rounded px-1.5 py-0.5 text-[8px] font-black ${preview ? 'bg-black/65 text-white' : state === 'ai' ? 'bg-lime-100 text-lime-800' : 'bg-sky-100 text-sky-800'}`}>{state === 'ai' ? 'AI草稿' : '已上传'}</span>
                      <div className="absolute bottom-1.5 left-1.5 right-1.5 z-10 grid grid-cols-2 gap-1">
                        <button type="button" onClick={() => startMaterialUpload(group.id, index)} className="flex h-7 items-center justify-center gap-1 rounded bg-white/95 text-[8px] font-black text-gray-800"><Upload className="h-3 w-3" />替换</button>
                        <button type="button" onClick={() => { setMaterialAssets(current => ({ ...current, [slotId]: 'ai' })); toast.success(`已生成「${label}」AI 优化草稿`); }} className="flex h-7 items-center justify-center gap-1 rounded bg-black/95 text-[8px] font-black text-[#CCFF00]"><Sparkles className="h-3 w-3" />AI优化</button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-2 text-[8px] font-medium text-gray-400">已完成 {filledCount}/{group.labels.length}</p>
      </div>
    );
  };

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
      <input
        ref={materialInputRef}
        id="product-content-upload"
        type="file"
        multiple
        accept="image/*,video/*"
        onChange={handleContentFileUpload}
        className="hidden"
      />
      <input
        ref={mainImageReferenceInputRef}
        type="file"
        accept="image/*"
        onChange={handleMainImageReferenceUpload}
        className="hidden"
      />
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

              {/* 商品主体属于基础资料，不在商品内容中重复维护。 */}
              <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-start gap-2">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-lime-50 text-lime-700">
                      <ImageIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-black text-gray-950">商品主图</h3>
                        <span className="rounded bg-[#CCFF00] px-1 py-0.5 text-[8px] font-black text-black">必填</span>
                      </div>
                      <p className="mt-0.5 text-[9px] font-medium text-gray-400">800 × 800 px · JPG/PNG · 单张不超过 10 MB</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button type="button" onClick={startMainImageBatchUpload} className="flex h-7 items-center justify-center gap-1 rounded-md border border-gray-200 bg-white px-2 text-[9px] font-black text-gray-700" aria-label="批量上传商品主图">
                      <Upload className="h-3.5 w-3.5" />批量
                    </button>
                    <button type="button" onClick={() => openMainImageAiDialog(null, 'all')} className="flex h-7 items-center justify-center gap-1 rounded-md bg-black px-2 text-[9px] font-black text-[#CCFF00]" aria-label="AI优化商品主图">
                      <Sparkles className="h-3.5 w-3.5" />AI优化
                    </button>
                  </div>
                </div>
                {knowledgeImageFiles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => { setSelectedKnowledgeImageNames(knowledgeImageFiles.slice(0, MATERIALS_PER_GROUP).map(file => file.name)); setShowKnowledgeImageImport(true); }}
                    className="mt-2 flex h-8 w-full items-center justify-between rounded-md border border-lime-200 bg-lime-50 px-2.5 text-left"
                  >
                    <span className="flex items-center gap-1.5 text-[10px] font-black text-lime-800"><ImageIcon className="h-3.5 w-3.5" />从知识库导入主图</span>
                    <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-black text-lime-700">识别到 {knowledgeImageFiles.length} 张图片</span>
                  </button>
                )}
                <div className="mt-3 -mr-3 overflow-hidden">
                  <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto pr-3 no-scrollbar">
                  {['封面主图', '白底展示', '细节展示', '多角度展示', '核心卖点'].map((label, index) => {
                    const slotId = getMaterialSlotId(MAIN_MATERIAL_GROUP.id, index);
                    const materialState = materialAssets[slotId] || 'empty';
                    const preview = materialAssetPreviews[slotId];
                    const optimized = optimizedMainImageSlots.includes(slotId);
                    const recognized = recognizedMainImageSlots.includes(slotId);
                    return (
                      <div
                        key={slotId}
                        draggable={materialState !== 'empty'}
                        onDragStart={event => {
                          if (materialState === 'empty') return;
                          event.dataTransfer.effectAllowed = 'move';
                          event.dataTransfer.setData('text/plain', String(index));
                          setDraggedMainImageIndex(index);
                        }}
                        onDragOver={event => {
                          if (draggedMainImageIndex !== null) event.preventDefault();
                        }}
                        onDrop={event => {
                          event.preventDefault();
                          const fromIndex = draggedMainImageIndex ?? Number(event.dataTransfer.getData('text/plain'));
                          if (!Number.isNaN(fromIndex)) moveMainImage(fromIndex, index);
                          setDraggedMainImageIndex(null);
                        }}
                        onDragEnd={() => setDraggedMainImageIndex(null)}
                        title={materialState === 'empty' ? undefined : '拖动调整图片顺序'}
                        className={`relative flex aspect-square shrink-0 snap-start flex-col items-center justify-center overflow-hidden rounded-md border border-dashed transition-colors ${index === 0 ? 'w-[132px]' : 'w-[116px]'} ${materialState === 'empty' ? 'border-gray-200 bg-gray-50 hover:border-[#CCFF00]' : materialState === 'ai' ? 'border-lime-300 bg-lime-50 cursor-grab active:cursor-grabbing' : 'border-sky-200 bg-sky-50 cursor-grab active:cursor-grabbing'} ${draggedMainImageIndex === index ? 'scale-95 opacity-50' : ''}`}
                      >
                        {preview && <img src={preview} alt={`${label}预览`} className="absolute inset-0 h-full w-full rounded-md object-cover" />}
                        {preview && <span className="absolute inset-0 bg-black/10" />}
                        {index === 0 && materialState === 'empty' && <span className="absolute left-2 top-2 rounded bg-[#CCFF00] px-1 py-0.5 text-[8px] font-black text-black">必传</span>}
                        <span className={`absolute right-2 top-2 rounded px-1 py-0.5 text-[8px] font-black ${preview ? 'bg-black/60 text-white' : 'text-gray-400'}`}>{index + 1}/5</span>
                        {!preview && materialState !== 'empty' && <ImageIcon className={`h-6 w-6 ${materialState === 'ai' ? 'text-lime-700' : 'text-sky-700'}`} />}
                        {materialState === 'empty' ? (
                          <button
                            type="button"
                            aria-label={`添加商品主图${label}`}
                            onClick={() => startMaterialUpload('main', index)}
                            className="absolute inset-0 flex flex-col items-center justify-center"
                          >
                            <Plus className="h-6 w-6 text-gray-400" />
                            <span className="mt-1 text-[10px] font-black text-gray-400">{label}</span>
                          </button>
                        ) : (
                          <>
                            <span className={`absolute left-2 top-2 rounded px-1.5 py-0.5 text-[8px] font-black ${preview ? 'bg-black/65 text-white' : materialState === 'ai' ? 'bg-lime-100 text-lime-800' : 'bg-sky-100 text-sky-800'}`}>
                              {recognized ? 'AI识别' : optimized ? '已优化' : materialState === 'ai' ? 'AI草稿' : '已上传'}
                            </span>
                            <GripVertical className="absolute right-2 top-7 h-3.5 w-3.5 text-white drop-shadow" aria-label="拖动排序" />
                            <div className="absolute bottom-1.5 left-1.5 right-1.5 z-10 grid grid-cols-2 gap-1">
                              <button
                                type="button"
                                aria-label={`替换${label}`}
                                onClick={() => startMaterialUpload('main', index)}
                                className="flex h-7 items-center justify-center gap-1 rounded bg-white/95 text-[8px] font-black text-gray-800 shadow-sm"
                              >
                                <Upload className="h-3 w-3" />替换
                              </button>
                              <button
                                type="button"
                                aria-label={`AI 优化${label}`}
                                onClick={() => openMainImageAiDialog({ index, label, state: materialState }, 'current')}
                                className="flex h-7 items-center justify-center gap-1 rounded bg-black/95 text-[8px] font-black text-[#CCFF00] shadow-sm"
                              >
                                <Sparkles className="h-3 w-3" />AI优化
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                  </div>
                </div>
              </div>

              {BASIC_VISUAL_ASSET_GROUPS.slice(0, 2).map(renderBasicVisualAssetGroup)}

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

                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-1.5 block">推荐语 / 核心卖点</label>
                    <textarea
                      value={formData.description}
                      onChange={e => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:border-black focus:ring-0 outline-none resize-none h-20"
                      placeholder="填写可用于详情页与营销素材的推荐语、核心卖点..."
                    />
                  </div>
                </div>
              </div>

              {renderBasicVisualAssetGroup(BASIC_VISUAL_ASSET_GROUPS[2])}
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
                  { id: 'base', label: '内容素材', count: `${contentMaterialAssetCount}/${CONTENT_MATERIAL_GROUPS.length * MATERIALS_PER_GROUP}` },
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
                <div className="space-y-3">
                  <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-black flex items-center gap-2">
                          <ImageIcon className="w-4 h-4 text-black" />
                          商品内容素材
                        </h3>
                        <p className="mt-1 text-[10px] font-medium text-gray-500">场景、详情与视频按分类管理，每一类最多上传 5 个素材</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowMaterialGenerator(current => !current)}
                        className="h-8 shrink-0 rounded-lg bg-black px-2.5 text-xs font-bold text-[#CCFF00] flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3" />
                        {showMaterialGenerator ? '收起' : 'AI生成'}
                      </button>
                    </div>

                    {showMaterialGenerator && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 overflow-hidden rounded-lg border border-black bg-black p-3 text-white"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <Bot className="h-4 w-4 text-[#CCFF00]" />
                            <span className="text-[11px] font-black">AI 素材生成</span>
                          </div>
                          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[8px] font-bold text-[#CCFF00]">生成后需审核</span>
                        </div>
                        <textarea
                          value={materialPrompt}
                          onChange={event => setMaterialPrompt(event.target.value)}
                          className="mt-2 h-14 w-full resize-none rounded-md border border-white/15 bg-white/10 p-2 text-[10px] leading-4 text-white outline-none placeholder:text-white/40 focus:border-[#CCFF00]"
                          placeholder="描述商品卖点、使用场景、风格与禁用元素..."
                        />
                        <div className="mt-2 grid grid-cols-2 gap-1.5">
                          {CONTENT_MATERIAL_GROUPS.map(group => {
                            const selected = aiMaterialGroup === group.id;
                            const GroupIcon = group.kind === 'video' ? Video : ImageIcon;
                            return (
                              <button
                                key={group.id}
                                type="button"
                                onClick={() => setAiMaterialGroup(group.id)}
                                className={`flex h-7 items-center justify-center gap-1 rounded-md border px-2 text-[9px] font-black ${selected ? 'border-[#CCFF00] bg-[#CCFF00] text-black' : 'border-white/15 bg-white/5 text-white/75'}`}
                              >
                                <GroupIcon className="h-3 w-3" />{group.label}
                              </button>
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          onClick={generateMaterialDrafts}
                          disabled={generatingMaterials}
                          className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-[#CCFF00] text-[11px] font-black text-black disabled:opacity-60"
                        >
                          {generatingMaterials ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                          {generatingMaterials ? '正在生成素材草稿...' : `补齐「${BASE_MATERIAL_GROUPS.find(group => group.id === aiMaterialGroup)?.label || '当前分类'}」空位`}
                        </button>
                      </motion.div>
                    )}
                  </div>

                  {CONTENT_MATERIAL_GROUPS.map(group => {
                    const isVideo = group.kind === 'video';
                    const GroupIcon = isVideo ? Video : ImageIcon;
                    const filledCount = materialGroupCounts[group.id];
                    return (
                      <div key={group.id} className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                        <div className="mb-2 flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-start gap-2">
                            <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${isVideo ? 'bg-violet-50 text-violet-700' : 'bg-lime-50 text-lime-700'}`}>
                              <GroupIcon className="h-3.5 w-3.5" />
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <h4 className="text-[11px] font-black text-gray-900">{group.label}</h4>
                                <span className={`rounded px-1 py-0.5 text-[8px] font-black ${group.required ? 'bg-[#CCFF00] text-black' : 'bg-gray-100 text-gray-500'}`}>{group.required ? '必填' : '选填'}</span>
                              </div>
                              <p className="mt-0.5 text-[8px] leading-3 font-medium text-gray-400">{group.description}</p>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-full bg-gray-100 px-1.5 py-0.5 text-[9px] font-black text-gray-600">{filledCount}/5</span>
                        </div>
                        <div className="grid grid-cols-5 gap-1.5">
                          {Array.from({ length: MATERIALS_PER_GROUP }, (_, index) => {
                            const slotId = getMaterialSlotId(group.id, index);
                            const materialState = materialAssets[slotId] || 'empty';
                            return (
                              <label
                                key={slotId}
                                htmlFor="product-content-upload"
                                onClick={() => setSelectedMaterialSlot(slotId)}
                                className={`relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-md border border-dashed transition-colors ${materialState === 'empty' ? 'border-gray-200 bg-gray-50 hover:border-[#CCFF00]' : materialState === 'ai' ? 'border-lime-300 bg-lime-50' : 'border-sky-200 bg-sky-50'}`}
                              >
                                <span className="absolute left-1 top-1 text-[8px] font-black text-gray-400">{index + 1}</span>
                                {materialState === 'empty' ? <Plus className="h-4 w-4 text-gray-400" /> : <GroupIcon className={`h-4 w-4 ${materialState === 'ai' ? 'text-lime-700' : 'text-sky-700'}`} />}
                                {materialState !== 'empty' && (
                                  <span className={`absolute bottom-1 rounded px-1 py-0.5 text-[7px] font-black ${materialState === 'ai' ? 'bg-lime-200 text-lime-800' : 'bg-sky-100 text-sky-700'}`}>
                                    {materialState === 'ai' ? 'AI' : '已传'}
                                  </span>
                                )}
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                  <p className="px-1 text-[9px] font-medium leading-4 text-gray-400">每类素材最多 5 个位置。AI 草稿仅用于预览，提交审核前请确认商品、规格、场景与实际供货信息一致。</p>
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
        {pendingMainImageUpload && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPendingMainImageUpload(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="max-h-[88%] w-full overflow-y-auto rounded-t-lg bg-[#F5F7F9] px-4 pb-6 pt-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black text-lime-700">商品主图 / {pendingMainImageUpload.index + 1}/5</p>
                  <h2 className="mt-0.5 text-base font-black text-gray-950">确认「{pendingMainImageUpload.label}」</h2>
                  <p className="mt-1 text-[10px] font-medium text-gray-500">可直接上传，或在当前图片上优化后确认上传</p>
                </div>
                <button type="button" aria-label="取消本次主图上传" onClick={() => setPendingMainImageUpload(null)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white">
                  <X className="h-4 w-4 text-gray-700" />
                </button>
              </div>

              <div className="mt-4 flex gap-3 rounded-lg border border-gray-100 bg-white p-3">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-gray-100">
                  {pendingMainImageUpload.preview && <img src={pendingMainImageUpload.preview} alt={`${pendingMainImageUpload.label}待上传预览`} className="h-full w-full object-cover" />}
                  {pendingMainImageUpload.aiReady && <span className="absolute inset-x-1 bottom-1 rounded bg-black/80 py-0.5 text-center text-[8px] font-black text-[#CCFF00]">AI 草稿</span>}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-black text-gray-900">{pendingMainImageUpload.fileName}</p>
                  <p className="mt-1 text-[9px] font-medium text-gray-400">800 × 800 px 商品主图 · 尚未上传</p>
                  <p className={`mt-2 text-[9px] font-black ${pendingMainImageUpload.aiReady ? 'text-lime-700' : 'text-gray-500'}`}>
                    {pendingMainImageUpload.aiReady ? 'AI 草稿已生成' : '待确认上传'}
                  </p>
                </div>
              </div>

              {pendingMainImageUpload.aiMode ? (
                <>
                  <div className="mt-3 rounded-lg border border-gray-100 bg-white p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-black text-gray-950">AI 对话</p>
                      <span className="rounded bg-lime-50 px-2 py-1 text-[8px] font-black text-lime-800">当前图片</span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-1">
                      {[
                        { id: 'pure-white', label: '纯白', swatch: 'border border-gray-300 bg-white' },
                        { id: 'warm-white', label: '暖白', swatch: 'bg-[#FFF3DF]' },
                        { id: 'soft-gray', label: '浅灰', swatch: 'bg-[#DCE1E7]' },
                        { id: 'charcoal', label: '深灰', swatch: 'bg-[#22252A]' }
                      ].map(option => {
                        const selected = mainImageBackground === option.id;
                        return <button key={option.id} type="button" aria-pressed={selected} onClick={() => setMainImageBackground(option.id)} className={`flex h-6 items-center gap-1 rounded-full border px-2 text-[8px] font-black ${selected ? 'border-black bg-black text-[#CCFF00]' : 'border-gray-200 bg-white text-gray-500'}`}><span className={`h-2.5 w-2.5 rounded-full ${option.swatch}`} />{option.label}</button>;
                      })}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1">
                      {[
                        { value: '智能抠图', label: '智能抠图' },
                        { value: '主体居中', label: '主体居中' },
                        { value: '增强清晰度', label: '增强清晰度' },
                        { value: '去除杂物', label: '去除杂物' }
                      ].map(option => {
                        const selected = mainImageEnhancements.includes(option.value);
                        return <button key={option.value} type="button" aria-pressed={selected} onClick={() => toggleMainImageEnhancement(option.value)} className={`flex h-6 items-center gap-0.5 rounded-full border px-2 text-[8px] font-black ${selected ? 'border-lime-300 bg-lime-50 text-lime-800' : 'border-gray-200 bg-white text-gray-500'}`}>{option.label}{selected && <Check className="h-3 w-3" />}</button>;
                      })}
                    </div>
                    <div className="mt-2 max-h-10 overflow-y-auto">
                      {mainImageConversation.slice(-1).map((message, index) => <p key={`${message.role}-${index}`} className={`inline-block rounded-md px-2 py-1.5 text-[9px] font-medium ${message.role === 'user' ? 'bg-black text-white' : 'bg-lime-50 text-gray-700'}`}>{message.text}</p>)}
                    </div>
                    <div className="mt-2 flex gap-2">
                      <input value={mainImageAiPrompt} onChange={event => setMainImageAiPrompt(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); sendMainImageAiPrompt(); } }} placeholder="输入优化要求" className="h-9 min-w-0 flex-1 rounded-md border border-gray-200 bg-gray-50 px-2.5 text-[10px] font-medium text-gray-800 outline-none placeholder:text-gray-400 focus:border-lime-400" />
                      <button type="button" onClick={sendMainImageAiPrompt} disabled={!mainImageAiPrompt.trim()} className="flex h-9 shrink-0 items-center gap-1 rounded-md bg-black px-3 text-[9px] font-black text-[#CCFF00] disabled:opacity-35"><Sparkles className="h-3.5 w-3.5" />发送</button>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {pendingMainImageUpload.aiReady ? (
                      <button type="button" disabled={mainImageOptimizing} onClick={applyMainImageOptimization} className="flex h-11 items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-white text-[10px] font-black text-gray-700 disabled:opacity-60">
                        {mainImageOptimizing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                        重新生成草稿
                      </button>
                    ) : (
                      <button type="button" onClick={confirmPendingMainImageUpload} className="flex h-11 items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-white text-[10px] font-black text-gray-700">
                        <Upload className="h-4 w-4" />直接上传
                      </button>
                    )}
                    <button type="button" disabled={mainImageOptimizing} onClick={pendingMainImageUpload.aiReady ? confirmPendingMainImageUpload : applyMainImageOptimization} className="flex h-11 items-center justify-center gap-1.5 rounded-lg bg-black text-[10px] font-black text-[#CCFF00] disabled:opacity-60">
                      {mainImageOptimizing ? <RefreshCw className="h-4 w-4 animate-spin" /> : pendingMainImageUpload.aiReady ? <Check className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                      {mainImageOptimizing ? '正在生成草稿...' : pendingMainImageUpload.aiReady ? '确认上传' : '生成优化草稿'}
                    </button>
                  </div>
                </>
              ) : pendingMainImageUpload.aiReady ? (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={openPendingMainImageAiEditor}
                    className="h-11 rounded-lg border border-gray-200 bg-white text-[10px] font-black text-gray-700"
                  >
                    继续 AI 优化
                  </button>
                  <button
                    type="button"
                    onClick={confirmPendingMainImageUpload}
                    className="flex h-11 items-center justify-center gap-1.5 rounded-lg bg-black text-[10px] font-black text-[#CCFF00]"
                  >
                    <Check className="h-4 w-4" />确认上传
                  </button>
                </div>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={confirmPendingMainImageUpload}
                    className="flex h-11 items-center justify-center gap-1.5 rounded-lg bg-black text-[10px] font-black text-[#CCFF00]"
                  >
                    <Upload className="h-4 w-4" />直接上传
                  </button>
                  <button
                    type="button"
                    onClick={openPendingMainImageAiEditor}
                    className="flex h-11 items-center justify-center gap-1.5 rounded-lg border border-lime-300 bg-lime-50 text-[10px] font-black text-lime-800"
                  >
                    <Sparkles className="h-4 w-4" />AI 优化后上传
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showKnowledgeImageImport && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowKnowledgeImageImport(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="max-h-[82%] w-full overflow-y-auto rounded-t-lg bg-[#F5F7F9] px-4 pb-6 pt-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black text-lime-700">商品资料资产 / 图片识别</p>
                  <h2 className="mt-0.5 text-base font-black text-gray-950">从知识库导入主图</h2>
                  <p className="mt-1 text-[10px] font-medium text-gray-500">已识别 {knowledgeImageFiles.length} 张图片，可选择最多 5 张导入</p>
                </div>
                <button type="button" aria-label="关闭知识库图片导入" onClick={() => setShowKnowledgeImageImport(false)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white">
                  <X className="h-4 w-4 text-gray-700" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {knowledgeImageFiles.map((file, index) => {
                  const selected = selectedKnowledgeImageNames.includes(file.name);
                  return (
                    <button
                      key={`${file.name}-${index}`}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedKnowledgeImageNames(current => selected ? current.filter(name => name !== file.name) : current.length >= MATERIALS_PER_GROUP ? current : [...current, file.name])}
                      className={`relative aspect-square overflow-hidden rounded-lg border ${selected ? 'border-[#CCFF00] ring-2 ring-[#CCFF00]/40' : 'border-gray-200 bg-white'}`}
                    >
                      <img src={file.preview} alt={file.name} className="h-full w-full object-cover" />
                      <span className="absolute right-1.5 top-1.5 rounded bg-black/65 px-1 py-0.5 text-[8px] font-black text-white">{index + 1}</span>
                      {selected && <span className="absolute bottom-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#CCFF00] text-black"><Check className="h-3 w-3" /></span>}
                    </button>
                  );
                })}
              </div>

              <button type="button" disabled={selectedKnowledgeImageNames.length === 0} onClick={importKnowledgeImages} className="mt-4 flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-black text-[11px] font-black text-[#CCFF00] disabled:opacity-45">
                <ImageIcon className="h-4 w-4" />导入已选 {selectedKnowledgeImageNames.length} 张图片
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mainImageActionTarget && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMainImageActionTarget(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="w-full rounded-t-lg bg-[#F5F7F9] px-4 pb-6 pt-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black text-lime-700">商品主图 / {mainImageActionTarget.index + 1}/5</p>
                  <h2 className="mt-0.5 text-base font-black text-gray-950">{mainImageActionTarget.state === 'empty' ? `添加${mainImageActionTarget.label}` : `管理${mainImageActionTarget.label}`}</h2>
                  <p className="mt-1 text-[10px] font-medium text-gray-500">800 × 800 px · JPG/PNG · 单张不超过 10 MB</p>
                </div>
                <button type="button" aria-label="关闭商品主图操作" onClick={() => setMainImageActionTarget(null)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white">
                  <X className="h-4 w-4 text-gray-700" />
                </button>
              </div>

              {mainImageActionTarget.state === 'empty' ? (
                <div className="mt-4 space-y-2">
                  <button
                    type="button"
                    onClick={() => { const target = mainImageActionTarget; setMainImageActionTarget(null); startMaterialUpload('main', target.index); }}
                    className="flex w-full items-center gap-3 rounded-lg bg-black p-3 text-left text-white"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-[#CCFF00]"><Upload className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1"><span className="block text-[11px] font-black text-[#CCFF00]">直接上传图片</span><span className="mt-0.5 block text-[9px] font-medium text-white/60">从相册或文件中选择现有商品图</span></span>
                    <ChevronRight className="h-4 w-4 text-white/50" />
                  </button>
                  <button
                    type="button"
                    disabled={uploadedFiles.length === 0}
                    onClick={() => { const target = mainImageActionTarget; setMainImageActionTarget(null); openMainImageAiDialog(target, 'current'); }}
                    className="flex w-full items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 text-left disabled:opacity-45"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-lime-50 text-lime-700"><Sparkles className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1"><span className="block text-[11px] font-black text-gray-900">根据已上传资料 AI 对话出图</span><span className="mt-0.5 block text-[9px] font-medium text-gray-400">{uploadedFiles.length ? `读取 ${uploadedFiles.length} 份商品资料作为对话依据` : '请先在商品资料资产中上传资料'}</span></span>
                    <ChevronRight className="h-4 w-4 text-gray-300" />
                  </button>
                  <button
                    type="button"
                    onClick={() => mainImageReferenceInputRef.current?.click()}
                    className="flex w-full items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 text-left"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-sky-50 text-sky-700"><ImageIcon className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1"><span className="block text-[11px] font-black text-gray-900">上传参考图开始对话</span><span className="mt-0.5 block text-[9px] font-medium text-gray-400">上传一张参考图，再通过 AI 对话生成草稿</span></span>
                    <ChevronRight className="h-4 w-4 text-gray-300" />
                  </button>
                </div>
              ) : (
                <div className="mt-4 space-y-2">
                  <button
                    type="button"
                    onClick={() => { const target = mainImageActionTarget; setMainImageActionTarget(null); startMaterialUpload('main', target.index); }}
                    className="flex w-full items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 text-left"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-gray-100 text-gray-700"><Upload className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1"><span className="block text-[11px] font-black text-gray-900">替换图片</span><span className="mt-0.5 block text-[9px] font-medium text-gray-400">保留原图记录，重新上传当前图片</span></span>
                    <ChevronRight className="h-4 w-4 text-gray-300" />
                  </button>
                  <button
                    type="button"
                    onClick={() => { const target = mainImageActionTarget; setMainImageActionTarget(null); openMainImageAiDialog(target, 'current'); }}
                    className="flex w-full items-center gap-3 rounded-lg bg-black p-3 text-left text-white"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-[#CCFF00]"><Sparkles className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1"><span className="block text-[11px] font-black text-[#CCFF00]">AI 对话优化此图</span><span className="mt-0.5 block text-[9px] font-medium text-white/60">通过对话调整底色、构图、清晰度与杂物</span></span>
                    <ChevronRight className="h-4 w-4 text-white/50" />
                  </button>
                  <button
                    type="button"
                    onClick={() => mainImageReferenceInputRef.current?.click()}
                    className="flex w-full items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 text-left"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-sky-50 text-sky-700"><ImageIcon className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1"><span className="block text-[11px] font-black text-gray-900">参考图重绘</span><span className="mt-0.5 block text-[9px] font-medium text-gray-400">上传一张参考图，生成当前图片的新草稿</span></span>
                    <ChevronRight className="h-4 w-4 text-gray-300" />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showMainImageOptimizer && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMainImageOptimizer(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={event => event.stopPropagation()}
              className="max-h-[84%] w-full overflow-y-auto rounded-t-lg bg-[#F5F7F9] px-4 pb-6 pt-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black text-lime-700">商品主图 / {mainImageAiTarget?.state === 'empty' ? 'AI 生图' : 'AI 优化'}</p>
                  <h2 className="mt-0.5 text-base font-black text-gray-950">
                    {mainImageAiTarget
                      ? `${mainImageAiTarget.state === 'empty' ? '生成' : '优化'}「${mainImageAiTarget.label}」`
                      : '统一商品展示图'}
                  </h2>
                  <p className="mt-1 text-[10px] font-medium text-gray-500">对话结果生成草稿，原图不会被覆盖</p>
                </div>
                <button
                  type="button"
                  aria-label="关闭商品主图 AI 优化"
                  onClick={() => { setShowMainImageOptimizer(false); setMainImageAiTarget(null); setMainImageConversation([]); }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white"
                >
                  <X className="h-4 w-4 text-gray-700" />
                </button>
              </div>

              <div className="mt-4 overflow-hidden rounded-lg border border-gray-100 bg-white p-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-black text-gray-950">AI 对话</p>
                    <p className="mt-0.5 text-[8px] font-medium text-gray-400">
                      {knowledgeImageFiles.length ? `可引用知识库中的 ${knowledgeImageFiles.length} 张素材图` : '可描述需要保留的卖点、底色和构图'}
                    </p>
                  </div>
                  {mainImageAiTarget && <span className="rounded bg-lime-50 px-2 py-1 text-[8px] font-black text-lime-800">{mainImageAiTarget.index + 1}/5</span>}
                </div>

                <div className="mt-2 max-h-32 space-y-2 overflow-y-auto pr-1">
                  {mainImageConversation.map((message, index) => (
                    <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <p className={`max-w-[86%] rounded-md px-2.5 py-2 text-[9px] font-medium leading-4 ${message.role === 'user' ? 'bg-black text-white' : 'bg-lime-50 text-gray-700'}`}>
                        {message.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-2 flex gap-2">
                  <input
                    value={mainImageAiPrompt}
                    onChange={event => setMainImageAiPrompt(event.target.value)}
                    onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); sendMainImageAiPrompt(); } }}
                    placeholder="例如：纯白底，突出杯盖和保温卖点"
                    className="h-9 min-w-0 flex-1 rounded-md border border-gray-200 bg-gray-50 px-2.5 text-[10px] font-medium text-gray-800 outline-none placeholder:text-gray-400 focus:border-lime-400"
                  />
                  <button
                    type="button"
                    onClick={sendMainImageAiPrompt}
                    disabled={!mainImageAiPrompt.trim()}
                    className="flex h-9 shrink-0 items-center gap-1 rounded-md bg-black px-3 text-[9px] font-black text-[#CCFF00] disabled:opacity-35"
                  >
                    <Sparkles className="h-3.5 w-3.5" />发送
                  </button>
                </div>

                <div className="mt-2 flex gap-1.5 overflow-x-auto pb-0.5">
                  {['纯白电商主图', '主体居中', '突出包装细节'].map(prompt => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setMainImageAiPrompt(prompt)}
                      className="shrink-0 rounded-full border border-gray-200 bg-white px-2 py-1 text-[8px] font-black text-gray-500"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-lg border border-gray-100 bg-white">
                <div className="border-b border-gray-100 p-3">
                  <p className="text-[10px] font-black text-gray-950">处理范围</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {[
                      { id: 'current', label: '当前主图', note: '仅优化当前选中的图片' },
                      { id: 'all', label: '全部 5 张', note: '统一主图组视觉口径' }
                    ].map(option => {
                      const selected = mainImageOptimizeScope === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setMainImageOptimizeScope(option.id as 'current' | 'all')}
                          className={`rounded-md border p-2 text-left ${selected ? 'border-black bg-black text-white' : 'border-gray-200 bg-gray-50 text-gray-700'}`}
                        >
                          <p className="text-[10px] font-black">{option.label}</p>
                          <p className={`mt-1 text-[8px] font-medium leading-3 ${selected ? 'text-white/65' : 'text-gray-400'}`}>{option.note}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-b border-gray-100 p-3">
                  <p className="text-[10px] font-black text-gray-950">默认图片底色</p>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {[
                      { id: 'pure-white', label: '纯白', swatch: 'border border-gray-200 bg-white' },
                      { id: 'warm-white', label: '暖白', swatch: 'bg-[#FFF8EA]' },
                      { id: 'soft-gray', label: '浅灰', swatch: 'bg-[#EEF1F5]' },
                      { id: 'charcoal', label: '深灰', swatch: 'bg-[#22252A]' }
                    ].map(option => {
                      const selected = mainImageBackground === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setMainImageBackground(option.id)}
                          className={`rounded-md border p-1.5 text-center ${selected ? 'border-black bg-gray-50' : 'border-gray-100 bg-white'}`}
                        >
                          <span className={`mx-auto block h-7 w-7 rounded-full ${option.swatch}`} />
                          <span className="mt-1 block text-[8px] font-black text-gray-600">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-3">
                  <p className="text-[10px] font-black text-gray-950">产品图优化</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {['智能抠图', '主体居中', '增强清晰度', '去除杂物'].map(option => {
                      const selected = mainImageEnhancements.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleMainImageEnhancement(option)}
                          className={`flex h-9 items-center justify-between rounded-md border px-2.5 text-left ${selected ? 'border-lime-300 bg-lime-50 text-lime-800' : 'border-gray-200 bg-gray-50 text-gray-500'}`}
                        >
                          <span className="text-[10px] font-black">{option}</span>
                          {selected && <Check className="h-3.5 w-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={mainImageOptimizing}
                onClick={applyMainImageOptimization}
                className="mt-4 flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-black text-[11px] font-black text-[#CCFF00] disabled:opacity-60"
              >
                {mainImageOptimizing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                {mainImageOptimizing
                  ? '正在生成草稿...'
                  : `${mainImageAiTarget?.state === 'empty' ? '生成商品图草稿' : '生成优化草稿'}${mainImageEnhancements.length ? ` · ${mainImageEnhancements.length} 项处理` : ''}`}
              </button>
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
