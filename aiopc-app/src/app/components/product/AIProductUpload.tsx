import { useState } from 'react';
import {
  Sparkles,
  Upload,
  Link as LinkIcon,
  FileText,
  Image,
  Wand2,
  CheckCircle,
  AlertCircle,
  Loader,
  ArrowRight,
  Package,
  Globe,
  Pill,
  BookOpen,
  ShoppingCart,
  Zap,
  Download,
  Copy,
} from 'lucide-react';

type UploadMethod = 'url' | 'image' | 'description' | 'file';
type ProductType = 'physical' | 'knowledge' | 'cross-border' | 'medicine' | 'cps';

interface AIAnalysisResult {
  productName: string;
  category: string;
  type: ProductType;
  price: number;
  description: string;
  tags: string[];
  specifications: Record<string, string>;
  images: string[];
  supplier?: string;
  confidence: number;
}

export function AIProductUpload() {
  const [selectedMethod, setSelectedMethod] = useState<UploadMethod>('url');
  const [inputValue, setInputValue] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const [selectedType, setSelectedType] = useState<ProductType>('physical');

  const uploadMethods = [
    {
      value: 'url' as UploadMethod,
      label: '链接导入',
      icon: LinkIcon,
      description: '粘贴淘宝、京东、1688等商品链接',
      color: 'blue',
    },
    {
      value: 'image' as UploadMethod,
      label: '图片识别',
      icon: Image,
      description: '上传商品图片自动识别',
      color: 'purple',
    },
    {
      value: 'description' as UploadMethod,
      label: '描述生成',
      icon: FileText,
      description: '输入简单描述AI自动生成',
      color: 'green',
    },
    {
      value: 'file' as UploadMethod,
      label: '批量导入',
      icon: Upload,
      description: '上传Excel批量导入',
      color: 'orange',
    },
  ];

  const productTypes = [
    { value: 'physical' as ProductType, label: '商品类', icon: ShoppingCart },
    { value: 'knowledge' as ProductType, label: '知识付费', icon: BookOpen },
    { value: 'cross-border' as ProductType, label: '跨境产品', icon: Globe },
    { value: 'medicine' as ProductType, label: '药品类', icon: Pill },
    { value: 'cps' as ProductType, label: 'CPS产品', icon: LinkIcon },
  ];

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    
    // 模拟AI分析
    setTimeout(() => {
      setAnalysisResult({
        productName: 'NMN抗衰老胶囊 9000mg高纯度 60粒装',
        category: '营养补充剂',
        type: selectedType,
        price: 299,
        description: `
高纯度NMN（烟酰胺单核苷酸）抗衰老胶囊，每粒含量9000mg，采用先进的生物酶法制备，纯度高达99%以上。

【产品特点】
• 高纯度配方，快速吸收
• 科学配比，安全有效
• GMP认证生产，品质保证
• 独立铝箔包装，方便携带

【适用人群】
• 注重抗衰老的成年人
• 需要提升精力的职场人士
• 关注健康管理的中老年人

【服用方法】
每日1-2粒，餐后服用，温水送服
        `.trim(),
        tags: ['NMN', '抗衰老', '营养补充剂', '高纯度', '美国进口'],
        specifications: {
          '规格': '60粒/瓶',
          '含量': '9000mg/粒',
          '保质期': '24个月',
          '产地': '美国',
          '储存方式': '密封，置阴凉干燥处',
        },
        images: ['from-blue-500 to-indigo-500', 'from-purple-500 to-pink-500'],
        supplier: '优品国际贸易有限公司',
        confidence: 0.95,
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleCopyDescription = () => {
    if (analysisResult) {
      navigator.clipboard.writeText(analysisResult.description);
      alert('描述已复制到剪贴板');
    }
  };

  const handleSaveProduct = () => {
    alert('产品已保存！');
    setAnalysisResult(null);
    setInputValue('');
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* 标题 */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full mb-4">
          <Sparkles className="w-5 h-5" />
          <span className="font-medium">AI智能上货</span>
        </div>
        <h2 className="text-2xl font-semibold mb-2">让AI帮你快速创建产品</h2>
        <p className="text-gray-600">支持多种方式导入，AI自动生成完整的产品信息</p>
      </div>

      {!analysisResult ? (
        <>
          {/* 上货方式选择 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {uploadMethods.map((method) => {
              const Icon = method.icon;
              const isActive = selectedMethod === method.value;

              return (
                <button
                  key={method.value}
                  onClick={() => setSelectedMethod(method.value)}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    isActive
                      ? `border-${method.color}-500 bg-${method.color}-50`
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${
                    isActive
                      ? `bg-${method.color}-500 text-white`
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-1">{method.label}</h3>
                  <p className="text-sm text-gray-600">{method.description}</p>
                </button>
              );
            })}
          </div>

          {/* 产品类型选择 */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h3 className="font-semibold mb-4">选择产品类型</h3>
            <div className="flex flex-wrap gap-3">
              {productTypes.map((type) => {
                const Icon = type.icon;
                const isActive = selectedType === type.value;

                return (
                  <button
                    key={type.value}
                    onClick={() => setSelectedType(type.value)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                      isActive
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 输入区域 */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            {selectedMethod === 'url' && (
              <div>
                <label className="block font-semibold mb-3">
                  粘贴商品链接
                </label>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="https://item.taobao.com/... 或 https://item.jd.com/..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-2">
                  支持淘宝、天猫、京东、拼多多、1688等平台链接
                </p>
              </div>
            )}

            {selectedMethod === 'image' && (
              <div>
                <label className="block font-semibold mb-3">
                  上传商品图片
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-purple-500 transition-colors cursor-pointer">
                  <Image className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-1">点击或拖拽上传图片</p>
                  <p className="text-sm text-gray-500">支持 JPG、PNG 格式，最大 10MB</p>
                </div>
              </div>
            )}

            {selectedMethod === 'description' && (
              <div>
                <label className="block font-semibold mb-3">
                  描述产品信息
                </label>
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="例如：美国进口NMN胶囊，9000mg高纯度，60粒装，抗衰老营养补充剂..."
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                />
                <p className="text-sm text-gray-500 mt-2">
                  简单描述产品核心信息，AI会自动生成完整的产品详情
                </p>
              </div>
            )}

            {selectedMethod === 'file' && (
              <div>
                <label className="block font-semibold mb-3">
                  上传Excel文件
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-purple-500 transition-colors cursor-pointer">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-1">点击或拖拽上传Excel文件</p>
                  <p className="text-sm text-gray-500 mb-3">支持 .xlsx、.xls 格式</p>
                  <button className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-1 mx-auto">
                    <Download className="w-4 h-4" />
                    下载导入模板
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* AI功能说明 */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">AI智能分析功能</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>自动识别产品类型和分类</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>智能生成吸引人的产品标题和描述</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>自动提取规格参数和产品标签</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>智能推荐价格区间和供应商</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>SEO优化，提升搜索排名</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 分析按钮 */}
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !inputValue}
            className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-2 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
          >
            {isAnalyzing ? (
              <>
                <Loader className="w-6 h-6 animate-spin" />
                <span>AI正在分析中...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-6 h-6" />
                <span>开始AI智能分析</span>
              </>
            )}
          </button>
        </>
      ) : (
        /* AI分析结果 */
        <div className="space-y-6">
          {/* 置信度 */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1">AI分析置信度</p>
                <p className="text-3xl font-semibold">{(analysisResult.confidence * 100).toFixed(0)}%</p>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-8 h-8" />
                <span className="text-lg font-medium">高质量</span>
              </div>
            </div>
          </div>

          {/* 产品信息 */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-semibold text-lg mb-4">产品信息</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">产品名称</label>
                <input
                  type="text"
                  value={analysisResult.productName}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  readOnly
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">分类</label>
                  <input
                    type="text"
                    value={analysisResult.category}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    readOnly
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">建议价格</label>
                  <input
                    type="text"
                    value={`¥${analysisResult.price}`}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    readOnly
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">供应商</label>
                <input
                  type="text"
                  value={analysisResult.supplier}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  readOnly
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-gray-600">产品描述</label>
                  <button
                    onClick={handleCopyDescription}
                    className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-1"
                  >
                    <Copy className="w-4 h-4" />
                    复制
                  </button>
                </div>
                <textarea
                  value={analysisResult.description}
                  rows={8}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                  readOnly
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">产品标签</label>
                <div className="flex flex-wrap gap-2">
                  {analysisResult.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">规格参数</label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(analysisResult.specifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">{key}</span>
                      <span className="text-sm font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-4">
            <button
              onClick={() => setAnalysisResult(null)}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              重新分析
            </button>
            <button
              onClick={handleSaveProduct}
              className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              保存产品
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
