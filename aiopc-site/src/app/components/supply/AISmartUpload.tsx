import { useState } from 'react';
import {
  Upload,
  Sparkles,
  FileText,
  Image as ImageIcon,
  Package,
  Zap,
  Brain,
  Layers,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Plus,
  X,
  Wand2,
  FolderOpen,
  Grid,
} from 'lucide-react';

type ProductCategory = 'goods' | 'knowledge' | 'cross-border' | 'medicine' | 'cps';
type UploadStep = 'category' | 'basic' | 'materials' | 'pricing' | 'review' | 'complete';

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
    productInfo?: any;
  };
}

export function AISmartUpload() {
  const [currentStep, setCurrentStep] = useState<UploadStep>('category');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  const [uploadedPackages, setUploadedPackages] = useState<MaterialPackage[]>([]);
  const [isAIProcessing, setIsAIProcessing] = useState(false);
  const [basicInfo, setBasicInfo] = useState<ProductBasicInfo | null>(null);

  const categories = [
    {
      id: 'goods' as ProductCategory,
      name: '商品类',
      icon: Package,
      color: 'blue',
      description: '实物商品、快消品等',
      examples: ['保健品', '美妆', '服装', '电子产品'],
    },
    {
      id: 'knowledge' as ProductCategory,
      name: '知识付费',
      icon: FileText,
      color: 'purple',
      description: '课程、培训、咨询等',
      examples: ['在线课程', '电子书', '会员服务'],
    },
    {
      id: 'cross-border' as ProductCategory,
      name: '跨境产品',
      icon: Grid,
      color: 'green',
      description: '海外商品、进口产品',
      examples: ['海淘商品', '进口食品', '国际品牌'],
    },
    {
      id: 'medicine' as ProductCategory,
      name: '药品类',
      icon: Plus,
      color: 'red',
      description: '药品、医疗器械等',
      examples: ['处方药', '非处方药', '保健品'],
    },
    {
      id: 'cps' as ProductCategory,
      name: 'CPS产品',
      icon: Layers,
      color: 'orange',
      description: '按销售分成的产品',
      examples: ['联盟营销', '分销产品', 'CPS推广'],
    },
  ];

  const uploadSteps = [
    { id: 'category' as UploadStep, label: '选择分类', icon: Grid },
    { id: 'basic' as UploadStep, label: '基础信息', icon: FileText },
    { id: 'materials' as UploadStep, label: '素材上传', icon: ImageIcon },
    { id: 'pricing' as UploadStep, label: '定价策略', icon: Zap },
    { id: 'review' as UploadStep, label: '审核预览', icon: CheckCircle },
    { id: 'complete' as UploadStep, label: '完成', icon: Sparkles },
  ];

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
        setUploadedPackages(prev =>
          prev.map(p =>
            p.id === pkg.id
              ? {
                  ...p,
                  status: 'completed',
                  extractedData: {
                    images: Math.floor(Math.random() * 20) + 5,
                    videos: Math.floor(Math.random() * 5) + 1,
                    documents: Math.floor(Math.random() * 10) + 3,
                    productInfo: {
                      name: 'NMN抗衰老胶囊',
                      specs: '60粒/瓶',
                      detected: true,
                    },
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
      setBasicInfo({
        name: 'NMN抗衰老胶囊 9000mg高纯度 美国进口',
        category: selectedCategory || 'goods',
        subCategory: '保健品',
        brand: 'NutraLife',
        specifications: '60粒/瓶，每粒9000mg',
        description:
          '美国进口NMN抗衰老胶囊，高纯度≥99%，FDA+GMP双认证。科学配方添加白藜芦醇，协同增效。适合30岁以上人群，提升NAD+水平，激活长寿基因，延缓衰老进程。',
      });
      setIsAIProcessing(false);
      setCurrentStep('materials');
    }, 2000);
  };

  const renderCategorySelection = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold mb-2">选择产品分类</h2>
        <p className="text-gray-600">AI将根据分类自动优化上货流程</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;

          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-6 border-2 rounded-xl text-left transition-all ${
                isSelected
                  ? `border-${category.color}-500 bg-${category.color}-50`
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    isSelected
                      ? `bg-${category.color}-500 text-white`
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                  <p className="text-sm text-gray-600">{category.description}</p>
                </div>
                {isSelected && <CheckCircle className={`w-6 h-6 text-${category.color}-500`} />}
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500">示例：</p>
                <div className="flex flex-wrap gap-1">
                  {category.examples.map((example, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-gray-100 text-xs rounded">
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {selectedCategory && (
        <div className="flex justify-end">
          <button
            onClick={() => setCurrentStep('basic')}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg font-semibold flex items-center gap-2 hover:from-blue-600 hover:to-indigo-600 transition-all"
          >
            下一步
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );

  const renderBasicInfo = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">基础信息</h2>
          <p className="text-gray-600">上传产品资料包，AI自动提取信息</p>
        </div>
        <button
          onClick={handleAIAutoFill}
          disabled={uploadedPackages.length === 0 || isAIProcessing}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold flex items-center gap-2 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 transition-all"
        >
          <Sparkles className="w-5 h-5" />
          {isAIProcessing ? 'AI分析中...' : 'AI一键填充'}
        </button>
      </div>

      {/* 资料包上传区域 */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-dashed border-blue-300">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <FolderOpen className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-lg font-semibold mb-2">上传产品资料包</h3>
          <p className="text-sm text-gray-600 mb-4">
            支持文件夹、ZIP压缩包，AI自动识别图片、视频、文档等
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

      {/* 已上传的资料包 */}
      {uploadedPackages.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold">已上传资料包</h3>
          {uploadedPackages.map((pkg) => (
            <div key={pkg.id} className="bg-white border border-gray-200 rounded-xl p-4">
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
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>{pkg.files} 个文件</span>
                    <span>{pkg.size}</span>
                  </div>
                  {pkg.extractedData && (
                    <div className="mt-3 grid grid-cols-3 gap-3">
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
                  {pkg.extractedData?.productInfo?.detected && (
                    <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-800">
                          AI已识别产品信息
                        </span>
                      </div>
                      <div className="text-sm text-gray-700">
                        <p>产品名称: {pkg.extractedData.productInfo.name}</p>
                        <p>规格: {pkg.extractedData.productInfo.specs}</p>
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

      {/* AI填充的基础信息 */}
      {basicInfo && (
        <div className="bg-white border-2 border-green-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-semibold">AI自动填充信息</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">产品名称</label>
              <input
                type="text"
                value={basicInfo.name}
                onChange={(e) => setBasicInfo({ ...basicInfo, name: e.target.value })}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">品牌</label>
                <input
                  type="text"
                  value={basicInfo.brand}
                  onChange={(e) => setBasicInfo({ ...basicInfo, brand: e.target.value })}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">子分类</label>
                <input
                  type="text"
                  value={basicInfo.subCategory}
                  onChange={(e) => setBasicInfo({ ...basicInfo, subCategory: e.target.value })}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">规格</label>
              <input
                type="text"
                value={basicInfo.specifications}
                onChange={(e) =>
                  setBasicInfo({ ...basicInfo, specifications: e.target.value })
                }
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">产品描述</label>
              <textarea
                value={basicInfo.description}
                onChange={(e) => setBasicInfo({ ...basicInfo, description: e.target.value })}
                rows={4}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep('category')}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
        >
          上一步
        </button>
        <button
          onClick={() => setCurrentStep('materials')}
          disabled={!basicInfo}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg font-semibold flex items-center gap-2 hover:from-blue-600 hover:to-indigo-600 disabled:opacity-50 transition-all"
        >
          下一步
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentStep) {
      case 'category':
        return renderCategorySelection();
      case 'basic':
        return renderBasicInfo();
      case 'materials':
        return (
          <div className="text-center py-12">
            <p className="text-gray-500">素材上传页面开发中...</p>
          </div>
        );
      case 'pricing':
        return (
          <div className="text-center py-12">
            <p className="text-gray-500">定价策略页面开发中...</p>
          </div>
        );
      case 'review':
        return (
          <div className="text-center py-12">
            <p className="text-gray-500">审核预览页面开发中...</p>
          </div>
        );
      case 'complete':
        return (
          <div className="text-center py-12">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-2">上传成功！</h3>
            <p className="text-gray-600">产品已成功上传到供品中心</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      {/* 顶部标题 */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full mb-4">
          <Sparkles className="w-5 h-5" />
          <span className="font-medium">AI智能上货系统</span>
        </div>
        <h1 className="text-3xl font-semibold mb-2">智能化产品上传</h1>
        <p className="text-gray-600">AI自动识别、分类、填充，让上货更简单</p>
      </div>

      {/* 步骤指示器 */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {uploadSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted =
              uploadSteps.findIndex((s) => s.id === currentStep) >
              uploadSteps.findIndex((s) => s.id === step.id);

            return (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                      isActive
                        ? 'bg-blue-500 text-white'
                        : isCompleted
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span
                    className={`text-sm ${
                      isActive ? 'text-blue-600 font-semibold' : 'text-gray-600'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {index < uploadSteps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="bg-white rounded-xl shadow-lg p-8">{renderContent()}</div>

      {/* AI功能提示 */}
      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">AI智能助手功能</h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>自动识别产品类型和分类</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>智能提取资料包中的产品信息</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>自动处理图片（裁剪、优化、添加营销元素）</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>生成产品知识库和详情页素材</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>AI推荐定价策略和营销方案</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
