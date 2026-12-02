import { useState } from 'react';
import {
  ArrowLeft,
  Image,
  FileText,
  Video,
  Copy,
  Download,
  Share2,
  Heart,
  Eye,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface MaterialsPageProps {
  onBack: () => void;
}

type MaterialCategory = 'poster' | 'copy' | 'video' | 'template';

interface Material {
  id: string;
  title: string;
  description: string;
  category: MaterialCategory;
  views: number;
  likes: number;
  thumbnail?: string;
  content?: string;
  color: string;
}

export function MaterialsPage({ onBack }: MaterialsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<MaterialCategory>('poster');
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);

  // 素材数据
  const materials: Material[] = [
    // 海报素材
    {
      id: '1',
      title: '邀请下级海报 - 简约版',
      description: '简约大气的邀请海报，适合朋友圈分享',
      category: 'poster',
      views: 2341,
      likes: 234,
      color: 'from-blue-500 to-indigo-500',
    },
    {
      id: '2',
      title: '邀请下级海报 - 活力版',
      description: '色彩鲜明的活力海报，吸引眼球',
      category: 'poster',
      views: 1876,
      likes: 189,
      color: 'from-orange-500 to-red-500',
    },
    {
      id: '3',
      title: '升级激励海报',
      description: '展示升级福利，激励团队成员',
      category: 'poster',
      views: 3421,
      likes: 456,
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: '4',
      title: '收益展示海报',
      description: '展示收益数据，增强吸引力',
      category: 'poster',
      views: 4567,
      likes: 567,
      color: 'from-green-500 to-emerald-500',
    },
    
    // 文案素材
    {
      id: '5',
      title: '朋友圈推广文案',
      description: '适合朋友圈发布的推广文案模板',
      category: 'copy',
      views: 5432,
      likes: 678,
      content: '🎉【BOSS养成计划】正式启动！\n\n💰 收益透明，实时到账\n👥 团队支持，共同成长\n📈 多重收益，持续分润\n\n现在加入，即享新人福利！\n👉 扫码了解详情',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      id: '6',
      title: '私信邀请文案',
      description: '一对一私信邀请的专业文案',
      category: 'copy',
      views: 3210,
      likes: 421,
      content: '你好！我发现你在[领域]很有经验，想邀请你了解一个不错的项目。\n\n这是一个BOSS养成计划，可以帮你：\n✅ 增加额外收入\n✅ 建立自己的团队\n✅ 实现财富自由\n\n有兴趣了解一下吗？',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      id: '7',
      title: '群发通知文案',
      description: '适合社群群发的通知文案',
      category: 'copy',
      views: 2876,
      likes: 345,
      content: '【重要通知】\n\nBOSS养成计划第二期正式开放！\n\n本期亮点：\n🔥 升级门槛降低30%\n💎 新增3种收单渠道\n🎁 邀请奖励翻倍\n\n名额有限，先到先得！',
      color: 'from-yellow-500 to-orange-500',
    },
    
    // 视频素材
    {
      id: '8',
      title: '系统介绍短视频',
      description: '60秒快速了解BOSS养成计划',
      category: 'video',
      views: 8765,
      likes: 987,
      color: 'from-red-500 to-pink-500',
    },
    {
      id: '9',
      title: '成功案例视频',
      description: '真实BOSS的成功故事分享',
      category: 'video',
      views: 6543,
      likes: 765,
      color: 'from-purple-500 to-indigo-500',
    },
    {
      id: '10',
      title: '操作演示视频',
      description: '手把手教学操作流程',
      category: 'video',
      views: 5432,
      likes: 654,
      color: 'from-blue-500 to-cyan-500',
    },
    
    // 模板素材
    {
      id: '11',
      title: '邀请话术模板',
      description: '高转化率的邀请话术集合',
      category: 'template',
      views: 4321,
      likes: 543,
      content: '模板1：直接邀请型\n模板2：咨询了解型\n模板3：案例分享型\n模板4：福利吸引型',
      color: 'from-green-500 to-teal-500',
    },
    {
      id: '12',
      title: '团队管理模板',
      description: '团队日常管理工作模板',
      category: 'template',
      views: 3210,
      likes: 432,
      content: '日报模板\n周报模板\n月度总结模板\n激励方案模板',
      color: 'from-orange-500 to-amber-500',
    },
  ];

  const categories = [
    { id: 'poster' as MaterialCategory, label: '海报', icon: Image },
    { id: 'copy' as MaterialCategory, label: '文案', icon: FileText },
    { id: 'video' as MaterialCategory, label: '视频', icon: Video },
    { id: 'template' as MaterialCategory, label: '模板', icon: Sparkles },
  ];

  const filteredMaterials = materials.filter(
    (material) => material.category === selectedCategory
  );

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    alert('已复制到剪贴板');
  };

  const handleDownload = (material: Material) => {
    alert(`正在下载：${material.title}`);
  };

  const handleShare = (material: Material) => {
    alert(`分享：${material.title}`);
  };

  // 素材详情页
  if (selectedMaterial) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className={`bg-gradient-to-br ${selectedMaterial.color} px-4 pt-12 pb-6`}>
          <button
            onClick={() => setSelectedMaterial(null)}
            className="flex items-center gap-2 text-white mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            返回
          </button>
          <h1 className="text-white text-2xl mb-2">{selectedMaterial.title}</h1>
          <div className="flex items-center gap-4 text-white/90 text-sm">
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span>{selectedMaterial.views}次浏览</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              <span>{selectedMaterial.likes}人喜欢</span>
            </div>
          </div>
        </div>

        <div className="px-4 -mt-4">
          {/* 预览区域 */}
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
            {selectedMaterial.category === 'poster' && (
              <div className={`w-full aspect-[3/4] bg-gradient-to-br ${selectedMaterial.color} rounded-xl flex items-center justify-center`}>
                <div className="text-white text-center">
                  <Image className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm opacity-80">海报预览</p>
                </div>
              </div>
            )}
            
            {selectedMaterial.category === 'copy' && selectedMaterial.content && (
              <div className="bg-gray-50 rounded-xl p-6">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
                  {selectedMaterial.content}
                </pre>
              </div>
            )}
            
            {selectedMaterial.category === 'video' && (
              <div className={`w-full aspect-video bg-gradient-to-br ${selectedMaterial.color} rounded-xl flex items-center justify-center`}>
                <div className="text-white text-center">
                  <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm opacity-80">视频预览</p>
                </div>
              </div>
            )}
            
            {selectedMaterial.category === 'template' && selectedMaterial.content && (
              <div className="bg-gray-50 rounded-xl p-6">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
                  {selectedMaterial.content}
                </pre>
              </div>
            )}
          </div>

          {/* 素材说明 */}
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
            <h3 className="font-medium mb-3">素材说明</h3>
            <p className="text-gray-600 leading-relaxed">
              {selectedMaterial.description}
            </p>
          </div>

          {/* 使用建议 */}
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
            <h3 className="font-medium mb-4">使用建议</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• 根据目标人群选择合适的素材</p>
              <p>• 可以适当修改文案内容</p>
              <p>• 建议配合个人案例使用</p>
              <p>• 注意发布时间和频率</p>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="grid grid-cols-3 gap-3">
            {selectedMaterial.content && (
              <button
                onClick={() => handleCopy(selectedMaterial.content!)}
                className="py-3 bg-blue-500 text-white rounded-xl flex items-center justify-center gap-2"
              >
                <Copy className="w-5 h-5" />
                <span>复制</span>
              </button>
            )}
            <button
              onClick={() => handleDownload(selectedMaterial)}
              className="py-3 bg-green-500 text-white rounded-xl flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              <span>下载</span>
            </button>
            <button
              onClick={() => handleShare(selectedMaterial)}
              className="py-3 bg-purple-500 text-white rounded-xl flex items-center justify-center gap-2"
            >
              <Share2 className="w-5 h-5" />
              <span>分享</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 素材列表页
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-br from-purple-600 to-pink-600 px-4 pt-12 pb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          返回
        </button>
        <h1 className="text-white text-2xl mb-2">推广素材库</h1>
        <p className="text-white/90 text-sm">
          精选高质量推广素材，助力业务增长
        </p>
      </div>

      <div className="px-4 -mt-4">
        {/* 热门推荐 */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-4 mb-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="font-medium">本周热门</span>
          </div>
          <p className="text-sm opacity-90">
            收益展示海报使用率提升300%，立即体验！
          </p>
        </div>

        {/* 分类导航 */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
          <div className="grid grid-cols-4 gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              const count = materials.filter((m) => m.category === category.id).length;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
                      : 'bg-gray-50 text-gray-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{category.label}</span>
                  <span className="text-xs opacity-75">{count}个</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 素材列表 */}
        <div className="grid grid-cols-2 gap-3">
          {filteredMaterials.map((material) => (
            <button
              key={material.id}
              onClick={() => setSelectedMaterial(material)}
              className="bg-white rounded-2xl shadow-sm p-3 text-left"
            >
              <div className={`w-full aspect-square bg-gradient-to-br ${material.color} rounded-xl mb-3 flex items-center justify-center`}>
                {material.category === 'poster' && <Image className="w-8 h-8 text-white opacity-50" />}
                {material.category === 'copy' && <FileText className="w-8 h-8 text-white opacity-50" />}
                {material.category === 'video' && <Video className="w-8 h-8 text-white opacity-50" />}
                {material.category === 'template' && <Sparkles className="w-8 h-8 text-white opacity-50" />}
              </div>
              
              <h3 className="font-medium text-sm mb-1 line-clamp-2">
                {material.title}
              </h3>
              
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  <span>{material.views}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-3 h-3" />
                  <span>{material.likes}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
