import { useState } from 'react';
import {
  X,
  Save,
  Package,
  Image as ImageIcon,
  FileText,
  MessageSquare,
  Users,
  DollarSign,
  Video,
  ShoppingCart,
  Upload,
  Plus,
  Trash2,
  Sparkles,
  Wand2,
  Zap,
  Loader,
  Check,
  AlertCircle,
  Link,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  Target,
  Lightbulb,
  FolderTree,
  Brain,
  BookOpen,
  ExternalLink,
  Globe,
  Pill,
  MapPin,
  FileCheck,
  Layers,
  CheckCircle2,
  Star,
  Award,
  Palette,
} from 'lucide-react';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  productId?: string;
  initialData?: any;
  mode?: 'create' | 'edit';
  initialTab?: string;
}

// 6大产品类型定义
const PRODUCT_TYPES = [
  { 
    id: 'knowledge', 
    name: '知识付费', 
    icon: BookOpen, 
    color: 'blue',
    desc: '课程、培训',
    gradient: 'from-blue-500 to-cyan-500'
  },
  { 
    id: 'physical', 
    name: '普通商品', 
    icon: Package, 
    color: 'purple',
    desc: '实物产品',
    gradient: 'from-purple-500 to-pink-500'
  },
  { 
    id: 'cps', 
    name: 'CPS推广', 
    icon: ExternalLink, 
    color: 'orange',
    desc: '淘宝客',
    gradient: 'from-orange-500 to-red-500'
  },
  { 
    id: 'crossborder', 
    name: '跨境电商', 
    icon: Globe, 
    color: 'green',
    desc: '进口产品',
    gradient: 'from-green-500 to-emerald-500'
  },
  { 
    id: 'medicine', 
    name: '医药保健', 
    icon: Pill, 
    color: 'red',
    desc: '药品保健',
    gradient: 'from-red-500 to-rose-500'
  },
  { 
    id: 'local', 
    name: '本地生活', 
    icon: MapPin, 
    color: 'indigo',
    desc: '到店服务',
    gradient: 'from-indigo-500 to-purple-500'
  },
];

