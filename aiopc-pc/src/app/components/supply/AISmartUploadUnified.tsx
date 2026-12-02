import { useState } from 'react';
import {
  Sparkles,
  Package,
  Upload,
  FileText,
  Image as ImageIcon,
  Video,
  DollarSign,
  Wand2,
  CheckCircle,
  AlertCircle,
  Brain,
  FolderOpen,
  Plus,
  X,
  Eye,
  Download,
  ChevronDown,
  ChevronUp,
  Zap,
  Target,
  TrendingUp,
  ShoppingBag,
  Users,
  Globe,
  Pill,
  Layers,
} from 'lucide-react';

type ProductCategory = 'goods' | 'knowledge' | 'cross-border' | 'medicine' | 'cps';

interface ProductBasicInfo {
  name: string;
  category: ProductCategory;
  subCategory: string;
  brand: string;
  specifications: string;
  description: string;
}

interface MaterialPackage {
  id: string;
  name: string;
  type: 'folder' | 'zip';
  files: number;
  size: string;
  status: 'analyzing' | 'completed' | 'error';
  extractedData?: {
    images: number;
    videos: number;
    documents: number;
  };
}

interface PricingStrategy {
  cost: number;
  retailPrice: number;
  wholesalePrice: number;
  distributorPrice: number;
  agentPrice: number;
  profitMargin: number;
}

