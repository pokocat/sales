import { useState } from 'react';
import {
  X,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  FileText,
  Video,
  DollarSign,
  Package,
  Sparkles,
  Upload,
  Wand2,
  Save,
  MessageSquare,
  Users,
  ShoppingCart,
  Edit,
  Plus,
  Trash2,
  Eye,
} from 'lucide-react';

interface ProductScoreDetailPageProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  productId: string;
  scoreDetails: {
    basicInfo: number;
    mainImages: number;
    detailImages: number;
    momentsMaterial: number;
    communityMaterial: number;
    pricingStrategy: number;
    productVideo: number;
    skuInfo: number;
  };
}

interface DimensionItem {
  id: string;
  name: string;
  status: 'completed' | 'missing' | 'warning';
  description?: string;
  aiSuggestion?: string;
  images?: string[];
  videoUrl?: string;
  content?: any;
}

export function ProductScoreDetailPage({
  isOpen,
  onClose,
  productName,
  productId,
  scoreDetails,
}: ProductScoreDetailPageProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'basicInfo',
    'mainImages',
  ]);
  const [activeTab, setActiveTab] = useState<'all' | 'completed' | 'missing'>('all');

  if (!isOpen) return null;

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 75) return 'bg-blue-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // 模拟图片URL
  const generateMockImages = (count: number, type: string) => {
    return Array.from({ length: count }, (_, i) => 
      `https://images.unsplash.com/photo-${1500000000000 + i}?w=400&h=400&fit=crop&auto=format`
    );
  };

  // 基础信息数据
  const basicInfoItems: DimensionItem[] = [
    { id: '1', name: '产品名称', status: 'completed', description: '已填写完整的产品名称' },
    { id: '2', name: '产品分类', status: 'completed', description: '已选择一级和二级分类' },
    { id: '3', name: '品牌信息', status: 'completed', description: '已填写品牌名称和授权' },
    { id: '4', name: '产品描述', status: 'warning', description: '描述字数较少，建议补充到200字以上', aiSuggestion: '根据产品特点，AI建议增加功效说明、使用场景、适用人群等内容' },
    { id: '5', name: '产品规格', status: 'completed', description: '已填写尺寸、重量等规格' },
    { id: '6', name: '生产信息', status: 'missing', description: '缺少生产厂家和生产日期', aiSuggestion: 'AI建议补充：生产厂家、生产地址、生产许可证号' },
    { id: '7', name: '保质期/有效期', status: 'missing', description: '未填写保质期信息' },
    { id: '8', name: '关键词标签', status: 'warning', description: '已有3个标签，建议增加到8-10个', aiSuggestion: 'AI推荐标签：补水、保湿、美白、抗衰老、敏感肌适用' },
  ];

  // 主图素材数据
  const mainImagesItems: DimensionItem[] = [
    { 
      id: '1', 
      name: '主图1 (白底图)', 
      status: 'completed', 
      description: '1200x1200px 白底产品图',
      images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop']
    },
    { 
      id: '2', 
      name: '主图2 (场景图)', 
      status: 'completed', 
      description: '使用场景展示图',
      images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop']
    },
    { 
      id: '3', 
      name: '主图3 (细节图)', 
      status: 'completed', 
      description: '产品细节特写图',
      images: ['https://images.unsplash.com/photo-1571875257727-256c39da42af?w=600&h=600&fit=crop']
    },
    { 
      id: '4', 
      name: '主图4 (效果对比)', 
      status: 'missing', 
      description: '缺少使用前后对比图', 
      aiSuggestion: 'AI建议添加使用效果对比图，提升转化率' 
    },
    { 
      id: '5', 
      name: '主图5 (卖点图)', 
      status: 'warning', 
      description: '已有图片但文案不够突出', 
      aiSuggestion: 'AI建议优化文案：突出"7天见效"、"0添加"等核心卖点',
      images: ['https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&h=600&fit=crop']
    },
    { id: '6', name: '主图尺寸规范', status: 'completed', description: '所有主图符合平台规范' },
    { id: '7', name: '主图清晰度', status: 'warning', description: '部分图片清晰度不足', aiSuggestion: 'AI建议重新拍摄或使用AI图片增强功能' },
    { id: '8', name: '主图水印处理', status: 'completed', description: '已去除水印' },
  ];

  // 详情页数据
  const detailImagesItems: DimensionItem[] = [
    { 
      id: '1', 
      name: '产品介绍区', 
      status: 'completed', 
      description: '已包含产品核心信息',
      images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?w=750&h=500&fit=crop']
    },
    { 
      id: '2', 
      name: '功效说明区', 
      status: 'completed', 
      description: '已详细说明产品功效',
      images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=750&h=500&fit=crop']
    },
    { 
      id: '3', 
      name: '成分说明区', 
      status: 'warning', 
      description: '成分列表不够详细', 
      aiSuggestion: 'AI建议补充：主要成分功效、无添加承诺、安全认证',
      images: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=750&h=500&fit=crop']
    },
    { 
      id: '4', 
      name: '使用方法区', 
      status: 'completed', 
      description: '已说明使用步骤',
      images: ['https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=750&h=500&fit=crop']
    },
    { id: '5', name: '适用人群区', status: 'missing', description: '未说明适用人群和禁忌', aiSuggestion: 'AI建议补充：适合肤质、不适用人群、注意事项' },
    { id: '6', name: '品牌故事区', status: 'missing', description: '缺少品牌背景介绍' },
    { 
      id: '7', 
      name: '用户评价区', 
      status: 'warning', 
      description: '评价截图较少', 
      aiSuggestion: 'AI建议补充5-10张真实用户好评截图',
      images: [
        'https://images.unsplash.com/photo-1522199710521-72d69614c702?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop'
      ]
    },
    { 
      id: '8', 
      name: '资质证书区', 
      status: 'completed', 
      description: '已上传相关证书',
      images: ['https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=800&fit=crop']
    },
    { id: '9', name: '售后保障区', status: 'completed', description: '已说明退换货政策' },
    { id: '10', name: '详情页尺寸', status: 'completed', description: '符合750px宽度标准' },
  ];

  // 朋友圈素材数据
  const momentsMaterialItems: DimensionItem[] = [
    { 
      id: '1', 
      name: '9宫格图片套图', 
      status: 'completed', 
      description: '已准备3套9宫格素材',
      images: [
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop'
      ]
    },
    { 
      id: '2', 
      name: '单图海报', 
      status: 'completed', 
      description: '已准备5张单图海报',
      images: [
        'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500&h=700&fit=crop',
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&h=700&fit=crop',
        'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=500&h=700&fit=crop',
        'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500&h=700&fit=crop',
        'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500&h=700&fit=crop'
      ]
    },
    { id: '3', name: '产品种草文案', status: 'completed', description: '已准备10条种草文案' },
    { id: '4', name: '促销活动文案', status: 'warning', description: '活动文案较少', aiSuggestion: 'AI建议补充：限时特价、满减优惠、赠品活动等文案' },
    { id: '5', name: '使用教程图文', status: 'missing', description: '缺少使用教程类内容', aiSuggestion: 'AI建议制作：3-5张图文教程，提升专业度' },
    { 
      id: '6', 
      name: '用户晒单素材', 
      status: 'warning', 
      description: '晒单图片较少', 
      aiSuggestion: 'AI建议收集10-20张真实用户晒单图',
      images: [
        'https://images.unsplash.com/photo-1522199710521-72d69614c702?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=400&fit=crop'
      ]
    },
    { id: '7', name: '节日营销素材', status: 'missing', description: '缺少节日主题素材' },
    { id: '8', name: '朋友圈话术库', status: 'completed', description: '已准备多场景话术' },
  ];

  // 社群种草数据
  const communityMaterialItems: DimensionItem[] = [
    { 
      id: '1', 
      name: '社群推广长图', 
      status: 'completed', 
      description: '已准备5张长图海报',
      images: [
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=1200&fit=crop'
      ]
    },
    { 
      id: '2', 
      name: '产品知识科普', 
      status: 'completed', 
      description: '已准备科普图文',
      images: [
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&h=500&fit=crop',
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&h=500&fit=crop'
      ]
    },
    { 
      id: '3', 
      name: '对比测评内容', 
      status: 'warning', 
      description: '对比内容不够详细', 
      aiSuggestion: 'AI建议制作：与同类产品的详细对比表',
      images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop']
    },
    { id: '4', name: '使用心得模板', status: 'completed', description: '已准备心得分享模板' },
    { id: '5', name: 'FAQ常见问答', status: 'completed', description: '已整理20条常见问题' },
    { id: '6', name: '社群活动方案', status: 'missing', description: '缺少社群活动策划', aiSuggestion: 'AI建议策划：拼团、砍价、分销返佣等活动' },
    { id: '7', name: '用户案例故事', status: 'warning', description: '案例故事较少', aiSuggestion: 'AI建议收集3-5个典型用户故事' },
    { id: '8', name: '直播话术脚本', status: 'missing', description: '未准备直播相关内容' },
  ];

  // 定价策略数据
  const pricingStrategyItems: DimensionItem[] = [
    { id: '1', name: '成本价设置', status: 'completed', description: '已设置准确的成本价' },
    { id: '2', name: '零售价设置', status: 'completed', description: '已设置合理的零售价' },
    { id: '3', name: '市场价设置', status: 'completed', description: '已设置市场对比价' },
    { id: '4', name: '利润率分析', status: 'completed', description: '利润率40%，符合行业标准' },
    { id: '5', name: '阶梯价格方案', status: 'completed', description: '已设置4档阶梯价格' },
    { id: '6', name: '分销佣金方案', status: 'completed', description: '已设置三级分销比例' },
    { id: '7', name: '促销价格方案', status: 'warning', description: '促销价格设置较少', aiSuggestion: 'AI建议增加：限时特价、满减、优惠券等方案' },
    { id: '8', name: '竞品价格对比', status: 'missing', description: '未进行竞品价格分析', aiSuggestion: 'AI建议对比3-5个竞品价格，优化定价策略' },
  ];

  // 产品视频数据
  const productVideoItems: DimensionItem[] = [
    { 
      id: '1', 
      name: '产品展示视频', 
      status: 'completed', 
      description: '已上传30秒产品展示视频',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      images: ['https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=450&fit=crop']
    },
    { 
      id: '2', 
      name: '使用教程视频', 
      status: 'warning', 
      description: '教程视频时长较短', 
      aiSuggestion: 'AI建议制作2-3分钟详细使用教程',
      images: ['https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?w=800&h=450&fit=crop']
    },
    { id: '3', name: '效果展示视频', status: 'missing', description: '缺少使用效果视频', aiSuggestion: 'AI建议拍摄：真人使用前后对比视频' },
    { id: '4', name: '开箱测评视频', status: 'missing', description: '未准备开箱视频' },
    { 
      id: '5', 
      name: '横屏视频素材', 
      status: 'completed', 
      description: '已准备16:9横屏视频',
      images: ['https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=450&fit=crop']
    },
    { 
      id: '6', 
      name: '竖屏视频素材', 
      status: 'warning', 
      description: '竖屏视频清晰度不足', 
      aiSuggestion: 'AI建议重新录制9:16竖屏高清视频',
      images: ['https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=450&h=800&fit=crop']
    },
    { 
      id: '7', 
      name: '短视频封面图', 
      status: 'completed', 
      description: '已设计吸引眼球的封面',
      images: [
        'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&h=400&fit=crop'
      ]
    },
    { id: '8', name: '视频文案字幕', status: 'warning', description: '字幕不够完整', aiSuggestion: 'AI建议添加完整字幕和关键文案动画' },
  ];

  // SKU信息数据
  const skuInfoItems: DimensionItem[] = [
    { id: '1', name: 'SKU规格设置', status: 'completed', description: '已设置规格：30ml、50ml、100ml' },
    { id: '2', name: 'SKU价格设置', status: 'completed', description: '各规格价格已设置' },
    { id: '3', name: 'SKU库存管理', status: 'completed', description: '库存数量已设置' },
    { id: '4', name: 'SKU图片上传', status: 'completed', description: '各规格图片已上传' },
    { id: '5', name: 'SKU条形码', status: 'warning', description: '部分SKU缺少条形码', aiSuggestion: 'AI建议补充所有SKU的条形码信息' },
    { id: '6', name: 'SKU重量体积', status: 'completed', description: '已填写物流必需信息' },
    { id: '7', name: 'SKU成本核算', status: 'completed', description: '各规格成本已核算' },
    { id: '8', name: 'SKU组合销售', status: 'missing', description: '未设置组合销售方案', aiSuggestion: 'AI建议设置：买二送一、组合套装等方案' },
  ];

  const dimensionsData: {
    [key: string]: {
      title: string;
      icon: any;
      score: number;
      items: DimensionItem[];
      color: string;
    };
  } = {
    basicInfo: {
      title: '基础信息',
      icon: FileText,
      score: scoreDetails.basicInfo,
      items: basicInfoItems,
      color: 'blue',
    },
    mainImages: {
      title: '主图素材',
      icon: ImageIcon,
      score: scoreDetails.mainImages,
      items: mainImagesItems,
      color: 'purple',
    },
    detailImages: {
      title: '详情页',
      icon: FileText,
      score: scoreDetails.detailImages,
      items: detailImagesItems,
      color: 'indigo',
    },
    momentsMaterial: {
      title: '朋友圈素材',
      icon: MessageSquare,
      score: scoreDetails.momentsMaterial,
      items: momentsMaterialItems,
      color: 'green',
    },
    communityMaterial: {
      title: '社群种草',
      icon: Users,
      score: scoreDetails.communityMaterial,
      items: communityMaterialItems,
      color: 'teal',
    },
    pricingStrategy: {
      title: '定价策略',
      icon: DollarSign,
      score: scoreDetails.pricingStrategy,
      items: pricingStrategyItems,
      color: 'orange',
    },
    productVideo: {
      title: '产品视频',
      icon: Video,
      score: scoreDetails.productVideo,
      items: productVideoItems,
      color: 'pink',
    },
    skuInfo: {
      title: 'SKU信息',
      icon: Package,
      score: scoreDetails.skuInfo,
      items: skuInfoItems,
      color: 'cyan',
    },
  };

  const getFilteredItems = (items: DimensionItem[]) => {
    if (activeTab === 'completed') {
      return items.filter((item) => item.status === 'completed');
    }
    if (activeTab === 'missing') {
      return items.filter((item) => item.status === 'missing' || item.status === 'warning');
    }
    return items;
  };

  const overallScore = Math.round(
    Object.values(scoreDetails).reduce((sum, score) => sum + score, 0) / 8
  );

  const totalItems = Object.values(dimensionsData).reduce(
    (sum, dimension) => sum + dimension.items.length,
    0
  );
  const completedItems = Object.values(dimensionsData).reduce(
    (sum, dimension) =>
      sum + dimension.items.filter((item) => item.status === 'completed').length,
    0
  );
  const missingItems = Object.values(dimensionsData).reduce(
    (sum, dimension) =>
      sum + dimension.items.filter((item) => item.status === 'missing').length,
    0
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
      <div className="min-h-screen p-4">
        <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-xl">
          {/* 头部 */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-lg z-10">
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-900">{productName}</h2>
              <p className="text-xs text-gray-500 mt-1">产品ID: {productId}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* 总览卡片 */}
          <div className="p-6 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* 总评分 */}
              <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs opacity-80">综合评分</span>
                  <Sparkles className="w-4 h-4 opacity-80" />
                </div>
                <div className="text-3xl font-bold mb-1">{overallScore}</div>
                <div className="w-full h-1.5 bg-white/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all"
                    style={{ width: `${overallScore}%` }}
                  />
                </div>
              </div>

              {/* 已完成 */}
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs opacity-80">已完成</span>
                  <CheckCircle className="w-4 h-4 opacity-80" />
                </div>
                <div className="text-3xl font-bold mb-1">{completedItems}</div>
                <div className="text-xs opacity-80">
                  {totalItems}项中的{((completedItems / totalItems) * 100).toFixed(0)}%
                </div>
              </div>

              {/* 待补充 */}
              <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs opacity-80">待补充</span>
                  <AlertCircle className="w-4 h-4 opacity-80" />
                </div>
                <div className="text-3xl font-bold mb-1">{missingItems}</div>
                <div className="text-xs opacity-80">需要重点关注</div>
              </div>

              {/* 快捷操作 */}
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-4 text-white">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs opacity-80">快捷操作</span>
                  <Wand2 className="w-4 h-4 opacity-80" />
                </div>
                <button className="w-full bg-white/20 hover:bg-white/30 text-white text-xs py-1.5 rounded transition-colors">
                  AI一键优化
                </button>
              </div>
            </div>

            {/* 筛选标签 */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${
                  activeTab === 'all'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                全部 ({totalItems})
              </button>
              <button
                onClick={() => setActiveTab('completed')}
                className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${
                  activeTab === 'completed'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                已完成 ({completedItems})
              </button>
              <button
                onClick={() => setActiveTab('missing')}
                className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${
                  activeTab === 'missing'
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                待补充 ({missingItems})
              </button>
            </div>
          </div>

          {/* 8个维度详情 */}
          <div className="p-6 space-y-4">
            {Object.entries(dimensionsData).map(([key, dimension]) => {
              const isExpanded = expandedSections.includes(key);
              const Icon = dimension.icon;
              const filteredItems = getFilteredItems(dimension.items);
              const dimensionCompleted = dimension.items.filter(
                (item) => item.status === 'completed'
              ).length;

              if (filteredItems.length === 0 && activeTab !== 'all') {
                return null;
              }

              return (
                <div key={key} className="border border-gray-200 rounded-lg overflow-hidden">
                  {/* 维度标题 */}
                  <button
                    onClick={() => toggleSection(key)}
                    className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 bg-${dimension.color}-100 rounded-lg`}>
                        <Icon className={`w-4 h-4 text-${dimension.color}-600`} />
                      </div>
                      <div className="text-left">
                        <h3 className="text-sm font-semibold text-gray-900">
                          {dimension.title}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {dimensionCompleted}/{dimension.items.length} 已完成
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className={`text-lg font-bold ${getScoreColor(dimension.score)}`}>
                          {dimension.score}
                        </div>
                        <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden mt-1">
                          <div
                            className={`h-full ${getScoreBgColor(dimension.score)} transition-all`}
                            style={{ width: `${dimension.score}%` }}
                          />
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>

                  {/* 维度详情内容 */}
                  {isExpanded && (
                    <div className="p-4 bg-white space-y-3">
                      {filteredItems.map((item) => (
                        <div
                          key={item.id}
                          className={`p-3 rounded-lg border-2 ${
                            item.status === 'completed'
                              ? 'bg-green-50 border-green-200'
                              : item.status === 'warning'
                              ? 'bg-yellow-50 border-yellow-200'
                              : 'bg-red-50 border-red-200'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-2 flex-1">
                              {item.status === 'completed' ? (
                                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              ) : (
                                <AlertCircle
                                  className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                                    item.status === 'warning'
                                      ? 'text-yellow-600'
                                      : 'text-red-600'
                                  }`}
                                />
                              )}
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="text-sm font-medium text-gray-900">
                                    {item.name}
                                  </h4>
                                  {item.status === 'completed' && (
                                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] rounded-full">
                                      已完成
                                    </span>
                                  )}
                                  {item.status === 'warning' && (
                                    <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-[10px] rounded-full">
                                      待优化
                                    </span>
                                  )}
                                  {item.status === 'missing' && (
                                    <span className="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] rounded-full">
                                      缺失
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-gray-600 mb-2">{item.description}</p>

                                {/* AI建议 */}
                                {item.aiSuggestion && (
                                  <div className="mt-2 p-2 bg-purple-50 border border-purple-200 rounded flex items-start gap-2">
                                    <Sparkles className="w-3 h-3 text-purple-600 mt-0.5 flex-shrink-0" />
                                    <p className="text-xs text-purple-700">{item.aiSuggestion}</p>
                                  </div>
                                )}

                                {/* 图片展示区 */}
                                {item.images && item.images.length > 0 && (
                                  <div className="mt-3">
                                    <div className="flex items-center gap-2 mb-2">
                                      <ImageIcon className="w-3 h-3 text-gray-500" />
                                      <span className="text-xs text-gray-600">素材预览 ({item.images.length}张)</span>
                                    </div>
                                    <div className={`grid gap-2 ${
                                      item.images.length === 1 ? 'grid-cols-1' :
                                      item.images.length === 2 ? 'grid-cols-2' :
                                      item.images.length <= 4 ? 'grid-cols-2' :
                                      item.images.length === 9 ? 'grid-cols-3' :
                                      'grid-cols-4'
                                    }`}>
                                      {item.images.map((img, idx) => (
                                        <div key={idx} className="relative group overflow-hidden rounded border border-gray-200 bg-gray-50 hover:border-blue-400 transition-all">
                                          <img
                                            src={img}
                                            alt={`${item.name} ${idx + 1}`}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                          />
                                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                            <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 p-2 rounded-lg">
                                              <Eye className="w-4 h-4 text-gray-700" />
                                            </button>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* 视频展示区 */}
                                {item.videoUrl && (
                                  <div className="mt-3">
                                    <div className="flex items-center gap-2 mb-2">
                                      <Video className="w-3 h-3 text-gray-500" />
                                      <span className="text-xs text-gray-600">视频预览</span>
                                    </div>
                                    <div className="relative aspect-video rounded overflow-hidden border border-gray-200 bg-gray-100">
                                      {item.images && item.images[0] ? (
                                        <div className="relative w-full h-full">
                                          <img
                                            src={item.images[0]}
                                            alt="视频封面"
                                            className="w-full h-full object-cover"
                                          />
                                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                            <button className="bg-white/90 hover:bg-white rounded-full p-3 transition-colors">
                                              <Video className="w-6 h-6 text-gray-700" />
                                            </button>
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                          <Video className="w-12 h-12 text-gray-400" />
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* 操作按钮 */}
                            <div className="flex gap-1 ml-2">
                              {item.status !== 'completed' && (
                                <>
                                  <button className="p-1.5 bg-purple-100 hover:bg-purple-200 text-purple-600 rounded transition-colors">
                                    <Wand2 className="w-3 h-3" />
                                  </button>
                                  <button className="p-1.5 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded transition-colors">
                                    <Edit className="w-3 h-3" />
                                  </button>
                                </>
                              )}
                              {item.status === 'completed' && (
                                <button className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded transition-colors">
                                  <Edit className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* 维度操作按钮 */}
                      <div className="flex gap-2 pt-2">
                        <button className="flex-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-xs rounded-lg flex items-center justify-center gap-2 transition-colors">
                          <Wand2 className="w-4 h-4" />
                          AI一键优化本维度
                        </button>
                        <button className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs rounded-lg flex items-center justify-center gap-2 transition-colors">
                          <Upload className="w-4 h-4" />
                          批量上传素材
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 底部操作栏 */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between rounded-b-lg">
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm rounded-lg transition-colors"
              >
                关闭
              </button>
              <button className="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 text-sm rounded-lg border border-gray-300 transition-colors">
                导出报告
              </button>
            </div>
            <div className="flex gap-2">
              <button className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm rounded-lg flex items-center gap-2 transition-colors">
                <Wand2 className="w-4 h-4" />
                AI全面优化
              </button>
              <button className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white text-sm rounded-lg flex items-center gap-2 transition-colors">
                <Save className="w-4 h-4" />
                保存并提交审核
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
