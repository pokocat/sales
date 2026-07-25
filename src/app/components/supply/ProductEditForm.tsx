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
  Copy,
  Eye,
  AlertCircle,
} from 'lucide-react';

interface ProductEditFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  productId?: string;
  initialData?: any;
}

export function ProductEditForm({
  isOpen,
  onClose,
  onSave,
  productId,
  initialData,
}: ProductEditFormProps) {
  const [activeTab, setActiveTab] = useState<'basic' | 'images' | 'detail' | 'moments' | 'community' | 'pricing' | 'video' | 'sku'>('basic');
  const [formData, setFormData] = useState(initialData || {
    name: '',
    category: '',
    subCategory: '',
    brand: '',
    description: '',
    specifications: '',
    usage: '',
    targetAudience: '',
    sellingPoints: [''],
    tags: [''],
    mainImages: [],
    detailImages: [],
    momentsCopywriting: [],
    communityCopy: {},
    pricing: {
      costPrice: 0,
      retailPrice: 0,
      agentPrice: 0,
      activityPrice: 0,
      tieredPricing: [],
      commission: { level1: '', level2: '', level3: '' },
    },
    videos: [],
    skus: [],
  });

  if (!isOpen) return null;

  const tabs = [
    { id: 'basic', name: '基础信息', icon: Package },
    { id: 'images', name: '主图素材', icon: ImageIcon },
    { id: 'detail', name: '详情页', icon: FileText },
    { id: 'moments', name: '朋友圈素材', icon: MessageSquare },
    { id: 'community', name: '社群种草', icon: Users },
    { id: 'pricing', name: '定价策略', icon: DollarSign },
    { id: 'video', name: '产品视频', icon: Video },
    { id: 'sku', name: 'SKU信息', icon: ShoppingCart },
  ];

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const addSellingPoint = () => {
    setFormData({
      ...formData,
      sellingPoints: [...formData.sellingPoints, ''],
    });
  };

  const removeSellingPoint = (index: number) => {
    setFormData({
      ...formData,
      sellingPoints: formData.sellingPoints.filter((_: any, i: number) => i !== index),
    });
  };

  const updateSellingPoint = (index: number, value: string) => {
    const newPoints = [...formData.sellingPoints];
    newPoints[index] = value;
    setFormData({ ...formData, sellingPoints: newPoints });
  };

  const addTag = () => {
    setFormData({
      ...formData,
      tags: [...formData.tags, ''],
    });
  };

  const removeTag = (index: number) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((_: any, i: number) => i !== index),
    });
  };

  const updateTag = (index: number, value: string) => {
    const newTags = [...formData.tags];
    newTags[index] = value;
    setFormData({ ...formData, tags: newTags });
  };

  const addSKU = () => {
    setFormData({
      ...formData,
      skus: [
        ...formData.skus,
        {
          id: Date.now().toString(),
          name: '',
          sku: '',
          price: 0,
          stock: 0,
          weight: '',
          image: '',
        },
      ],
    });
  };

  const removeSKU = (index: number) => {
    setFormData({
      ...formData,
      skus: formData.skus.filter((_: any, i: number) => i !== index),
    });
  };

  const updateSKU = (index: number, field: string, value: any) => {
    const newSKUs = [...formData.skus];
    newSKUs[index] = { ...newSKUs[index], [field]: value };
    setFormData({ ...formData, skus: newSKUs });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-7xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <Package className="w-6 h-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {productId ? '编辑产品' : '新增产品'}
              </h2>
              <p className="text-xs text-gray-500">
                {productId ? `产品ID: ${productId}` : '填写完整产品信息'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              保存
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 px-6 overflow-x-auto">
          <div className="flex gap-1 min-w-max">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-3 text-sm font-medium transition-colors flex items-center gap-2 border-b-2 ${
                    activeTab === tab.id
                      ? 'text-blue-600 border-blue-600'
                      : 'text-gray-600 border-transparent hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* 基础信息 */}
          {activeTab === 'basic' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    产品名称 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入产品名称"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    品牌 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入品牌名称"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    产品分类 <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">请选择分类</option>
                    <option value="美妆护肤">美妆护肤</option>
                    <option value="服饰鞋包">服饰鞋包</option>
                    <option value="食品保健">食品保健</option>
                    <option value="家居日用">家居日用</option>
                    <option value="数码电器">数码电器</option>
                    <option value="母婴用品">母婴用品</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    二级分类
                  </label>
                  <input
                    type="text"
                    value={formData.subCategory}
                    onChange={(e) => setFormData({ ...formData, subCategory: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入二级分类"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    规格参数 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.specifications}
                    onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="例如：50ml / 瓶"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    适用人群
                  </label>
                  <input
                    type="text"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="例如：25-45岁女性"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  产品描述 <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="详细描述产品特点、功效、成分等信息（建议200字以上）"
                />
                <p className="mt-1 text-xs text-gray-500">
                  已输入 {formData.description?.length || 0} 字
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  使用说明
                </label>
                <textarea
                  value={formData.usage}
                  onChange={(e) => setFormData({ ...formData, usage: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="详细说明产品的使用方法和注意事项"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    产品卖点
                  </label>
                  <button
                    onClick={addSellingPoint}
                    className="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded text-xs font-medium transition-colors flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    添加卖点
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.sellingPoints.map((point: string, index: number) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={point}
                        onChange={(e) => updateSellingPoint(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder={`卖点 ${index + 1}`}
                      />
                      {formData.sellingPoints.length > 1 && (
                        <button
                          onClick={() => removeSellingPoint(index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    产品标签
                  </label>
                  <button
                    onClick={addTag}
                    className="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded text-xs font-medium transition-colors flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    添加标签
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.tags.map((tag: string, index: number) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={tag}
                        onChange={(e) => updateTag(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder={`标签 ${index + 1}`}
                      />
                      {formData.tags.length > 1 && (
                        <button
                          onClick={() => removeTag(index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-purple-900">AI智能优化</p>
                  <p className="text-xs text-purple-600">使用AI帮助完善产品信息，提升内容质量</p>
                </div>
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
                  AI优化
                </button>
              </div>
            </div>
          )}

          {/* 主图素材 */}
          {activeTab === 'images' && (
            <div className="space-y-6">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900 mb-1">主图要求</p>
                    <ul className="text-xs text-blue-700 space-y-1">
                      <li>• 主图1：白底图，尺寸1200x1200px</li>
                      <li>• 主图2：场景图，展示使用场景</li>
                      <li>• 主图3：细节图，突出产品细节</li>
                      <li>• 主图4：功能图，展示核心功能</li>
                      <li>• 主图5：对比图，使用前后对比</li>
                      <li>• 主图6：氛围图，营造品牌氛围</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {['白底图', '场景图', '细节图', '功能图', '对比图', '氛围图'].map((type, idx) => (
                  <div key={idx}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      主图{idx + 1} - {type}
                    </label>
                    <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors flex flex-col items-center justify-center cursor-pointer group">
                      <Upload className="w-8 h-8 text-gray-400 group-hover:text-gray-600 mb-2" />
                      <p className="text-xs text-gray-500 text-center px-2">
                        点击上传<br />{type}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-purple-900">AI图片优化</p>
                  <p className="text-xs text-purple-600">智能去背景、尺寸调整、清晰度增强</p>
                </div>
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
                  AI处理
                </button>
              </div>
            </div>
          )}

          {/* 详情页 */}
          {activeTab === 'detail' && (
            <div className="space-y-6">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900 mb-1">详情页要求</p>
                    <ul className="text-xs text-blue-700 space-y-1">
                      <li>• 宽度750px，高度不限</li>
                      <li>• 依次包含：产品展示、功能说明、使用场景、成分介绍、使用方法、品牌故事、用户评价、售后保障</li>
                      <li>• 图片清晰，文字易读</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  '产品展示图',
                  '功能说明图',
                  '使用场景图',
                  '成分介绍图',
                  '使用方法图',
                  '品牌故事图',
                  '用户评价图',
                  '售后保障图',
                ].map((title, idx) => (
                  <div key={idx}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {title}
                    </label>
                    <div className="aspect-[3/2] border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors flex flex-col items-center justify-center cursor-pointer group">
                      <Upload className="w-8 h-8 text-gray-400 group-hover:text-gray-600 mb-2" />
                      <p className="text-xs text-gray-500">点击上传 {title}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-purple-900">AI详情页生成</p>
                  <p className="text-xs text-purple-600">根据产品信息自动生成专业详情页</p>
                </div>
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
                  AI生成
                </button>
              </div>
            </div>
          )}

          {/* 朋友圈素材 */}
          {activeTab === 'moments' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  9宫格图片
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {Array.from({ length: 9 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="aspect-square border-2 border-dashed border-gray-300 rounded bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-center cursor-pointer group"
                    >
                      <Upload className="w-6 h-6 text-gray-400 group-hover:text-gray-600" />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-gray-700">
                    文案模板
                  </label>
                  <button className="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded text-xs font-medium transition-colors flex items-center gap-1">
                    <Plus className="w-3 h-3" />
                    添加文案
                  </button>
                </div>

                <div className="space-y-4">
                  {['种草文案', '促销文案', '使用心得'].map((type, idx) => (
                    <div key={idx} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <input
                          type="text"
                          defaultValue={type}
                          className="text-sm font-medium text-gray-900 bg-transparent border-none focus:outline-none"
                        />
                        <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <textarea
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="输入文案内容..."
                      />
                      <div className="mt-2">
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                          placeholder="输入话题标签，用空格分隔，如：#抗衰老 #护肤好物"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-purple-900">AI文案生成</p>
                  <p className="text-xs text-purple-600">智能生成吸引人的朋友圈文案</p>
                </div>
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
                  AI生成
                </button>
              </div>
            </div>
          )}

          {/* 社群种草 */}
          {activeTab === 'community' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  产品介绍话术
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="简洁明了地介绍产品核心信息..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  痛点分析话术
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="描述目标客户的痛点和困扰..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  解决方案话术
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="说明产品如何解决这些问题..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  使用教程话术
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="详细的使用方法和步骤..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  常见问题话术 (FAQ)
                </label>
                <textarea
                  rows={5}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="整理客户常见问题和解答..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  促单话术
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="引导客户下单的话术..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  客户见证
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="真实的客户反馈和案例..."
                />
              </div>

              <div className="flex items-center gap-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-purple-900">AI话术生成</p>
                  <p className="text-xs text-purple-600">智能生成专业的社群营销话术</p>
                </div>
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
                  AI生成
                </button>
              </div>
            </div>
          )}

          {/* 定价策略 */}
          {activeTab === 'pricing' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    成本价 <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">¥</span>
                    <input
                      type="number"
                      value={formData.pricing.costPrice}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          pricing: { ...formData.pricing, costPrice: Number(e.target.value) },
                        })
                      }
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    建议零售价 <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">¥</span>
                    <input
                      type="number"
                      value={formData.pricing.retailPrice}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          pricing: { ...formData.pricing, retailPrice: Number(e.target.value) },
                        })
                      }
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    代理价格
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">¥</span>
                    <input
                      type="number"
                      value={formData.pricing.agentPrice}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          pricing: { ...formData.pricing, agentPrice: Number(e.target.value) },
                        })
                      }
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    活动价格
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">¥</span>
                    <input
                      type="number"
                      value={formData.pricing.activityPrice}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          pricing: { ...formData.pricing, activityPrice: Number(e.target.value) },
                        })
                      }
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-medium text-green-900 mb-1">预计利润率</p>
                <p className="text-3xl font-bold text-green-600">
                  {formData.pricing.costPrice && formData.pricing.retailPrice
                    ? (
                        ((formData.pricing.retailPrice - formData.pricing.costPrice) /
                          formData.pricing.retailPrice) *
                        100
                      ).toFixed(1)
                    : '0'}
                  %
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">分销佣金比例</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">一级代理</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={formData.pricing.commission.level1}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            pricing: {
                              ...formData.pricing,
                              commission: { ...formData.pricing.commission, level1: e.target.value },
                            },
                          })
                        }
                        className="w-full pr-8 pl-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="15"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">二级代理</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={formData.pricing.commission.level2}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            pricing: {
                              ...formData.pricing,
                              commission: { ...formData.pricing.commission, level2: e.target.value },
                            },
                          })
                        }
                        className="w-full pr-8 pl-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="10"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">三级代理</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={formData.pricing.commission.level3}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            pricing: {
                              ...formData.pricing,
                              commission: { ...formData.pricing.commission, level3: e.target.value },
                            },
                          })
                        }
                        className="w-full pr-8 pl-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="5"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-purple-900">AI定价建议</p>
                  <p className="text-xs text-purple-600">基于市场数据和竞品分析给出定价建议</p>
                </div>
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
                  AI分析
                </button>
              </div>
            </div>
          )}

          {/* 产品视频 */}
          {activeTab === 'video' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {['产品展示视频', '使用教程视频', '功能演示视频', '场景应用视频'].map((type, idx) => (
                  <div key={idx}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {type}
                    </label>
                    <div className="aspect-video border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors flex flex-col items-center justify-center cursor-pointer group">
                      <Video className="w-8 h-8 text-gray-400 group-hover:text-gray-600 mb-2" />
                      <p className="text-xs text-gray-500">点击上传视频</p>
                      <p className="text-[10px] text-gray-400 mt-1">支持MP4、MOV格式，最大100MB</p>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  直播话术脚本
                </label>
                <textarea
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="编写完整的直播话术脚本，包括：开场白、产品介绍、功能演示、促单话术等..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  视频字幕文案
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="输入视频字幕和关键文案..."
                />
              </div>

              <div className="flex items-center gap-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-purple-900">AI视频脚本生成</p>
                  <p className="text-xs text-purple-600">智能生成专业的视频脚本和字幕</p>
                </div>
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
                  AI生成
                </button>
              </div>
            </div>
          )}

          {/* SKU信息 */}
          {activeTab === 'sku' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900">SKU列表</h3>
                <button
                  onClick={addSKU}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  添加SKU
                </button>
              </div>

              {formData.skus.length === 0 ? (
                <div className="p-8 text-center border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                  <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600 mb-2">暂无SKU信息</p>
                  <button
                    onClick={addSKU}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    添加第一个SKU
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {formData.skus.map((sku: any, index: number) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-sm font-medium text-gray-900">SKU #{index + 1}</h4>
                        <button
                          onClick={() => removeSKU(index)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">规格名称</label>
                          <input
                            type="text"
                            value={sku.name}
                            onChange={(e) => updateSKU(index, 'name', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="例如：标准装"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">SKU编码</label>
                          <input
                            type="text"
                            value={sku.sku}
                            onChange={(e) => updateSKU(index, 'sku', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono"
                            placeholder="例如：HLZM-50ML-001"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">价格（元）</label>
                          <input
                            type="number"
                            value={sku.price}
                            onChange={(e) => updateSKU(index, 'price', Number(e.target.value))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="0.00"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">库存数量</label>
                          <input
                            type="number"
                            value={sku.stock}
                            onChange={(e) => updateSKU(index, 'stock', Number(e.target.value))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">重量</label>
                          <input
                            type="text"
                            value={sku.weight}
                            onChange={(e) => updateSKU(index, 'weight', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="例如：150g"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">规格图片</label>
                          <div className="h-[40px] border-2 border-dashed border-gray-300 rounded bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-center cursor-pointer text-[10px] text-gray-500">
                            上传图片
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
