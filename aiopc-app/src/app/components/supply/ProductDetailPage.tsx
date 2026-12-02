import { useState } from 'react';
import {
  X,
  Edit,
  Package,
  Image as ImageIcon,
  FileText,
  MessageSquare,
  Users,
  DollarSign,
  Video,
  ShoppingCart,
  CheckCircle,
  AlertCircle,
  Eye,
  Download,
  Share2,
  Copy,
  Star,
  Calendar,
  User,
  MapPin,
  Phone,
  Mail,
  Tag,
  TrendingUp,
  Sparkles,
} from 'lucide-react';

interface ProductDetailPageProps {
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  productId: string;
}

interface SKUItem {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  weight: string;
  image: string;
}

export function ProductDetailPage({
  isOpen,
  onClose,
  onEdit,
  productId,
}: ProductDetailPageProps) {
  const [activeTab, setActiveTab] = useState<'basic' | 'images' | 'detail' | 'moments' | 'community' | 'pricing' | 'video' | 'sku'>('basic');

  if (!isOpen) return null;

  // 模拟产品数据
  const product = {
    id: productId,
    name: '海蓝之谜精华面霜',
    category: '美妆护肤',
    subCategory: '面部护理',
    brand: '海蓝之谜',
    status: 'pending',
    supplier: '美妆供应商A',
    createDate: '2024-01-15',
    
    // 基础信息
    basicInfo: {
      description: '蕴含深海精粹，为肌肤提供深层滋养，改善细纹、提升紧致度，适合各种肤质使用。采用专利技术，快速吸收不油腻。',
      specifications: '50ml / 瓶',
      usage: '洁面后，取适量均匀涂抹于面部，轻轻按摩至吸收。早晚使用效果更佳。',
      targetAudience: '25-45岁女性，适合干性、中性、混合性肌肤，关注抗衰老的人群',
      sellingPoints: ['深海精粹配方', '48小时长效保湿', '淡化细纹', '提升紧致', '温和不刺激', '快速吸收'],
      tags: ['抗衰老', '保湿', '补水', '提拉紧致', '深海精粹', '高端护肤'],
    },

    // 主图素材
    mainImages: [
      { type: '白底图', url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=800&fit=crop', desc: '标准产品白底图' },
      { type: '场景图', url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=800&fit=crop', desc: '使用场景展示' },
      { type: '细节图', url: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800&h=800&fit=crop', desc: '产品细节特写' },
      { type: '功能图', url: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&h=800&fit=crop', desc: '功能卖点展示' },
      { type: '对比图', url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&h=800&fit=crop', desc: '使用前后对比' },
      { type: '氛围图', url: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&h=800&fit=crop', desc: '品牌氛围营造' },
    ],

    // 详情页素材
    detailImages: [
      { title: '产品展示', url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=750&h=500&fit=crop' },
      { title: '功能说明', url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=750&h=500&fit=crop' },
      { title: '成分介绍', url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=750&h=500&fit=crop' },
      { title: '使用方法', url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=750&h=500&fit=crop' },
      { title: '用户评价', url: 'https://images.unsplash.com/photo-1522199710521-72d69614c702?w=750&h=400&fit=crop' },
      { title: '品牌故事', url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=750&h=600&fit=crop' },
    ],

    // 朋友圈素材
    momentsMaterial: {
      nineGrid: [
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop',
      ],
      copywriting: [
        {
          title: '种草文案1',
          content: '✨ 姐妹们！我发现了一个宝藏面霜！\n\n用了一周，皮肤明显变得水润有光泽💧\n细纹也淡化了不少，真的太惊喜了！\n\n🌊 深海精粹配方，温和不刺激\n💎 48小时长效保湿\n🎀 提拉紧致，抗衰必备\n\n#抗衰老面霜 #深海精粹 #护肤好物',
          emoji: '✨💧💎🎀',
          hashtags: ['抗衰老面霜', '深海精粹', '护肤好物'],
        },
        {
          title: '促销文案',
          content: '🔥 限时特惠！前100名下单立减200元！\n\n原价￥1280，现在只要￥1080！\n还送价值￥299的小样礼盒🎁\n\n机会难得，手慢无！\n私信我立即下单 👇',
          emoji: '🔥🎁👇',
          hashtags: ['限时特惠', '护肤特价', '美妆折扣'],
        },
        {
          title: '使用心得',
          content: '用了3个月的真实反馈来了📝\n\n✅ 皮肤变得水润饱满\n✅ 细纹明显减少\n✅ 肤色更均匀透亮\n✅ 不油腻，吸收快\n\n每天早晚坚持使用，真的看得到变化！\n投资自己的脸，永远不会错！💕',
          emoji: '📝✅💕',
          hashtags: ['护肤心得', '真实反馈', '变美日记'],
        },
      ],
    },

    // 社群种草话术
    communityCopy: {
      introduction: '【新品推荐】海蓝之谜精华面霜，采用深海精粹配方，能够深层滋养肌肤，改善细纹，提升紧致度。适合25-45岁女性使用，特别是干性和混合性肌肤。',
      painPoint: '你是否也有这些困扰：🤔\n- 皮肤干燥缺水\n- 细纹越来越明显\n- 肤色暗沉无光泽\n- 皮肤松弛不紧致\n- 用了很多产品都没效果',
      solution: '💡 解决方案：\n海蓝之谜精华面霜，蕴含珍贵深海精粹，能够：\n✅ 深层补水保湿48小时\n✅ 淡化细纹，改善肌肤纹理\n✅ 提升紧致度，对抗衰老\n✅ 温和配方，敏感肌也能用',
      tutorial: '📚 使用教程：\n1️⃣ 洁面后，取适量面霜（约黄豆大小）\n2️⃣ 点涂于面部5个部位（额头、两颊、鼻子、下巴）\n3️⃣ 由内向外，由下向上轻轻按摩至吸收\n4️⃣ 早晚使用，效果更佳\n\n💡 小贴士：配合按摩手法，吸收更好哦！',
      faq: '❓ 常见问题解答：\n\nQ: 适合什么肤质？\nA: 适合各种肤质，特别推荐干性、混合性肌肤\n\nQ: 多久能看到效果？\nA: 一般7-14天能感受到明显变化\n\nQ: 敏感肌能用吗？\nA: 可以的，温和配方，不含刺激成分\n\nQ: 孕妇能用吗？\nA: 建议咨询医生后使用',
      closing: '💰 现在下单立享优惠：\n原价：￥1280\n活动价：￥1080\n\n🎁 前100名还送价值￥299礼盒\n\n想要变美的姐妹们，不要错过啦！\n私信我了解详情 👇',
      testimonial: '⭐ 客户真实反馈：\n\n@用户A：用了一个月，皮肤真的变好了！细纹淡了，皮肤也更水润了！\n\n@用户B：朋友推荐的，效果超出预期！现在每天都期待护肤时间~\n\n@用户C：第三次回购了，用过就回不去了！',
    },

    // 定价策略
    pricing: {
      costPrice: 580,
      retailPrice: 1280,
      marketPrice: 1580,
      agentPrice: 880,
      activityPrice: 1080,
      profitMargin: '45%',
      tieredPricing: [
        { quantity: '1-9件', price: 880, discount: '无' },
        { quantity: '10-29件', price: 820, discount: '7%' },
        { quantity: '30-99件', price: 760, discount: '14%' },
        { quantity: '100件以上', price: 700, discount: '20%' },
      ],
      commission: {
        level1: '15%',
        level2: '10%',
        level3: '5%',
      },
      competitors: [
        { brand: '兰蔻', product: '小黑瓶精华', price: 1380, advantage: '价格更优' },
        { brand: '雅诗兰黛', product: '小棕瓶精华', price: 1520, advantage: '功效相近，性价比高' },
      ],
    },

    // 产品视频
    videos: [
      { 
        type: '产品展示视频', 
        duration: '00:30',
        thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=450&fit=crop',
        url: '#',
      },
      { 
        type: '使用教程视频', 
        duration: '02:15',
        thumbnail: 'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?w=800&h=450&fit=crop',
        url: '#',
      },
      { 
        type: '功能演示视频', 
        duration: '01:45',
        thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=450&fit=crop',
        url: '#',
      },
    ],
    videoScript: '📹 直播话术脚本：\n\n【开场】\n大家好！今天给大家带来一款超级好用的面霜...\n\n【产品介绍】\n这款面霜采用深海精粹配方，富含多种营养成分...\n\n【使用演示】\n现在我给大家演示一下正确的使用方法...\n\n【促单话术】\n今天直播间专属优惠，前50名下单立减300元！',

    // SKU信息
    skus: [
      { 
        id: '1', 
        name: '标准装', 
        sku: 'HLZM-50ML-001',
        price: 1280,
        stock: 500,
        weight: '150g',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop',
      },
      { 
        id: '2', 
        name: '体验装', 
        sku: 'HLZM-15ML-002',
        price: 380,
        stock: 1000,
        weight: '50g',
        image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200&h=200&fit=crop',
      },
      { 
        id: '3', 
        name: '豪华装', 
        sku: 'HLZM-100ML-003',
        price: 2180,
        stock: 200,
        weight: '280g',
        image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=200&h=200&fit=crop',
      },
    ],
  };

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

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-7xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <Package className="w-6 h-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{product.name}</h2>
              <p className="text-xs text-gray-500">产品ID: {product.id}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onEdit}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              编辑产品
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
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-500">产品名称</label>
                    <p className="mt-1 text-sm text-gray-900">{product.name}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">产品分类</label>
                    <p className="mt-1 text-sm text-gray-900">{product.category} / {product.subCategory}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">品牌</label>
                    <p className="mt-1 text-sm text-gray-900">{product.brand}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">规格参数</label>
                    <p className="mt-1 text-sm text-gray-900">{product.basicInfo.specifications}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-500">供应商</label>
                    <p className="mt-1 text-sm text-gray-900">{product.supplier}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">创建日期</label>
                    <p className="mt-1 text-sm text-gray-900">{product.createDate}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">适用人群</label>
                    <p className="mt-1 text-sm text-gray-900">{product.basicInfo.targetAudience}</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-500">产品描述</label>
                <p className="mt-2 text-sm text-gray-700 leading-relaxed">{product.basicInfo.description}</p>
              </div>

              <div>
                <label className="text-xs text-gray-500">使用说明</label>
                <p className="mt-2 text-sm text-gray-700 leading-relaxed">{product.basicInfo.usage}</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-2">产品卖点</label>
                <div className="flex flex-wrap gap-2">
                  {product.basicInfo.sellingPoints.map((point, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      <CheckCircle className="w-3 h-3 inline mr-1" />
                      {point}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-2">产品标签</label>
                <div className="flex flex-wrap gap-2">
                  {product.basicInfo.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      <Tag className="w-3 h-3 inline mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 主图素材 */}
          {activeTab === 'images' && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                {product.mainImages.map((img, idx) => (
                  <div key={idx} className="group relative">
                    <div className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200 bg-gray-50">
                      <img
                        src={img.url}
                        alt={img.type}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="mt-2">
                      <p className="text-sm font-medium text-gray-900">{img.type}</p>
                      <p className="text-xs text-gray-500">{img.desc}</p>
                    </div>
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                      <button className="p-2 bg-white/90 hover:bg-white rounded-lg shadow-lg">
                        <Eye className="w-4 h-4 text-gray-700" />
                      </button>
                      <button className="p-2 bg-white/90 hover:bg-white rounded-lg shadow-lg">
                        <Download className="w-4 h-4 text-gray-700" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 详情页 */}
          {activeTab === 'detail' && (
            <div className="space-y-4">
              {product.detailImages.map((img, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                    <p className="text-sm font-medium text-gray-900">{img.title}</p>
                  </div>
                  <div className="p-4">
                    <img
                      src={img.url}
                      alt={img.title}
                      className="w-full rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 朋友圈素材 */}
          {activeTab === 'moments' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">9宫格图片</h3>
                <div className="grid grid-cols-3 gap-2">
                  {product.momentsMaterial.nineGrid.map((img, idx) => (
                    <div key={idx} className="aspect-square rounded overflow-hidden border border-gray-200">
                      <img src={img} alt={`9宫格 ${idx + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">文案模板</h3>
                <div className="space-y-4">
                  {product.momentsMaterial.copywriting.map((copy, idx) => (
                    <div key={idx} className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-medium text-gray-900">{copy.title}</h4>
                        <button className="p-1.5 bg-white hover:bg-gray-50 rounded text-blue-600 transition-colors">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-700 whitespace-pre-line mb-3">{copy.content}</p>
                      <div className="flex flex-wrap gap-2">
                        {copy.hashtags.map((tag, tidx) => (
                          <span key={tidx} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 社群种草 */}
          {activeTab === 'community' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">产品介绍话术</h4>
                  <button className="p-1.5 bg-white hover:bg-gray-50 rounded text-blue-600">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-700">{product.communityCopy.introduction}</p>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">痛点分析话术</h4>
                  <button className="p-1.5 bg-white hover:bg-gray-50 rounded text-orange-600">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-line">{product.communityCopy.painPoint}</p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">解决方案话术</h4>
                  <button className="p-1.5 bg-white hover:bg-gray-50 rounded text-green-600">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-line">{product.communityCopy.solution}</p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">使用教程话术</h4>
                  <button className="p-1.5 bg-white hover:bg-gray-50 rounded text-purple-600">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-line">{product.communityCopy.tutorial}</p>
              </div>

              <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">常见问题话术</h4>
                  <button className="p-1.5 bg-white hover:bg-gray-50 rounded text-indigo-600">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-line">{product.communityCopy.faq}</p>
              </div>

              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">促单话术</h4>
                  <button className="p-1.5 bg-white hover:bg-gray-50 rounded text-red-600">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-line">{product.communityCopy.closing}</p>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">客户见证</h4>
                  <button className="p-1.5 bg-white hover:bg-gray-50 rounded text-yellow-600">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-line">{product.communityCopy.testimonial}</p>
              </div>
            </div>
          )}

          {/* 定价策略 */}
          {activeTab === 'pricing' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">成本价</p>
                  <p className="text-2xl font-bold text-gray-900">¥{product.pricing.costPrice}</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs text-blue-600 mb-1">建议零售价</p>
                  <p className="text-2xl font-bold text-blue-600">¥{product.pricing.retailPrice}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-xs text-green-600 mb-1">渠道价格</p>
                  <p className="text-2xl font-bold text-green-600">¥{product.pricing.agentPrice}</p>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <p className="text-xs text-orange-600 mb-1">活动价格</p>
                  <p className="text-2xl font-bold text-orange-600">¥{product.pricing.activityPrice}</p>
                </div>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <p className="text-sm font-medium text-gray-900 mb-1">利润率</p>
                <p className="text-3xl font-bold text-purple-600">{product.pricing.profitMargin}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">阶梯定价</h3>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">订购数量</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">单价</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">折扣</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {product.pricing.tieredPricing.map((tier, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-3 text-sm text-gray-900">{tier.quantity}</td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">¥{tier.price}</td>
                          <td className="px-4 py-3 text-sm text-green-600">{tier.discount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">分销佣金</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200 text-center">
                    <p className="text-xs text-gray-500 mb-1">一级渠道</p>
                    <p className="text-2xl font-bold text-yellow-600">{product.pricing.commission.level1}</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200 text-center">
                    <p className="text-xs text-gray-500 mb-1">二级渠道</p>
                    <p className="text-2xl font-bold text-yellow-600">{product.pricing.commission.level2}</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200 text-center">
                    <p className="text-xs text-gray-500 mb-1">三级渠道</p>
                    <p className="text-2xl font-bold text-yellow-600">{product.pricing.commission.level3}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">竞品对比</h3>
                <div className="space-y-3">
                  {product.pricing.competitors.map((comp, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{comp.brand} - {comp.product}</p>
                        <p className="text-xs text-gray-500 mt-1">{comp.advantage}</p>
                      </div>
                      <p className="text-lg font-bold text-gray-900">¥{comp.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 产品视频 */}
          {activeTab === 'video' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">产品视频</h3>
                <div className="grid grid-cols-2 gap-4">
                  {product.videos.map((video, idx) => (
                    <div key={idx} className="group relative">
                      <div className="aspect-video rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                        <img
                          src={video.thumbnail}
                          alt={video.type}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <button className="p-4 bg-white/90 hover:bg-white rounded-full transition-colors">
                            <Video className="w-8 h-8 text-gray-700" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm font-medium text-gray-900">{video.type}</p>
                        <p className="text-xs text-gray-500">时长: {video.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-gray-900">直播话术脚本</h4>
                  <button className="p-1.5 bg-white hover:bg-gray-50 rounded text-blue-600">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-line">{product.videoScript}</p>
              </div>
            </div>
          )}

          {/* SKU信息 */}
          {activeTab === 'sku' && (
            <div className="space-y-4">
              {product.skus.map((sku) => (
                <div key={sku.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 flex-shrink-0">
                      <img src={sku.image} alt={sku.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 grid grid-cols-5 gap-4">
                      <div>
                        <p className="text-xs text-gray-500">规格名称</p>
                        <p className="mt-1 text-sm font-medium text-gray-900">{sku.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">SKU编码</p>
                        <p className="mt-1 text-sm text-gray-900 font-mono">{sku.sku}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">价格</p>
                        <p className="mt-1 text-sm font-medium text-blue-600">¥{sku.price}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">库存</p>
                        <p className="mt-1 text-sm font-medium text-green-600">{sku.stock}件</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">重量</p>
                        <p className="mt-1 text-sm text-gray-900">{sku.weight}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