export function AISmartUploadUnified() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  const [uploadedPackages, setUploadedPackages] = useState<MaterialPackage[]>([]);
  const [isAIProcessing, setIsAIProcessing] = useState(false);
  const [basicInfo, setBasicInfo] = useState<ProductBasicInfo | null>(null);
  const [mainImages, setMainImages] = useState<string[]>([]);
  const [detailImages, setDetailImages] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [pricingStrategy, setPricingStrategy] = useState<PricingStrategy | null>(null);
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'category',
    'upload',
    'basic',
  ]);

  const categories = [
    {
      id: 'goods' as ProductCategory,
      name: '商品类',
      icon: ShoppingBag,
      color: 'blue',
      examples: ['保健品', '美妆', '服装', '电子产品'],
    },
    {
      id: 'knowledge' as ProductCategory,
      name: '知识付费',
      icon: FileText,
      color: 'purple',
      examples: ['在线课程', '电子书', '会员服务'],
    },
    {
      id: 'cross-border' as ProductCategory,
      name: '跨境产品',
      icon: Globe,
      color: 'green',
      examples: ['海淘商品', '进口食品', '国际品牌'],
    },
    {
      id: 'medicine' as ProductCategory,
      name: '药品类',
      icon: Pill,
      color: 'red',
      examples: ['处方药', '非处方药', '保健品'],
    },
    {
      id: 'cps' as ProductCategory,
      name: 'CPS产品',
      icon: Layers,
      color: 'orange',
      examples: ['联盟营销', '分销产品'],
    },
  ];

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const handlePackageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newPackages: MaterialPackage[] = Array.from(files).map((file, index) => ({
      id: `pkg-${Date.now()}-${index}`,
      name: file.name,
      type: file.name.endsWith('.zip') ? 'zip' : 'folder',
      files: Math.floor(Math.random() * 50) + 10,
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
      status: 'analyzing',
    }));

    setUploadedPackages([...uploadedPackages, ...newPackages]);

    // 模拟AI分析
    newPackages.forEach((pkg, index) => {
      setTimeout(() => {
        setUploadedPackages((prev) =>
          prev.map((p) =>
            p.id === pkg.id
              ? {
                  ...p,
                  status: 'completed',
                  extractedData: {
                    images: Math.floor(Math.random() * 20) + 5,
                    videos: Math.floor(Math.random() * 5) + 1,
                    documents: Math.floor(Math.random() * 10) + 3,
                  },
                }
              : p
          )
        );
      }, 2000 * (index + 1));
    });
  };

  const handleAIAutoFill = () => {
    setIsAIProcessing(true);

    setTimeout(() => {
      // 填充基础信息
      setBasicInfo({
        name: 'NMN抗衰老胶囊 9000mg高纯度 美国进口 60粒装',
        category: selectedCategory || 'goods',
        subCategory: '保健品',
        brand: 'NutraLife',
        specifications: '60粒/瓶，每粒9000mg',
        description:
          '美国进口NMN抗衰老胶囊，高纯度≥99%，FDA+GMP双认证。科学配方添加白藜芦醇，协同增效。适合30岁以上人群，提升NAD+水平，激活长寿基因，延缓衰老进程。每日1-2粒，温水送服。',
      });

      // 填充图片
      setMainImages([
        'main-1.jpg',
        'main-2.jpg',
        'main-3.jpg',
        'main-4.jpg',
        'main-5.jpg',
      ]);
      setDetailImages([
        'detail-1.jpg',
        'detail-2.jpg',
        'detail-3.jpg',
        'detail-4.jpg',
        'detail-5.jpg',
        'detail-6.jpg',
        'detail-7.jpg',
        'detail-8.jpg',
      ]);
      setVideos(['video-1.mp4', 'video-2.mp4']);

      // 填充定价
      setPricingStrategy({
        cost: 120,
        retailPrice: 299,
        wholesalePrice: 239,
        distributorPrice: 199,
        agentPrice: 179,
        profitMargin: 59.9,
      });

      setIsAIProcessing(false);

      // 自动展开所有部分
      setExpandedSections([
        'category',
        'upload',
        'basic',
        'materials',
        'pricing',
        'channels',
      ]);
    }, 2000);
  };

  const handleAIPriceAnalysis = () => {
    alert('AI正在分析市场价格...\n\n建议零售价: ¥299\n建议批发价: ¥239\n预计利润率: 59.9%');
  };

  const SectionHeader = ({
    title,
    subtitle,
    icon: Icon,
    sectionId,
    badge,
  }: {
    title: string;
    subtitle: string;
    icon: any;
    sectionId: string;
    badge?: string;
  }) => {
    const isExpanded = expandedSections.includes(sectionId);
    return (
      <div
        className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-xl cursor-pointer hover:from-blue-100 hover:to-indigo-100 transition-colors"
        onClick={() => toggleSection(sectionId)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-lg">{title}</h3>
              {badge && (
                <span className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded-full">
                  {badge}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600">{subtitle}</p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部固定标题栏 */}
      <div className="bg-white border-b sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-2xl font-semibold">AI智能上货</h1>
              </div>
              <p className="text-gray-600">一键上传，AI自动填充，3分钟完成上货</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleAIAutoFill}
                disabled={uploadedPackages.length === 0 || isAIProcessing}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold flex items-center gap-2 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 transition-all"
              >
                <Wand2 className="w-5 h-5" />
                {isAIProcessing ? 'AI处理中...' : 'AI一键填充'}
              </button>
              <button className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                提交审核
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 主内容区域 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. 产品分类选择 */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <SectionHeader
                title="选择产品分类"
                subtitle="AI将根据分类自动优化上货流程"
                icon={Package}
                sectionId="category"
                badge="必填"
              />
              {expandedSections.includes('category') && (
                <div className="p-6">
                  <div className="grid grid-cols-5 gap-3">
                    {categories.map((category) => {
                      const Icon = category.icon;
                      const isSelected = selectedCategory === category.id;

                      return (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`p-4 border-2 rounded-xl text-center transition-all ${
                            isSelected
                              ? `border-${category.color}-500 bg-${category.color}-50`
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div
                            className={`w-12 h-12 mx-auto mb-2 rounded-lg flex items-center justify-center ${
                              isSelected
                                ? `bg-${category.color}-500 text-white`
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <p className="font-medium text-sm mb-1">{category.name}</p>
                          {isSelected && <CheckCircle className="w-4 h-4 text-green-500 mx-auto" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 2. 资料包上传 */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <SectionHeader
                title="上传产品资料包"
                subtitle="支持文件夹、ZIP，AI自动识别图片、视频、文档"
                icon={Upload}
                sectionId="upload"
                badge="必填"
              />
              {expandedSections.includes('upload') && (
                <div className="p-6">
                  {/* 上传区域 */}
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-dashed border-blue-300 mb-4">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FolderOpen className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">拖拽或点击上传</h3>
                      <p className="text-sm text-gray-600 mb-4">
                        支持文件夹、ZIP压缩包、图片、视频、文档
                      </p>
                      <label className="inline-block px-6 py-3 bg-blue-500 text-white rounded-lg cursor-pointer hover:bg-blue-600 transition-colors">
                        <input
                          type="file"
                          multiple
                          accept=".zip,.rar,image/*,video/*,.pdf,.doc,.docx"
                          onChange={handlePackageUpload}
                          className="hidden"
                        />
                        选择文件
                      </label>
                    </div>
                  </div>

                  {/* 已上传文件列表 */}
                  {uploadedPackages.length > 0 && (
                    <div className="space-y-3">
                      {uploadedPackages.map((pkg) => (
                        <div
                          key={pkg.id}
                          className="bg-gray-50 border border-gray-200 rounded-xl p-4"
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <FolderOpen className="w-6 h-6 text-blue-600" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium">{pkg.name}</h4>
                                {pkg.status === 'analyzing' && (
                                  <span className="px-2 py-1 bg-orange-50 text-orange-600 text-xs rounded-full flex items-center gap-1">
                                    <Brain className="w-3 h-3 animate-pulse" />
                                    AI分析中
                                  </span>
                                )}
                                {pkg.status === 'completed' && (
                                  <span className="px-2 py-1 bg-green-50 text-green-600 text-xs rounded-full flex items-center gap-1">
                                    <CheckCircle className="w-3 h-3" />
                                    分析完成
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                                <span>{pkg.files} 个文件</span>
                                <span>{pkg.size}</span>
                              </div>
                              {pkg.extractedData && (
                                <div className="grid grid-cols-3 gap-3">
                                  <div className="bg-blue-50 rounded-lg p-2 text-center">
                                    <p className="text-lg font-semibold text-blue-600">
                                      {pkg.extractedData.images}
                                    </p>
                                    <p className="text-xs text-gray-600">图片</p>
                                  </div>
                                  <div className="bg-purple-50 rounded-lg p-2 text-center">
                                    <p className="text-lg font-semibold text-purple-600">
                                      {pkg.extractedData.videos}
                                    </p>
                                    <p className="text-xs text-gray-600">视频</p>
                                  </div>
                                  <div className="bg-green-50 rounded-lg p-2 text-center">
                                    <p className="text-lg font-semibold text-green-600">
                                      {pkg.extractedData.documents}
                                    </p>
                                    <p className="text-xs text-gray-600">文档</p>
                                  </div>
                                </div>
                              )}
                            </div>
                            <button className="text-gray-400 hover:text-gray-600">
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 3. 基础信息 */}
            {basicInfo && (
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <SectionHeader
                  title="产品基础信息"
                  subtitle="AI已自动填充，可手动修改"
                  icon={FileText}
                  sectionId="basic"
                />
                {expandedSections.includes('basic') && (
                  <div className="p-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          产品名称 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={basicInfo.name}
                          onChange={(e) => setBasicInfo({ ...basicInfo, name: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="请输入产品名称"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            品牌
                          </label>
                          <input
                            type="text"
                            value={basicInfo.brand}
                            onChange={(e) => setBasicInfo({ ...basicInfo, brand: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            子分类
                          </label>
                          <input
                            type="text"
                            value={basicInfo.subCategory}
                            onChange={(e) =>
                              setBasicInfo({ ...basicInfo, subCategory: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            规格
                          </label>
                          <input
                            type="text"
                            value={basicInfo.specifications}
                            onChange={(e) =>
                              setBasicInfo({ ...basicInfo, specifications: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          产品描述 <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          value={basicInfo.description}
                          onChange={(e) =>
                            setBasicInfo({ ...basicInfo, description: e.target.value })
                          }
                          rows={6}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="请输入产品描述"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          AI已生成专业描述，包含产品卖点和适用人群
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 4. 产品素材 */}
            {mainImages.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <SectionHeader
                  title="产品素材"
                  subtitle="AI已处理优化，支持重新上传"
                  icon={ImageIcon}
                  sectionId="materials"
                />
                {expandedSections.includes('materials') && (
                  <div className="p-6 space-y-6">
                    {/* 主图5张 */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">主图 (5张)</h4>
                        <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                          <Plus className="w-4 h-4" />
                          添加图片
                        </button>
                      </div>
                      <div className="grid grid-cols-5 gap-3">
                        {mainImages.map((img, idx) => (
                          <div
                            key={idx}
                            className="aspect-square bg-gray-100 rounded-lg border-2 border-gray-200 hover:border-blue-500 transition-colors relative group"
                          >
                            <div className="absolute inset-0 flex items-center justify-center">
                              <ImageIcon className="w-8 h-8 text-gray-400" />
                            </div>
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center">
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="w-full py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600">
                                编辑
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-xs text-gray-600">
                          AI已优化：裁剪比例、添加营销元素、亮度调整
                        </span>
                      </div>
                    </div>

                    {/* 详情图 */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">详情图 ({detailImages.length}张)</h4>
                        <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                          <Plus className="w-4 h-4" />
                          添加图片
                        </button>
                      </div>
                      <div className="grid grid-cols-4 gap-3">
                        {detailImages.slice(0, 8).map((img, idx) => (
                          <div
                            key={idx}
                            className="aspect-square bg-gray-100 rounded-lg border-2 border-gray-200 hover:border-blue-500 transition-colors relative group"
                          >
                            <div className="absolute inset-0 flex items-center justify-center">
                              <ImageIcon className="w-8 h-8 text-gray-400" />
                            </div>
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center">
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 产品视频 */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">产品视频 ({videos.length}个)</h4>
                        <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                          <Plus className="w-4 h-4" />
                          添加视频
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {videos.map((video, idx) => (
                          <div
                            key={idx}
                            className="aspect-video bg-gray-100 rounded-lg border-2 border-gray-200 hover:border-blue-500 transition-colors relative group"
                          >
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Video className="w-8 h-8 text-gray-400" />
                            </div>
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center">
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* AI素材生成 */}
                    <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4">
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-purple-600 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-medium text-purple-900 mb-2">AI营销素材生成</h4>
                          <div className="grid grid-cols-2 gap-2">
                            <button className="px-4 py-2 bg-white border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 text-sm">
                              生成朋友圈文案
                            </button>
                            <button className="px-4 py-2 bg-white border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 text-sm">
                              生成小红书笔记
                            </button>
                            <button className="px-4 py-2 bg-white border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 text-sm">
                              生成短视频脚本
                            </button>
                            <button className="px-4 py-2 bg-white border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 text-sm">
                              生成详情页素材
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 5. 定价策略 */}
            {pricingStrategy && (
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <SectionHeader
                  title="定价策略"
                  subtitle="AI分析市场价格，推荐最优定价"
                  icon={DollarSign}
                  sectionId="pricing"
                />
                {expandedSections.includes('pricing') && (
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          成本价 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                            ¥
                          </span>
                          <input
                            type="number"
                            value={pricingStrategy.cost}
                            onChange={(e) =>
                              setPricingStrategy({
                                ...pricingStrategy,
                                cost: Number(e.target.value),
                              })
                            }
                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          零售价 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                            ¥
                          </span>
                          <input
                            type="number"
                            value={pricingStrategy.retailPrice}
                            onChange={(e) =>
                              setPricingStrategy({
                                ...pricingStrategy,
                                retailPrice: Number(e.target.value),
                              })
                            }
                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">预计利润率</span>
                        <span className="text-2xl font-semibold text-green-600">
                          {pricingStrategy.profitMargin}%
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleAIPriceAnalysis}
                      className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-5 h-5" />
                      AI智能定价分析
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 6. 渠道价格体系 */}
            {pricingStrategy && (
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <SectionHeader
                  title="渠道价格体系与政策"
                  subtitle="设置不同渠道的价格和政策"
                  icon={Target}
                  sectionId="channels"
                />
                {expandedSections.includes('channels') && (
                  <div className="p-6">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            批发价
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                              ¥
                            </span>
                            <input
                              type="number"
                              value={pricingStrategy.wholesalePrice}
                              onChange={(e) =>
                                setPricingStrategy({
                                  ...pricingStrategy,
                                  wholesalePrice: Number(e.target.value),
                                })
                              }
                              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1">批量采购价格</p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            经销商价
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                              ¥
                            </span>
                            <input
                              type="number"
                              value={pricingStrategy.distributorPrice}
                              onChange={(e) =>
                                setPricingStrategy({
                                  ...pricingStrategy,
                                  distributorPrice: Number(e.target.value),
                                })
                              }
                              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1">经销商专享价</p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            渠道价
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                              ¥
                            </span>
                            <input
                              type="number"
                              value={pricingStrategy.agentPrice}
                              onChange={(e) =>
                                setPricingStrategy({
                                  ...pricingStrategy,
                                  agentPrice: Number(e.target.value),
                                })
                              }
                              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1">渠道商最低价</p>
                        </div>
                      </div>

                      {/* 渠道政策 */}
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="font-medium mb-3">渠道政策说明</h4>
                        <textarea
                          rows={4}
                          placeholder="请输入渠道政策，例如：
• 首次进货满1000元送200元产品
• 月销售额达10000元返点5%
• 推荐新客户奖励50元/人"
                          className="w-full px-4 py-3 border border-blue-300 rounded-lg bg-white"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 右侧进度提示栏 */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* 完成度卡片 */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="font-semibold mb-4">上货进度</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">产品分类</span>
                    {selectedCategory ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-gray-300" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">资料包上传</span>
                    {uploadedPackages.length > 0 ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-gray-300" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">基础信息</span>
                    {basicInfo ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-gray-300" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">产品素材</span>
                    {mainImages.length > 0 ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-gray-300" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">定价策略</span>
                    {pricingStrategy ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-gray-300" />
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">整体完成度</span>
                    <span className="text-lg font-semibold text-blue-600">
                      {Math.round(
                        ((selectedCategory ? 1 : 0) +
                          (uploadedPackages.length > 0 ? 1 : 0) +
                          (basicInfo ? 1 : 0) +
                          (mainImages.length > 0 ? 1 : 0) +
                          (pricingStrategy ? 1 : 0)) *
                          20
                      )}
                      %
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.round(
                          ((selectedCategory ? 1 : 0) +
                            (uploadedPackages.length > 0 ? 1 : 0) +
                            (basicInfo ? 1 : 0) +
                            (mainImages.length > 0 ? 1 : 0) +
                            (pricingStrategy ? 1 : 0)) *
                            20
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* AI功能提示 */}
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5" />
                  <h3 className="font-semibold">AI智能助手</h3>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>自动识别产品类型</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>智能提取产品信息</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>自动处理图片视频</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>生成营销素材</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>推荐定价策略</span>
                  </li>
                </ul>
              </div>

              {/* 快捷操作 */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="font-semibold mb-4">快捷操作</h3>
                <div className="space-y-2">
                  <button className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                    <Eye className="w-4 h-4 inline mr-2" />
                    预览效果
                  </button>
                  <button className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                    <Download className="w-4 h-4 inline mr-2" />
                    导出数据
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