export function ProductFormModal({
  isOpen,
  onClose,
  onSave,
  productId,
  initialData,
  mode = 'create',
  initialTab,
}: ProductFormModalProps) {
  const [productType, setProductType] = useState(initialData?.productType || '');
  const [activeTab, setActiveTab] = useState(initialTab || 'basic');
  const [aiProcessing, setAiProcessing] = useState<string | null>(null);
  
  // 知识库上传状态（可选）- 默认展开
  const [showKnowledgeBase, setShowKnowledgeBase] = useState(true);
  const [knowledgeFiles, setKnowledgeFiles] = useState<any[]>([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [aiOrganizing, setAiOrganizing] = useState(false);
  const [organizedFolders, setOrganizedFolders] = useState<any[]>([]);
  
  // Module navigation states - must be declared before conditional return
  const [activeModule, setActiveModule] = useState('required');
  const [activeMaterialTab, setActiveMaterialTab] = useState('moments');
  
  // 数据库匹配状态
  const [dbMatched, setDbMatched] = useState({
    name: false,
    brand: false,
    category: false,
  });
  
  // AI首图制作状态
  const [mainImages, setMainImages] = useState<any[]>([
    { id: 1, url: '', type: 'manual', processing: false },
    { id: 2, url: '', type: 'manual', processing: false },
    { id: 3, url: '', type: 'manual', processing: false },
    { id: 4, url: '', type: 'manual', processing: false },
    { id: 5, url: '', type: 'manual', processing: false },
  ]);
  const [selectedBgColors, setSelectedBgColors] = useState<string[]>(['white']);
  const [detailImages, setDetailImages] = useState<any[]>([]);

  const [formData, setFormData] = useState(initialData || {
    productType: '',
    // 基础商品信息（必填模块）
    basic: {
      name: '',
      category: '',
      subCategory: '',
      brand: '',
      description: '',
      specifications: '',
      productionInfo: '',
      shelfLife: '',
      usage: '',
      targetAudience: '',
      sellingPoints: [''],
      tags: [''],
      // SKU信息整合
      skuSpecs: [],
      skuList: [],
      inventory: 0,
      skuCode: '',
      weightVolume: '',
      // 基础产品视频整合
      productVideo: '',
      unboxingVideo: '',
      usageVideo: '',
      videoCover: '',
    },
    // 主图素材（选填-素材模块）
    images: {
      whiteBackground: '',
      scene: '',
      detail: '',
      function: '',
      comparison: '',
      atmosphere: '',
      imageSpecs: {
        size: '800x800',
        format: 'JPG/PNG',
        quality: '高清',
        watermark: '无水印',
      },
    },
    // 详情页（选填-素材模块）
    detail: {
      productDisplay: [],
      functionDescription: [],
      usageScenario: [],
      ingredients: '',
      effectiveness: '',
      usageMethod: '',
      brandStory: '',
      certificates: [],
      afterSales: '',
      sizeChart: '',
    },
    // 朋友圈素材（选填-素材模块）
    moments: {
      nineGrid: [],
      singlePoster: [],
      grassPlantingCopy: [''],
      promotionalCopy: [''],
      tutorialCopy: '',
      testimonialCopy: '',
      festivalCopy: '',
      talkingPoints: [''],
    },
    // 社群种草（选填-素材模块）
    community: {
      productIntro: '',
      painPointAnalysis: '',
      solution: '',
      advantageAnalysis: '',
      usageTutorial: '',
      faq: '',
      closingScript: '',
      testimonials: [''],
      liveScript: '',
      chatScenarios: '',
    },
    // 定价策略（选填-定价模块）
    pricing: {
      costPrice: 0,
      retailPrice: 0,
      marketPrice: 0,
      agentPrice: 0,
      activityPrice: 0,
      profitMargin: 0,
      tierPricing: [],
      commission: { level1: '', level2: '', level3: '' },
      competitorAnalysis: '',
      pricingStrategy: '',
    },
    // 产品视频（选填-素材模块）
    videos: {
      shortVideos: [],
      liveStreamScript: '',
      videoCaptions: '',
      videoIdeas: '',
      storyboard: '',
    },
    // 知识付费专属字段
    knowledge: {
      instructor: '',
      courseHours: '',
      learningMethod: '',
      courseSyllabus: '',
      supportingMaterials: '',
      certificate: '',
      targetStudents: '',
      prerequisites: '',
    },
    // CPS推广专属字段
    cps: {
      promotionLink: '',
      commissionRate: '',
      conversionData: '',
      promotionMaterials: '',
      platformSource: '',
      productId: '',
      couponInfo: '',
    },
    // 跨境电商专属字段
    crossborder: {
      customsInfo: '',
      overseasWarehouse: '',
      trackingNumber: '',
      customsDeclaration: '',
      originCountry: '',
      taxInfo: '',
      shippingMethod: '',
      estimatedDelivery: '',
    },
    // 医药保健专属字段
    medicine: {
      approvalNumber: '',
      indications: '',
      dosageUsage: '',
      contraindications: '',
      adverseReactions: '',
      precautions: '',
      drugInteractions: '',
      storageConditions: '',
    },
    // 本地生活专属字段
    local: {
      serviceAddress: '',
      businessHours: '',
      reservationMethod: '',
      verificationRules: '',
      serviceContent: '',
      validityPeriod: '',
      appointmentNotice: '',
      refundPolicy: '',
    },
  });

  if (!isOpen) return null;

  // 三大模块标签页
  const MODULE_TABS = [
    { id: 'required', name: '基础商品信息', icon: Package, badge: '必填', color: 'red' },
    { id: 'materials', name: '素材模块', icon: Palette, badge: '选填', color: 'blue' },
    { id: 'pricing', name: '定价策略', icon: DollarSign, badge: '选填', color: 'green' },
  ];

  // 素材模块的子标签（主图素材和详情页已移到基础商品信息）
  const MATERIAL_TABS = [
    { id: 'moments', name: '朋友圈', icon: MessageSquare },
    { id: 'community', name: '社群种草', icon: Users },
    { id: 'videos', name: '视频素材', icon: Video },
  ];

  // 知识库文件上传处理
  const handleFileUpload = async (files: FileList) => {
    setAiOrganizing(true);
    setUploadProgress(0);

    const uploadedFiles = Array.from(files).map(file => ({
      name: file.name,
      size: file.size,
      type: file.type,
    }));

    setKnowledgeFiles(uploadedFiles);

    // 模拟上传进度
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setUploadProgress(i);
    }

    // AI自动分类整理
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockFolders = [
      { name: '📸 产品图片', count: 12, files: ['主图1.jpg', '主图2.jpg'] },
      { name: '📄 产品文档', count: 5, files: ['产品说明书.pdf'] },
      { name: '🎬 产品视频', count: 3, files: ['产品演示.mp4'] },
      { name: '📝 文案素材', count: 8, files: ['产品文案.docx'] },
    ];

    setOrganizedFolders(mockFolders);
    setAiOrganizing(false);
  };

  // AI自动填写
  const handleAIAutoFill = async () => {
    if (!organizedFolders.length) return;
    
    setAiProcessing('autofill');
    await new Promise(resolve => setTimeout(resolve, 3000));

    const mockData: any = {
      productType: productType || 'physical',
      basic: {
        ...formData.basic,
        name: 'AI提取：海蓝之谜精华面霜',
        category: '美妆护肤',
        brand: '海蓝之谜',
        description: 'AI已根据知识库资料自动生成产品描述...',
        specifications: '50ml/瓶',
        sellingPoints: ['AI提取卖点1', 'AI提取卖点2', 'AI提取卖点3'],
        tags: ['热销', '推荐'],
        inventory: 100,
      },
    };

    setFormData({ ...formData, ...mockData });
    setAiProcessing(null);
  };

  // AI优化特定模块
  const handleAIOptimize = async (module: string) => {
    setAiProcessing(module);
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (module === 'basic') {
      setFormData({
        ...formData,
        basic: {
          ...formData.basic,
          description: formData.basic.description + '\n\nAI优化：采用先进科技配方，经过多次临床测试验证，安全有效。',
          usage: formData.basic.usage || 'AI生成：每日早晚洁面后使用，取适量轻柔按摩至完全吸收。',
          targetAudience: formData.basic.targetAudience || 'AI生成：25-45岁女性，干性、中性、混合性肌肤',
        },
      });
    } else if (module === 'images') {
      // AI生成图片建议
      setFormData({
        ...formData,
        images: {
          ...formData.images,
          imageSpecs: {
            size: '800x800',
            format: 'JPG/PNG',
            quality: '高清',
            watermark: '无水印',
          },
        },
      });
    } else if (module === 'detail') {
      setFormData({
        ...formData,
        detail: {
          ...formData.detail,
          effectiveness: 'AI生成：本产品采用独特配方，能够深层滋养肌肤，改善肤质。',
          ingredients: 'AI生成：主要成分包括天然植物精华、保湿因子、抗氧化成分等。',
          usageMethod: 'AI生成：使用前请清洁面部，取适量产品均匀涂抹，轻轻按摩至吸收。',
          brandStory: 'AI生成：品牌致力于为消费者提供高品质产品，追求卓越。',
          afterSales: 'AI生成：7天无理由退换货，正品保障，假一赔十。',
        },
      });
    } else if (module === 'moments') {
      setFormData({
        ...formData,
        moments: {
          ...formData.moments,
          grassPlantingCopy: [
            'AI生成：💕姐妹们！这款产品真的太好用了！用了一周效果超级明显！',
            'AI生成：✨种草时间！发现了一款宝藏好物，性价比超高！',
            'AI生成：🌟实测有效！用完皮肤状态明显改善，强烈推荐！',
          ],
          promotionalCopy: [
            'AI生成：🔥限时特惠！现在下单立减100元！前50名还送精美礼品！',
            'AI生成：💰超值优惠！买2送1，相当于6.7折！库存有限！',
          ],
          tutorialCopy: 'AI生成：使用小技巧：①清洁 ②涂抹 ③按摩 ④吸收，坚持使用效果更佳！',
          festivalCopy: 'AI生成：🎉节日特惠！感恩回馈，全场8折起，不容错过！',
          talkingPoints: ['#好物推荐', '#种草', '#必买清单'],
        },
      });
    } else if (module === 'community') {
      setFormData({
        ...formData,
        community: {
          productIntro: 'AI生成：各位宝子们！今天给大家分享一款我自己一直在用的好物💕\n\n这款产品我已经回购N次了，每次用完都忍不住想安利给大家！它的效果真的很惊艳，用了一周就能看到明显改善。\n\n而且性价比超高，比专柜便宜一半！品质却一点不差，真的是宝藏好物！',
          painPointAnalysis: 'AI生成：姐妹们是不是也有这些烦恼？\n❌ 花了大价钱效果却不明显\n❌ 不知道该怎么选适合自己的\n❌ 用了一段时间就没效果了\n❌ 担心产品不安全有副作用\n\n别担心！今天分享的这款完美解决这些问题！我自己用了3个月，真的很满意～',
          solution: 'AI生成：🌟 这款产品的三大核心优势：\n\n1️⃣ 【科学配方】采用专利技术，经过临床验证，安全有效\n2️⃣ 【立竿见影】使用1-2周就能看到明显效果，不用等太久\n3️⃣ 【性价比高】同等效果的产品要贵好几倍，这个真的很划算\n\n用过的姐妹都说好，回购率超级高！',
          advantageAnalysis: 'AI生成：📊 对比市面上同类产品，我们的优势在于：\n\n✅ 价格更实惠（节省30-50%）\n✅ 效果更显著（见效快2倍）\n✅ 成分更安全（天然无添加）\n✅ 服务更贴心（7天无理由退换）\n✅ 口碑更好（好评率99%）',
          usageTutorial: 'AI生成：📖 正确使用方法（重点！）\n\n第一步：清洁面部，确保皮肤干净\n第二步：取适量产品（黄豆大小即可）\n第三步：从脸部中心向外均匀涂抹\n第四步：轻轻按摩2-3分钟至吸收\n\n💡 小贴士：\n• 坚持早晚使用效果翻倍哦\n• 首次使用建议做过敏测试\n• 配合按摩手法效果更好',
          faq: 'AI生成：❓ 常见问题解答\n\nQ1: 适合什么人群使用？\nA1: 适合所有肤质，特别是干性和敏感肌。孕妇也可以安心使用。\n\nQ2: 多久能看到效果？\nA2: 一般使用1-2周就有明显改善，坚持使用效果更好。\n\nQ3: 会不会有依赖性？\nA3: 不会的，这是天然成分，安全温和，可以长期使用。\n\nQ4: 敏感肌可以用吗？\nA4: 可以的！成分很温和，但建议先做局部测试。',
          closingScript: 'AI生成：🔥 限时福利来啦！\n\n现在下单立享：\n🎁 买2送1（相当于6.7折）\n🎁 前50名赠送价值99元小样\n🎁 支持7天无理由退换\n🎁 晒单还送20元红包\n\n库存不多了，手慢无！想要的宝子赶紧扣1️⃣\n\n💬 购买方式：直接私信我或点击链接下单～',
          testimonials: [
            'AI生成：@小美 ⭐⭐⭐⭐⭐\n用了一个月，皮肤真的变好了！朋友都问我用了什么，已经推荐给好几个姐妹了～',
            'AI生成：@Linda ⭐⭐⭐⭐⭐\n性价比超高！比专柜便宜一半，效果一样好。已经是第三次回购了！',
            'AI生成：@阿雅 ⭐⭐⭐⭐⭐\n全家人都在用，效果真的好！特别是妈妈用了说细纹都淡化了，强烈推荐！',
          ],
          liveScript: 'AI生成：🎬 直播话术脚本\n\n【开场3分钟】\n家人们好！欢迎来到直播间！\n今天给大家带来一款超级好用的宝藏产品～\n（展示产品，介���品牌背�����）\n新来的宝宝点点关注，今天有超级大福利！\n\n【痛点分析5分钟】\n很多姐妹都有这些困扰...\n（列举常见问题，引起共鸣）\n有同样困扰的扣1！\n（观察弹幕，互动）\n\n【产品展示10分钟】\n这款产品的三大核心卖点...\n（现场演示，对比效果）\n大家看这个效果，是不是很惊艳！\n（展示前后对比图）\n\n【客户见证5分钟】\n我们来看看用过的姐妹怎么说...\n（展示真实评价和反馈）\n\n【促单环节5分钟】\n现在下单的福利来啦！\n（公布价格和优惠）\n3、2、1，上链接！\n想要的扣1，手慢无！',
          chatScenarios: 'AI生成：💬 社群聊天场景话术\n\n【早安问候】\n早上好呀姐妹们！☀️\n新的一天又开始啦～\n今天天气不错，记得做好防晒哦！\n\n【产品推荐】\n对了，昨天有姐妹问我用的xxx\n我发你们看看～这款真的超好用！\n（发产品图片）\n我自己用了好几个月了，效果特别好～\n\n【解答疑问】\n有姐妹问适不适合敏感肌\n我自己就是敏感肌，用着完全没问题～\n成分很温和，可以放心用！\n\n【晒单互动】\n（发使用前后对比图）\n你们看！用了一个月的效果！\n是不是改善很明显～\n\n【促单技巧】\n今天有活动，比平时便宜100多\n想要的可以囤一点～\n我帮大家争取到了专属优惠！\n（发购买链接）',
        },
      });
    } else if (module === 'videos') {
      setFormData({
        ...formData,
        videos: {
          ...formData.videos,
          liveStreamScript: 'AI生成：【开场白】家人们好！欢迎来到直播间！今天给大家带来超级好用的产品...',
          videoCaptions: 'AI生成：高品质 | 性价比之王 | 必买好物 | 限时特惠',
          videoIdeas: 'AI生成：1.开箱测评 2.使用教程 3.效果对比 4.真人体验',
          storyboard: 'AI生成：分镜1:产品特写 分镜2:使用演示 分镜3:效果展示',
        },
      });
    } else if (module === 'pricing' && formData.pricing.costPrice > 0) {
      setFormData({
        ...formData,
        pricing: {
          ...formData.pricing,
          retailPrice: Math.round(formData.pricing.costPrice * 2.2),
          marketPrice: Math.round(formData.pricing.costPrice * 2.7),
          profitMargin: Math.round(((formData.pricing.costPrice * 2.2 - formData.pricing.costPrice) / (formData.pricing.costPrice * 2.2)) * 100),
          agentPrice: Math.round(formData.pricing.costPrice * 1.5),
          activityPrice: Math.round(formData.pricing.costPrice * 1.9),
          commission: { level1: '15', level2: '10', level3: '5' },
          competitorAnalysis: 'AI生成：对比同类产品，本产品在价格、品质、效果等方面都具有明显优势。',
          pricingStrategy: 'AI生成：建议采用中高端定位策略，突出产品品质和效果。',
        },
      });
    }

    setAiProcessing(null);
  };

  const handleSave = () => {
    onSave({ ...formData, productType });
    onClose();
  };

  // 渲染知识库上传区域（可选）
  const renderKnowledgeBase = () => (
    <div className="mb-4">
      <div className="w-full flex items-center justify-between p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-md">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-gray-900">AI智能知识库（可选）</p>
            <p className="text-sm text-gray-600">上传产品资料，AI自动提取信息</p>
          </div>
        </div>
        <div className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs font-medium">
          始终可用
        </div>
      </div>

      <div className="mt-4 p-5 bg-white border-2 border-purple-100 rounded-xl space-y-4">
          {/* 文件上传 */}
          <div className="border-2 border-dashed border-purple-300 rounded-xl p-8 text-center hover:border-purple-400 transition-all">
            <input
              type="file"
              multiple
              onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
              className="hidden"
              id="file-upload"
              accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.txt,.mp4,.mov"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload className="w-12 h-12 mx-auto mb-3 text-purple-500" />
              <p className="font-medium text-gray-900 mb-1">点击上传或拖拽文件</p>
              <p className="text-sm text-gray-500">支持图片、文档、视频等格式</p>
            </label>
          </div>

          {/* 上传进度 */}
          {knowledgeFiles.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-700">已上传 {knowledgeFiles.length} 个文件</span>
                <span className="text-purple-600 font-medium">{uploadProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* AI整理中 */}
          {aiOrganizing && (
            <div className="flex items-center justify-center gap-3 p-4 bg-purple-50 rounded-lg">
              <Loader className="w-5 h-5 animate-spin text-purple-600" />
              <span className="text-sm font-medium text-purple-900">AI正在智能分类整理...</span>
            </div>
          )}

          {/* 分类结果 */}
          {organizedFolders.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="font-medium text-gray-900">AI分类完成！</span>
              </div>
              {organizedFolders.map((folder, index) => (
                <div key={index} className="p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FolderTree className="w-4 h-4 text-purple-500" />
                      <span className="text-sm font-medium text-gray-900">{folder.name}</span>
                      <span className="text-xs text-gray-500">({folder.count} 个文件)</span>
                    </div>
                  </div>
                </div>
              ))}
              
              <button
                onClick={handleAIAutoFill}
                disabled={aiProcessing === 'autofill'}
                className="w-full mt-3 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg font-medium transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {aiProcessing === 'autofill' ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    AI智能提取中...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    AI一键提取商品信息
                  </>
                )}
              </button>
            </div>
          )}
      </div>
    </div>
  );

  // 渲染产品类型选择
  const renderProductTypeSelection = () => (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        产品类型 <span className="text-red-500">*</span>
      </label>
      <div className="grid grid-cols-6 gap-3">
        {PRODUCT_TYPES.map((type) => {
          const Icon = type.icon;
          const isSelected = productType === type.id;
          
          return (
            <button
              key={type.id}
              onClick={() => setProductType(type.id)}
              className={`p-3 border-2 rounded-xl transition-all text-center ${
                isSelected
                  ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-md'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`inline-flex p-2 rounded-lg mb-2 bg-gradient-to-r ${type.gradient}`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm font-semibold text-gray-900">{type.name}</p>
              <p className="text-xs text-gray-500 mt-1">{type.desc}</p>
              {isSelected && (
                <div className="mt-2">
                  <Check className="w-4 h-4 mx-auto text-purple-600" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  // 渲染基础商品信息（必填模块）
  const renderBasicInfo = () => (
    <div className="space-y-6">
      {/* AI提示卡片 */}
      <div className="p-5 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 border-2 border-red-200 rounded-xl">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg shadow-md">
            <Star className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-red-900 mb-2">🔴 基础商品信息 - 完整度检查</p>
            <div className="grid grid-cols-5 gap-2 text-xs">
              {[
                { label: '产品名称', value: formData.basic.name },
                { label: '产品类型', value: productType },
                { label: '分类品牌', value: formData.basic.category && formData.basic.brand },
                { label: '产品描述', value: formData.basic.description },
                { label: '规格参数', value: formData.basic.specifications },
                { label: '卖点标签', value: formData.basic.sellingPoints[0] },
                { label: 'SKU库存', value: formData.basic.inventory > 0 },
                { label: '基础视频', value: formData.basic.productVideo },
                { label: '主图素材', value: formData.images.whiteBackground || formData.images.scene },
                { label: '详情内容', value: formData.detail.effectiveness || formData.detail.ingredients },
              ].map((item, idx) => (
                <div key={idx} className={`flex items-center gap-1 ${item.value ? 'text-green-700' : 'text-gray-500'}`}>
                  {item.value ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => handleAIOptimize('basic')}
            disabled={aiProcessing === 'basic'}
            className="px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white rounded-lg font-medium transition-all disabled:opacity-50 flex items-center gap-2 shadow-md whitespace-nowrap"
          >
            {aiProcessing === 'basic' ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                优化中
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                AI优化
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
        {/* 基础信息 */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-purple-500" />
            基础信息
          </h4>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                产品名称 <span className="text-red-500">*</span>
                {dbMatched.name && (
                  <span className="text-xs text-green-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    已在库中
                  </span>
                )}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.basic.name}
                  onChange={(e) => {
                    setFormData({ ...formData, basic: { ...formData.basic, name: e.target.value } });
                    // 模拟数据库匹配检查
                    setDbMatched({ ...dbMatched, name: e.target.value.length > 3 });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="手工输入或AI生成"
                />
                <button
                  onClick={() => handleAIOptimize('name')}
                  disabled={aiProcessing === 'name'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-purple-50 rounded-lg transition-colors"
                  title="AI生成产品名称"
                >
                  {aiProcessing === 'name' ? (
                    <Loader className="w-4 h-4 text-purple-500 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-purple-500" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                品牌 <span className="text-red-500">*</span>
                {dbMatched.brand && (
                  <span className="text-xs text-green-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    已在库中
                  </span>
                )}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.basic.brand}
                  onChange={(e) => {
                    setFormData({ ...formData, basic: { ...formData.basic, brand: e.target.value } });
                    setDbMatched({ ...dbMatched, brand: e.target.value.length > 1 });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="手工输入或选择"
                />
                <button
                  onClick={() => handleAIOptimize('brand')}
                  disabled={aiProcessing === 'brand'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-purple-50 rounded-lg transition-colors"
                  title="AI识别品牌"
                >
                  {aiProcessing === 'brand' ? (
                    <Loader className="w-4 h-4 text-purple-500 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-purple-500" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                分类 <span className="text-red-500">*</span>
                {dbMatched.category && (
                  <span className="text-xs text-green-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    已在库中
                  </span>
                )}
              </label>
              <div className="relative">
                <select
                  value={formData.basic.category}
                  onChange={(e) => {
                    setFormData({ ...formData, basic: { ...formData.basic, category: e.target.value } });
                    setDbMatched({ ...dbMatched, category: !!e.target.value });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">选择或AI识别</option>
                  <option value="美妆护肤">美妆护肤</option>
                  <option value="服饰鞋包">服饰鞋包</option>
                  <option value="食品保健">食品保健</option>
                  <option value="数码家电">数码家电</option>
                  <option value="家居生活">家居生活</option>
                  <option value="母婴用品">母婴用品</option>
                </select>
                <button
                  onClick={() => handleAIOptimize('category')}
                  disabled={aiProcessing === 'category'}
                  className="absolute right-10 top-1/2 -translate-y-1/2 p-1.5 hover:bg-purple-50 rounded-lg transition-colors"
                  title="AI识别分类"
                >
                  {aiProcessing === 'category' ? (
                    <Loader className="w-4 h-4 text-purple-500 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-purple-500" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                子分类
              </label>
              <input
                type="text"
                value={formData.basic.subCategory}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, subCategory: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="如：面部护理"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                规格参数 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.basic.specifications}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, specifications: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="如：50ml/瓶"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                重量/体积
              </label>
              <input
                type="text"
                value={formData.basic.weightVolume}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, weightVolume: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="如：净重50g"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                生产信息
              </label>
              <input
                type="text"
                value={formData.basic.productionInfo}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, productionInfo: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="如：中国制造"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                保质期
              </label>
              <input
                type="text"
                value={formData.basic.shelfLife}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, shelfLife: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="如：36个月"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                目标人群
              </label>
              <input
                type="text"
                value={formData.basic.targetAudience}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, targetAudience: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="如：25-45岁女性"
              />
            </div>

            <div className="col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                产品描述 <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={3}
                value={formData.basic.description}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, description: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="详细描述产品的功效、特点、成分等..."
              />
            </div>

            <div className="col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                使用方法
              </label>
              <textarea
                rows={2}
                value={formData.basic.usage}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, usage: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="如：洁面后取适量涂抹..."
              />
            </div>
          </div>
        </div>

        {/* SKU信息 */}
        <div className="border-t pt-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-purple-500" />
            SKU规格信息
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SKU编码
              </label>
              <input
                type="text"
                value={formData.basic.skuCode}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, skuCode: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="如：SKU123456"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                库存数量 <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={formData.basic.inventory}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, inventory: parseInt(e.target.value) || 0 } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="如：100"
              />
            </div>
          </div>
        </div>

        {/* 基础产品视频 */}
        <div className="border-t pt-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Video className="w-5 h-5 text-purple-500" />
            基础产品视频
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                产品展示视频
              </label>
              <input
                type="text"
                value={formData.basic.productVideo}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, productVideo: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="视频链接"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                开箱视频
              </label>
              <input
                type="text"
                value={formData.basic.unboxingVideo}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, unboxingVideo: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="视频链接"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                使用教程视频
              </label>
              <input
                type="text"
                value={formData.basic.usageVideo}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, usageVideo: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="视频链接"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                视频封面
              </label>
              <input
                type="text"
                value={formData.basic.videoCover}
                onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, videoCover: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="封面图片链接"
              />
            </div>
          </div>
        </div>

        {/* 产品卖点 */}
        <div className="border-t pt-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            产品卖点 <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            {formData.basic.sellingPoints.map((point: string, index: number) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={point}
                  onChange={(e) => {
                    const newPoints = [...formData.basic.sellingPoints];
                    newPoints[index] = e.target.value;
                    setFormData({ ...formData, basic: { ...formData.basic, sellingPoints: newPoints } });
                  }}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder={`卖点 ${index + 1}`}
                />
                {formData.basic.sellingPoints.length > 1 && (
                  <button
                    onClick={() => {
                      const newPoints = formData.basic.sellingPoints.filter((_: any, i: number) => i !== index);
                      setFormData({ ...formData, basic: { ...formData.basic, sellingPoints: newPoints } });
                    }}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() => setFormData({ ...formData, basic: { ...formData.basic, sellingPoints: [...formData.basic.sellingPoints, ''] } })}
              className="w-full py-2 border-2 border-dashed border-gray-300 hover:border-purple-400 text-gray-600 hover:text-purple-600 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              添加卖点
            </button>
          </div>
        </div>

        {/* 产品标签 */}
        <div className="border-t pt-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            产品标签
          </label>
          <div className="flex flex-wrap gap-2">
            {formData.basic.tags.map((tag: string, index: number) => (
              <div key={index} className="flex items-center gap-1 px-3 py-1.5 bg-purple-50 border border-purple-200 rounded-full">
                <input
                  type="text"
                  value={tag}
                  onChange={(e) => {
                    const newTags = [...formData.basic.tags];
                    newTags[index] = e.target.value;
                    setFormData({ ...formData, basic: { ...formData.basic, tags: newTags } });
                  }}
                  className="w-20 bg-transparent border-none focus:outline-none text-sm text-purple-900"
                  placeholder="标签"
                />
                <button
                  onClick={() => {
                    const newTags = formData.basic.tags.filter((_: any, i: number) => i !== index);
                    setFormData({ ...formData, basic: { ...formData.basic, tags: newTags } });
                  }}
                  className="text-purple-500 hover:text-purple-700"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <button
              onClick={() => setFormData({ ...formData, basic: { ...formData.basic, tags: [...formData.basic.tags, ''] } })}
              className="px-3 py-1.5 border-2 border-dashed border-purple-300 hover:border-purple-400 text-purple-600 rounded-full transition-all flex items-center gap-1 text-sm"
            >
              <Plus className="w-3 h-3" />
              添加
            </button>
          </div>
        </div>

        {/* AI智能首图制作 */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-purple-500" />
              AI��能首图制作 <span className="text-sm text-gray-500">(5张)</span>
            </h4>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  // AI生成所有首图
                  setMainImages(mainImages.map(img => ({ ...img, processing: true })));
                  setTimeout(() => {
                    setMainImages(mainImages.map((img, idx) => ({
                      ...img,
                      url: `https://via.placeholder.com/400x400?text=AI首图${idx + 1}`,
                      type: 'ai',
                      processing: false
                    })));
                  }, 2000);
                }}
                className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm flex items-center gap-1 hover:opacity-90 transition-opacity"
              >
                <Wand2 className="w-4 h-4" />
                AI生成全部
              </button>
            </div>
          </div>

          {/* 首图列表 */}
          <div className="grid grid-cols-5 gap-3 mb-4">
            {mainImages.map((img, index) => (
              <div key={img.id} className="relative group">
                <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50 hover:border-purple-400 transition-colors">
                  {img.processing ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <Loader className="w-6 h-6 text-purple-500 animate-spin" />
                    </div>
                  ) : img.url ? (
                    <img src={img.url} alt={`首图${index + 1}`} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                      <Upload className="w-6 h-6 mb-1" />
                      <span className="text-xs">首图{index + 1}</span>
                    </div>
                  )}
                </div>
                
                {/* 操作按钮 */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-1">
                  <button
                    onClick={() => {
                      const newImages = [...mainImages];
                      newImages[index] = { ...newImages[index], processing: true };
                      setMainImages(newImages);
                      setTimeout(() => {
                        newImages[index] = { 
                          ...newImages[index], 
                          url: `https://via.placeholder.com/400x400?text=AI首图${index + 1}`,
                          type: 'ai',
                          processing: false 
                        };
                        setMainImages([...newImages]);
                      }, 1500);
                    }}
                    className="p-1.5 bg-purple-500 hover:bg-purple-600 text-white rounded transition-colors"
                    title="AI生成"
                  >
                    <Sparkles className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => {
                      // 手工上传
                      const newImages = [...mainImages];
                      newImages[index] = { ...newImages[index], url: `https://via.placeholder.com/400x400?text=上传${index + 1}`, type: 'manual' };
                      setMainImages(newImages);
                    }}
                    className="p-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors"
                    title="手工上传"
                  >
                    <Upload className="w-3 h-3" />
                  </button>
                  {img.url && (
                    <button
                      onClick={() => {
                        const newImages = [...mainImages];
                        newImages[index] = { ...newImages[index], url: '', type: 'manual' };
                        setMainImages(newImages);
                      }}
                      className="p-1.5 bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
                      title="删除"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
                
                {/* 类型标签 */}
                {img.url && (
                  <div className="absolute top-1 right-1">
                    <span className={`px-1.5 py-0.5 rounded text-xs text-white ${img.type === 'ai' ? 'bg-purple-500' : 'bg-blue-500'}`}>
                      {img.type === 'ai' ? 'AI' : '手工'}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* AI背景处理选项 */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 mb-3">
            <div className="flex items-center justify-between mb-3">
              <h5 className="text-sm font-medium text-gray-900 flex items-center gap-2">
                <Palette className="w-4 h-4 text-purple-500" />
                AI背景处理
              </h5>
              <button
                onClick={() => {
                  // 批量应用背景处理
                  alert('正在为所有首图应用背景处理...');
                }}
                className="text-xs px-3 py-1 bg-white hover:bg-gray-50 border border-purple-200 rounded-lg transition-colors"
              >
                批量应用
              </button>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-gray-600">纯色背景：</span>
                {[
                  { name: '纯白', color: 'white', border: true },
                  { name: '粉色', color: '#FFE4E9' },
                  { name: '蓝色', color: '#E3F2FD' },
                  { name: '紫色', color: '#F3E5F5' },
                  { name: '绿色', color: '#E8F5E9' },
                  { name: '黄色', color: '#FFF9C4' },
                ].map((bg) => (
                  <button
                    key={bg.name}
                    onClick={() => {
                      const colors = selectedBgColors.includes(bg.color)
                        ? selectedBgColors.filter(c => c !== bg.color)
                        : [...selectedBgColors, bg.color];
                      setSelectedBgColors(colors);
                    }}
                    className={`px-2 py-1 text-xs rounded flex items-center gap-1 transition-all ${
                      selectedBgColors.includes(bg.color)
                        ? 'bg-purple-500 text-white'
                        : 'bg-white hover:bg-gray-50 text-gray-700 border'
                    }`}
                  >
                    <div 
                      className={`w-3 h-3 rounded-full ${bg.border ? 'border border-gray-300' : ''}`}
                      style={{ backgroundColor: bg.color }}
                    />
                    {bg.name}
                  </button>
                ))}
              </div>
              
              <div className="grid grid-cols-3 gap-2 text-xs">
                <button className="px-2 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 rounded text-left">
                  <div className="font-medium text-gray-900">尺寸调整</div>
                  <div className="text-gray-500">AI自动适配</div>
                </button>
                <button className="px-2 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 rounded text-left">
                  <div className="font-medium text-gray-900">位置优化</div>
                  <div className="text-gray-500">居中/偏移</div>
                </button>
                <button className="px-2 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 rounded text-left">
                  <div className="font-medium text-gray-900">营销标签</div>
                  <div className="text-gray-500">促销文案</div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 宝贝详情图编辑器 */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-500" />
              宝贝详情图 <span className="text-sm text-gray-500">(可插入/编辑/排序)</span>
            </h4>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  // 从模板生成详情图
                  setDetailImages([
                    { id: 1, url: 'https://via.placeholder.com/800x400?text=AI成分说明', type: 'ai', title: '成分说明' },
                    { id: 2, url: 'https://via.placeholder.com/800x400?text=AI功效展示', type: 'ai', title: '功效展示' },
                    { id: 3, url: 'https://via.placeholder.com/800x400?text=AI使用方法', type: 'ai', title: '使用方法' },
                  ]);
                }}
                className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg text-sm flex items-center gap-1 hover:opacity-90 transition-opacity"
              >
                <Layers className="w-4 h-4" />
                AI生成详情图
              </button>
              <button
                onClick={() => {
                  setDetailImages([...detailImages, { 
                    id: Date.now(), 
                    url: '', 
                    type: 'manual',
                    title: `详情图${detailImages.length + 1}`
                  }]);
                }}
                className="px-3 py-1.5 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 rounded-lg text-sm flex items-center gap-1 transition-colors"
              >
                <Plus className="w-4 h-4" />
                添加图片
              </button>
            </div>
          </div>

          {/* 详情图列表 */}
          {detailImages.length === 0 ? (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 mb-4">还没有添加详情图</p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setDetailImages([
                      { id: 1, url: 'https://via.placeholder.com/800x400?text=AI成分说明', type: 'ai', title: '成分说明' },
                      { id: 2, url: 'https://via.placeholder.com/800x400?text=AI功效展示', type: 'ai', title: '功效展示' },
                    ]);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Sparkles className="w-4 h-4" />
                  AI智能生成
                </button>
                <button
                  onClick={() => {
                    setDetailImages([{ id: 1, url: '', type: 'manual', title: '详情图1' }]);
                  }}
                  className="px-4 py-2 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  手工上传
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {detailImages.map((img, index) => (
                <div key={img.id} className="group bg-white border border-gray-200 rounded-lg p-3 hover:border-purple-300 transition-colors">
                  <div className="flex items-start gap-3">
                    {/* 拖拽手柄 */}
                    <div className="flex flex-col gap-0.5 cursor-move pt-2">
                      <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                      <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                      <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    </div>

                    {/* 图片预览 */}
                    <div className="w-32 h-20 bg-gray-100 rounded border border-gray-200 overflow-hidden flex-shrink-0">
                      {img.url ? (
                        <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <ImageIcon className="w-6 h-6" />
                        </div>
                      )}
                    </div>

                    {/* 信息和操作 */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <input
                          type="text"
                          value={img.title}
                          onChange={(e) => {
                            const newImages = [...detailImages];
                            newImages[index] = { ...newImages[index], title: e.target.value };
                            setDetailImages(newImages);
                          }}
                          className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                          placeholder="图片标题"
                        />
                        <span className={`px-2 py-0.5 rounded text-xs text-white ${img.type === 'ai' ? 'bg-blue-500' : 'bg-gray-500'}`}>
                          {img.type === 'ai' ? 'AI' : '手工'}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const newImages = [...detailImages];
                            newImages[index] = { 
                              ...newImages[index], 
                              url: `https://via.placeholder.com/800x400?text=AI优化${index + 1}`,
                              type: 'ai'
                            };
                            setDetailImages(newImages);
                          }}
                          className="px-2 py-1 text-xs bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded hover:opacity-90 transition-opacity flex items-center gap-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          AI优化
                        </button>
                        <button
                          onClick={() => {
                            const newImages = [...detailImages];
                            newImages[index] = { 
                              ...newImages[index], 
                              url: `https://via.placeholder.com/800x400?text=上传${index + 1}`,
                              type: 'manual'
                            };
                            setDetailImages(newImages);
                          }}
                          className="px-2 py-1 text-xs bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 rounded transition-colors flex items-center gap-1"
                        >
                          <Upload className="w-3 h-3" />
                          重新上传
                        </button>
                        <button
                          onClick={() => {
                            setDetailImages(detailImages.filter((_, i) => i !== index));
                          }}
                          className="px-2 py-1 text-xs bg-white hover:bg-red-50 border border-red-200 text-red-600 rounded transition-colors flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          删除
                        </button>
                      </div>
                    </div>

                    {/* 排序 */}
                    <div className="flex flex-col gap-1">
                      <button
                        onClick={() => {
                          if (index > 0) {
                            const newImages = [...detailImages];
                            [newImages[index - 1], newImages[index]] = [newImages[index], newImages[index - 1]];
                            setDetailImages(newImages);
                          }
                        }}
                        disabled={index === 0}
                        className="p-1 hover:bg-gray-100 rounded disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <ChevronDown className="w-4 h-4 rotate-180" />
                      </button>
                      <button
                        onClick={() => {
                          if (index < detailImages.length - 1) {
                            const newImages = [...detailImages];
                            [newImages[index], newImages[index + 1]] = [newImages[index + 1], newImages[index]];
                            setDetailImages(newImages);
                          }
                        }}
                        disabled={index === detailImages.length - 1}
                        className="p-1 hover:bg-gray-100 rounded disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 详情文案辅助区域 */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { key: 'ingredients', label: '成分说明', icon: FileCheck },
              { key: 'effectiveness', label: '功效说明', icon: Target },
              { key: 'usage', label: '使用方法', icon: Lightbulb },
              { key: 'brandStory', label: '品牌故事', icon: Award },
            ].map((item) => (
              <div key={item.key} className="relative">
                <label className="block text-xs font-medium text-gray-700 mb-1.5 flex items-center gap-1">
                  <item.icon className="w-3 h-3" />
                  {item.label}
                </label>
                <div className="relative">
                  <textarea
                    rows={2}
                    value={(formData.detail as any)[item.key] || ''}
                    onChange={(e) => setFormData({ ...formData, detail: { ...formData.detail, [item.key]: e.target.value } })}
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                    placeholder={`手工输入或AI生成${item.label}...`}
                  />
                  <button
                    onClick={() => handleAIOptimize(item.key)}
                    disabled={aiProcessing === item.key}
                    className="absolute right-2 bottom-2 p-1 hover:bg-purple-50 rounded transition-colors"
                    title="AI生成"
                  >
                    {aiProcessing === item.key ? (
                      <Loader className="w-3 h-3 text-purple-500 animate-spin" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-purple-500" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // 渲染素材模块（选填）
  const renderMaterialsModule = () => {
    // 朋友圈素材
    if (activeMaterialTab === 'moments') {
      return (
        <div className="space-y-6">
          <div className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-blue-900 mb-2">🔵 朋友圈素材完整度检查（选填）</p>
                <div className="grid grid-cols-4 gap-2 text-xs">
                  {[
                    { label: '种草文案', value: formData.moments.grassPlantingCopy[0] },
                    { label: '促销文案', value: formData.moments.promotionalCopy[0] },
                    { label: '教程文案', value: formData.moments.tutorialCopy },
                    { label: '节日文案', value: formData.moments.festivalCopy },
                  ].map((item, idx) => (
                    <div key={idx} className={`flex items-center gap-1 ${item.value ? 'text-green-700' : 'text-gray-500'}`}>
                      {item.value ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => handleAIOptimize('moments')}
                disabled={aiProcessing === 'moments'}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium transition-all disabled:opacity-50 flex items-center gap-2 shadow-md whitespace-nowrap"
              >
                {aiProcessing === 'moments' ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    生成中
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    AI生成
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            {/* 种草文案 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                种草文案 💕
              </label>
              <div className="space-y-2">
                {formData.moments.grassPlantingCopy.map((copy: string, index: number) => (
                  <div key={index} className="flex gap-2">
                    <textarea
                      rows={2}
                      value={copy}
                      onChange={(e) => {
                        const newCopy = [...formData.moments.grassPlantingCopy];
                        newCopy[index] = e.target.value;
                        setFormData({ ...formData, moments: { ...formData.moments, grassPlantingCopy: newCopy } });
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                      placeholder={`种草文案 ${index + 1}`}
                    />
                    {formData.moments.grassPlantingCopy.length > 1 && (
                      <button
                        onClick={() => {
                          const newCopy = formData.moments.grassPlantingCopy.filter((_: any, i: number) => i !== index);
                          setFormData({ ...formData, moments: { ...formData.moments, grassPlantingCopy: newCopy } });
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={() => setFormData({ ...formData, moments: { ...formData.moments, grassPlantingCopy: [...formData.moments.grassPlantingCopy, ''] } })}
                  className="w-full py-2 border-2 border-dashed border-gray-300 hover:border-purple-400 text-gray-600 hover:text-purple-600 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  添加种草文案
                </button>
              </div>
            </div>

            {/* 促销文案 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                促销文案 🔥
              </label>
              <div className="space-y-2">
                {formData.moments.promotionalCopy.map((copy: string, index: number) => (
                  <div key={index} className="flex gap-2">
                    <textarea
                      rows={2}
                      value={copy}
                      onChange={(e) => {
                        const newCopy = [...formData.moments.promotionalCopy];
                        newCopy[index] = e.target.value;
                        setFormData({ ...formData, moments: { ...formData.moments, promotionalCopy: newCopy } });
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                      placeholder={`促销文案 ${index + 1}`}
                    />
                    {formData.moments.promotionalCopy.length > 1 && (
                      <button
                        onClick={() => {
                          const newCopy = formData.moments.promotionalCopy.filter((_: any, i: number) => i !== index);
                          setFormData({ ...formData, moments: { ...formData.moments, promotionalCopy: newCopy } });
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={() => setFormData({ ...formData, moments: { ...formData.moments, promotionalCopy: [...formData.moments.promotionalCopy, ''] } })}
                  className="w-full py-2 border-2 border-dashed border-gray-300 hover:border-purple-400 text-gray-600 hover:text-purple-600 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  添加促销文案
                </button>
              </div>
            </div>

            {/* 其他文案 */}
            {[
              { key: 'tutorialCopy', label: '教程文案', emoji: '📖' },
              { key: 'testimonialCopy', label: '晒单文案', emoji: '⭐' },
              { key: 'festivalCopy', label: '节日文案', emoji: '🎉' },
            ].map((item) => (
              <div key={item.key}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {item.label} {item.emoji}
                </label>
                <textarea
                  rows={3}
                  value={(formData.moments as any)[item.key]}
                  onChange={(e) => setFormData({ ...formData, moments: { ...formData.moments, [item.key]: e.target.value } })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  placeholder={`请输入${item.label}...`}
                />
              </div>
            ))}

            {/* 话术标签 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                话术标签 #
              </label>
              <div className="flex flex-wrap gap-2">
                {formData.moments.talkingPoints.map((point: string, index: number) => (
                  <div key={index} className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-full">
                    <input
                      type="text"
                      value={point}
                      onChange={(e) => {
                        const newPoints = [...formData.moments.talkingPoints];
                        newPoints[index] = e.target.value;
                        setFormData({ ...formData, moments: { ...formData.moments, talkingPoints: newPoints } });
                      }}
                      className="w-24 bg-transparent border-none focus:outline-none text-sm text-blue-900"
                      placeholder="标签"
                    />
                    <button
                      onClick={() => {
                        const newPoints = formData.moments.talkingPoints.filter((_: any, i: number) => i !== index);
                        setFormData({ ...formData, moments: { ...formData.moments, talkingPoints: newPoints } });
                      }}
                      className="text-blue-500 hover:text-blue-700"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setFormData({ ...formData, moments: { ...formData.moments, talkingPoints: [...formData.moments.talkingPoints, ''] } })}
                  className="px-3 py-1.5 border-2 border-dashed border-blue-300 hover:border-blue-400 text-blue-600 rounded-full transition-all flex items-center gap-1 text-sm"
                >
                  <Plus className="w-3 h-3" />
                  添加
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 社群种草
    if (activeMaterialTab === 'community') {
      return (
        <div className="space-y-6">
          <div className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-blue-900 mb-2">🔵 社群种草完整度检查（选填）</p>
                <div className="grid grid-cols-4 gap-2 text-xs">
                  {[
                    { label: '产品介绍', value: formData.community.productIntro },
                    { label: '痛点分析', value: formData.community.painPointAnalysis },
                    { label: '解决方案', value: formData.community.solution },
                    { label: '优势分析', value: formData.community.advantageAnalysis },
                    { label: '使用教程', value: formData.community.usageTutorial },
                    { label: '常见问题', value: formData.community.faq },
                    { label: '促单话术', value: formData.community.closingScript },
                    { label: '直播脚本', value: formData.community.liveScript },
                  ].map((item, idx) => (
                    <div key={idx} className={`flex items-center gap-1 ${item.value ? 'text-green-700' : 'text-gray-500'}`}>
                      {item.value ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => handleAIOptimize('community')}
                disabled={aiProcessing === 'community'}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium transition-all disabled:opacity-50 flex items-center gap-2 shadow-md whitespace-nowrap"
              >
                {aiProcessing === 'community' ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    生成中
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    AI生成
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
            {[
              { key: 'productIntro', label: '产品介绍话术', emoji: '💬', rows: 4 },
              { key: 'painPointAnalysis', label: '痛点分析话术', emoji: '🎯', rows: 4 },
              { key: 'solution', label: '解决方案话术', emoji: '✨', rows: 4 },
              { key: 'advantageAnalysis', label: '优势分析话术', emoji: '🌟', rows: 4 },
              { key: 'usageTutorial', label: '使用教程话术', emoji: '📖', rows: 4 },
              { key: 'faq', label: '常见问题解答', emoji: '❓', rows: 5 },
              { key: 'closingScript', label: '促单话术', emoji: '🔥', rows: 4 },
              { key: 'liveScript', label: '直播脚本', emoji: '🎬', rows: 6 },
              { key: 'chatScenarios', label: '社群聊天场景话术', emoji: '💬', rows: 6 },
            ].map((item) => (
              <div key={item.key}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {item.label} {item.emoji}
                </label>
                <textarea
                  rows={item.rows}
                  value={(formData.community as any)[item.key]}
                  onChange={(e) => setFormData({ ...formData, community: { ...formData.community, [item.key]: e.target.value } })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  placeholder={`请输入${item.label}...`}
                />
              </div>
            ))}

            {/* 客户见证 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                客户见证 ⭐
              </label>
              <div className="space-y-2">
                {formData.community.testimonials.map((testimonial: string, index: number) => (
                  <div key={index} className="flex gap-2">
                    <textarea
                      rows={2}
                      value={testimonial}
                      onChange={(e) => {
                        const newTestimonials = [...formData.community.testimonials];
                        newTestimonials[index] = e.target.value;
                        setFormData({ ...formData, community: { ...formData.community, testimonials: newTestimonials } });
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                      placeholder={`客户见证 ${index + 1}`}
                    />
                    {formData.community.testimonials.length > 1 && (
                      <button
                        onClick={() => {
                          const newTestimonials = formData.community.testimonials.filter((_: any, i: number) => i !== index);
                          setFormData({ ...formData, community: { ...formData.community, testimonials: newTestimonials } });
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={() => setFormData({ ...formData, community: { ...formData.community, testimonials: [...formData.community.testimonials, ''] } })}
                  className="w-full py-2 border-2 border-dashed border-gray-300 hover:border-purple-400 text-gray-600 hover:text-purple-600 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  添加客户见证
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 视频素材
    if (activeMaterialTab === 'videos') {
      return (
        <div className="space-y-6">
          <div className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                <Video className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-blue-900 mb-2">🔵 视频素材完整度检查（选填）</p>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {[
                    { label: '直播脚本', value: formData.videos.liveStreamScript },
                    { label: '视频字幕', value: formData.videos.videoCaptions },
                    { label: '视频创意', value: formData.videos.videoIdeas },
                  ].map((item, idx) => (
                    <div key={idx} className={`flex items-center gap-1 ${item.value ? 'text-green-700' : 'text-gray-500'}`}>
                      {item.value ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => handleAIOptimize('videos')}
                disabled={aiProcessing === 'videos'}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium transition-all disabled:opacity-50 flex items-center gap-2 shadow-md whitespace-nowrap"
              >
                {aiProcessing === 'videos' ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    生成中
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    AI生成
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
            {[
              { key: 'liveStreamScript', label: '直播话术脚本', rows: 6 },
              { key: 'videoCaptions', label: '视频字幕文案', rows: 3 },
              { key: 'videoIdeas', label: '视频创意脚本', rows: 5 },
              { key: 'storyboard', label: '分镜脚本', rows: 5 },
            ].map((item) => (
              <div key={item.key}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {item.label}
                </label>
                <textarea
                  rows={item.rows}
                  value={(formData.videos as any)[item.key]}
                  onChange={(e) => setFormData({ ...formData, videos: { ...formData.videos, [item.key]: e.target.value } })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  placeholder={`请输入${item.label}...`}
                />
              </div>
            ))}
          </div>
        </div>
      );
    }
  };

  // 渲染定价策略（选填模块）
  const renderPricingModule = () => (
    <div className="space-y-6">
      <div className="p-5 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg">
            <DollarSign className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-green-900 mb-2">🟢 定价策略完整度检查（选填）</p>
            <div className="grid grid-cols-4 gap-2 text-xs">
              {[
                { label: '成本价', value: formData.pricing.costPrice > 0 },
                { label: '零售价', value: formData.pricing.retailPrice > 0 },
                { label: '市场价', value: formData.pricing.marketPrice > 0 },
                { label: '代理价', value: formData.pricing.agentPrice > 0 },
                { label: '佣金设置', value: formData.pricing.commission.level1 },
                { label: '竞品分析', value: formData.pricing.competitorAnalysis },
                { label: '定价策略', value: formData.pricing.pricingStrategy },
              ].map((item, idx) => (
                <div key={idx} className={`flex items-center gap-1 ${item.value ? 'text-green-700' : 'text-gray-500'}`}>
                  {item.value ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => handleAIOptimize('pricing')}
            disabled={aiProcessing === 'pricing' || !formData.pricing.costPrice}
            className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-lg font-medium transition-all disabled:opacity-50 flex items-center gap-2 shadow-md whitespace-nowrap"
          >
            {aiProcessing === 'pricing' ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                计算中
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                AI计算
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">价格体系</h4>
          <div className="grid grid-cols-3 gap-4">
            {[
              { key: 'costPrice', label: '成本价', required: true },
              { key: 'retailPrice', label: '零售价' },
              { key: 'marketPrice', label: '市场价' },
              { key: 'agentPrice', label: '代理价' },
              { key: 'activityPrice', label: '活动价' },
              { key: 'profitMargin', label: '利润率(%)' },
            ].map((item) => (
              <div key={item.key}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {item.label} {item.required && <span className="text-red-500">*</span>}
                </label>
                <input
                  type="number"
                  value={(formData.pricing as any)[item.key]}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    pricing: { ...formData.pricing, [item.key]: parseFloat(e.target.value) || 0 } 
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="0.00"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="border-t pt-6">
          <h4 className="font-semibold text-gray-900 mb-4">佣金设置</h4>
          <div className="grid grid-cols-3 gap-4">
            {[
              { key: 'level1', label: '一级佣金(%)' },
              { key: 'level2', label: '二级佣金(%)' },
              { key: 'level3', label: '三级佣金(%)' },
            ].map((item) => (
              <div key={item.key}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {item.label}
                </label>
                <input
                  type="text"
                  value={(formData.pricing.commission as any)[item.key]}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    pricing: { 
                      ...formData.pricing, 
                      commission: { ...formData.pricing.commission, [item.key]: e.target.value } 
                    } 
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="如：15"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="border-t pt-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                竞品分析
              </label>
              <textarea
                rows={4}
                value={formData.pricing.competitorAnalysis}
                onChange={(e) => setFormData({ ...formData, pricing: { ...formData.pricing, competitorAnalysis: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="分析同类产品的价格定位..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                定价策略建议
              </label>
              <textarea
                rows={4}
                value={formData.pricing.pricingStrategy}
                onChange={(e) => setFormData({ ...formData, pricing: { ...formData.pricing, pricingStrategy: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="根据市场情况制定定价策略..."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="relative px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 rounded-t-2xl">
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {mode === 'create' ? 'AI智能上货' : '编辑产品信息'}
                </h2>
                <p className="text-sm text-white/90 mt-1">
                  支持手工填写 · AI智能生成 · 一键全局优化
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* AI全局优化按钮 */}
              <button
                onClick={() => handleAIOptimize('global')}
                disabled={aiProcessing === 'global'}
                className="px-5 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-xl font-medium transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg border border-white/30"
              >
                {aiProcessing === 'global' ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    <span>AI优化中...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    <span>AI全局优化</span>
                  </>
                )}
              </button>
              <button
                onClick={onClose}
                className="p-2.5 hover:bg-white/20 rounded-xl transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex">
          {/* 左侧导航 */}
          <div className="w-56 border-r border-gray-200 bg-gray-50 flex flex-col">
            <div className="p-4 space-y-2 overflow-y-auto flex-1">
              {MODULE_TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveModule(tab.id)}
                    className={`w-full p-3 rounded-xl transition-all flex items-center gap-3 ${
                      activeModule === tab.id
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                        : 'bg-white hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-sm">{tab.name}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      tab.color === 'red' 
                        ? 'bg-red-100 text-red-700' 
                        : tab.color === 'blue'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {tab.badge}
                    </span>
                  </button>
                );
              })}

              {/* 素材模块子标签 */}
              {activeModule === 'materials' && (
                <div className="ml-4 mt-2 space-y-1 border-l-2 border-purple-200 pl-2">
                  {MATERIAL_TABS.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveMaterialTab(tab.id)}
                        className={`w-full p-2 rounded-lg transition-all flex items-center gap-2 text-sm ${
                          activeMaterialTab === tab.id
                            ? 'bg-purple-100 text-purple-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {tab.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* 右侧内容区 */}
          <div className="flex-1 overflow-y-auto bg-gray-50">
            <div className="p-6 max-w-5xl mx-auto">
              {/* 知识库上传（可选） */}
              {mode === 'create' && renderKnowledgeBase()}

              {/* 产品类型选择 */}
              {renderProductTypeSelection()}

              {/* 主内容区域 */}
              {activeModule === 'required' && renderBasicInfo()}
              {activeModule === 'materials' && renderMaterialsModule()}
              {activeModule === 'pricing' && renderPricingModule()}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-gray-200 bg-white flex items-center justify-between">
          <div className="text-sm text-gray-600">
            <span className="font-medium text-red-600">*</span> 必填项 | 
            <span className="text-blue-600 ml-1">选填项</span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-6 py-2.5 border-2 border-gray-300 hover:border-gray-400 text-gray-700 rounded-xl font-medium transition-all"
            >
              取消
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Save className="w-5 h-5" />
              保存产品
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
