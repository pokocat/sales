// AI营销素材 - 与进货采购统一UI设计
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronLeft,
  Sparkles,
  Image as ImageIcon,
  Video,
  FileText,
  Download,
  Share2,
  Copy,
  Wand2,
  Eye,
  Heart,
  MessageSquare,
  Search,
  Filter,
  X,
  Clock,
  TrendingUp,
  Zap,
  Star,
  Play,
  CheckCircle2,
} from "lucide-react";

interface MarketingMaterial {
  id: string;
  title: string;
  type: "image" | "video" | "text";
  category: "product" | "brand" | "promotion" | "social";
  thumbnail: string;
  content: string;
  views: number;
  likes: number;
  shares: number;
  generatedAt: string;
  isAI: boolean;
  tags: string[];
}

interface MiniAIMarketingProps {
  onBack: () => void;
}

export function MiniAIMarketing({ onBack }: MiniAIMarketingProps) {
  const [activeTab, setActiveTab] = useState<"all" | "image" | "video" | "text">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<MarketingMaterial | null>(null);
  const [showGenerator, setShowGenerator] = useState(false);
  const [generatorType, setGeneratorType] = useState<'image' | 'video' | 'text'>('image');

  // 模拟素材数据
  const materials: MarketingMaterial[] = [
    {
      id: "1",
      title: "春季新品上市海报",
      type: "image",
      category: "product",
      thumbnail: "🌸",
      content: "精选春季新品，限时5折起！",
      views: 1280,
      likes: 256,
      shares: 89,
      generatedAt: "2026-04-13 10:30",
      isAI: true,
      tags: ["新品", "促销", "海报"],
    },
    {
      id: "2",
      title: "产品介绍短视频脚本",
      type: "text",
      category: "product",
      thumbnail: "📝",
      content: "30秒产品介绍脚本，突出卖点...",
      views: 856,
      likes: 178,
      shares: 45,
      generatedAt: "2026-04-12 15:20",
      isAI: true,
      tags: ["脚本", "视频", "产品"],
    },
    {
      id: "3",
      title: "618大促宣传视频",
      type: "video",
      category: "promotion",
      thumbnail: "🎬",
      content: "15秒促销广告视频",
      views: 2340,
      likes: 512,
      shares: 156,
      generatedAt: "2026-04-11 09:15",
      isAI: false,
      tags: ["促销", "视频", "618"],
    },
    {
      id: "4",
      title: "朋友圈文案模板",
      type: "text",
      category: "social",
      thumbnail: "💬",
      content: "适合朋友圈分享的产品文案...",
      views: 3210,
      likes: 689,
      shares: 234,
      generatedAt: "2026-04-10 16:45",
      isAI: true,
      tags: ["文案", "朋友圈", "社交"],
    },
    {
      id: "5",
      title: "品牌故事长图",
      type: "image",
      category: "brand",
      thumbnail: "🏆",
      content: "品牌发展历程与价值观展示",
      views: 1580,
      likes: 321,
      shares: 98,
      generatedAt: "2026-04-09 11:30",
      isAI: false,
      tags: ["品牌", "长图", "故事"],
    },
    {
      id: "6",
      title: "直播话术脚本",
      type: "text",
      category: "promotion",
      thumbnail: "🎤",
      content: "直播带货完整话术流程...",
      views: 4120,
      likes: 892,
      shares: 312,
      generatedAt: "2026-04-08 14:20",
      isAI: true,
      tags: ["直播", "话术", "脚本"],
    },
  ];

  const filteredMaterials = materials.filter(material => {
    const matchTab = activeTab === "all" || material.type === activeTab;
    const matchSearch = material.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       material.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTab && matchSearch;
  });

  const handleDownload = (material: MarketingMaterial) => {
    toast.success(`下载素材：${material.title}`);
  };

  const handleShare = (material: MarketingMaterial) => {
    toast.success(`分享素材：${material.title}`);
  };

  const handleGenerate = () => {
    toast.success("AI素材生成中...");
    setShowGenerator(false);
  };

  // 统计数据
  const totalMaterials = materials.length;
  const aiMaterials = materials.filter(m => m.isAI).length;
  const totalViews = materials.reduce((sum, m) => sum + m.views, 0);
  const totalShares = materials.reduce((sum, m) => sum + m.shares, 0);

  const bgColor = isDarkMode ? "bg-gradient-to-br from-gray-900 via-black to-gray-900" : "bg-[#F5F7F9]";
  const cardBg = isDarkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100";
  const textColor = isDarkMode ? "text-white" : "text-black";
  const textMuted = isDarkMode ? "text-white/60" : "text-gray-600";

  return (
    <div className={`h-full ${bgColor} flex flex-col relative`}>
      {/* Fixed Header */}
      <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30 p-[16px]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-black/70 hover:text-black transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-bold">返回</span>
            </button>
            <h1 className="text-lg font-black text-black flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              AI营销素材
            </h1>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="w-8 h-8 bg-black/10 rounded-full flex items-center justify-center hover:bg-black/20 transition-all"
            >
              {isDarkMode ? "🌙" : "☀️"}
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex bg-black/10 p-1 rounded-[14px] relative">
            {[
              { id: "all", label: "全部", icon: Sparkles },
              { id: "image", label: "图片", icon: ImageIcon },
              { id: "video", label: "视频", icon: Video },
              { id: "text", label: "文案", icon: FileText },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${
                  activeTab === tab.id
                    ? "bg-black text-[#CCFF00] shadow-sm"
                    : "text-black/40 hover:text-black/60"
                }`}
              >
                <tab.icon className="w-3 h-3" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">总素材</div>
              <div className="text-[16px] font-black font-mono text-black">{totalMaterials}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">AI生成</div>
              <div className="text-[16px] font-black font-mono text-black">{aiMaterials}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">总浏览</div>
              <div className="text-[16px] font-black font-mono text-black">{(totalViews / 1000).toFixed(1)}K</div>
            </div>
            <div className="bg-white/40 rounded-xl p-2 shadow-sm border border-white/60">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">总分享</div>
              <div className="text-[16px] font-black font-mono text-black">{totalShares}</div>
            </div>
          </div>

          {/* Search and Generate */}
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center bg-white/80 rounded-[12px] px-3 py-2 shadow-sm border border-white">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索素材..."
                className="flex-1 text-[11px] font-bold bg-transparent outline-none text-black placeholder:text-gray-400"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}>
                  <X className="w-3.5 h-3.5 text-gray-400" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowGenerator(true)}
              className="h-9 px-4 bg-black text-[#CCFF00] rounded-[12px] text-[11px] font-black flex items-center gap-1.5 shadow-sm hover:bg-gray-800 transition-all"
            >
              <Wand2 className="w-3.5 h-3.5" />
              AI生成
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {filteredMaterials.map((material) => (
          <motion.div
            key={material.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setSelectedMaterial(material)}
            className={`${cardBg} rounded-2xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-all`}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-16 h-16 bg-[#CCFF00]/20 rounded-xl flex items-center justify-center text-4xl relative">
                {material.thumbnail}
                {material.isAI && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#CCFF00] to-purple-500 rounded-full flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-black" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className={`text-sm font-bold ${textColor} line-clamp-1`}>{material.title}</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    material.type === "image" ? "bg-blue-500/20 text-blue-600 border border-blue-500/30" :
                    material.type === "video" ? "bg-purple-500/20 text-purple-600 border border-purple-500/30" :
                    "bg-green-500/20 text-green-600 border border-green-500/30"
                  }`}>
                    {material.type === "image" && "图片"}
                    {material.type === "video" && "视频"}
                    {material.type === "text" && "文案"}
                  </span>
                </div>
                <p className={`text-xs ${textMuted} line-clamp-2 mb-2`}>{material.content}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {material.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-[#CCFF00]/10 border border-[#CCFF00]/20 rounded text-[10px] text-black font-bold"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {material.views}
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-3 h-3" />
                    {material.likes}
                  </div>
                  <div className="flex items-center gap-1">
                    <Share2 className="w-3 h-3" />
                    {material.shares}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDownload(material);
                  }}
                  className="p-2 bg-black/5 hover:bg-black/10 rounded-lg transition-all"
                >
                  <Download className="w-4 h-4 text-black" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShare(material);
                  }}
                  className="p-2 bg-black/5 hover:bg-black/10 rounded-lg transition-all"
                >
                  <Share2 className="w-4 h-4 text-black" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {filteredMaterials.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <Sparkles className="w-16 h-16 text-gray-300 mb-4" />
            <p className="text-gray-500 font-bold">暂无素材</p>
          </div>
        )}
      </div>

      {/* AI Generator Modal */}
      <AnimatePresence>
        {showGenerator && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
            onClick={() => setShowGenerator(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-white rounded-t-3xl p-6 max-h-[70vh] overflow-y-auto"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
              
              <h2 className="text-xl font-black text-black mb-4 flex items-center gap-2">
                <Wand2 className="w-6 h-6 text-[#CCFF00]" />
                AI智能生成
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-bold text-black mb-2 block">选择素材类型</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "image", label: "图片", icon: ImageIcon },
                      { id: "video", label: "视频脚本", icon: Video },
                      { id: "text", label: "文案", icon: FileText },
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setGeneratorType(type.id as 'image' | 'video' | 'text')}
                        className={`p-4 border rounded-xl transition-all ${generatorType === type.id ? 'border-[#CCFF00] bg-[#F7FFE8] ring-1 ring-[#CCFF00]' : 'border-gray-200 bg-gray-50 hover:bg-[#CCFF00]/20'}`}
                      >
                        <type.icon className="w-6 h-6 mx-auto mb-2" />
                        <div className="text-xs font-bold">{type.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold text-black mb-2 block">描述需求</label>
                  <textarea
                    className="w-full h-24 p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-[#CCFF00]"
                    placeholder="请描述您需要的素材内容..."
                  />
                </div>

                <button
                  onClick={handleGenerate}
                  className="w-full py-4 bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-xl font-black text-base shadow-lg flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  开始生成
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Material Detail Modal */}
      <AnimatePresence>
        {selectedMaterial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
            onClick={() => setSelectedMaterial(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-white rounded-t-3xl p-6 max-h-[70vh] overflow-y-auto"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
              
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{selectedMaterial.thumbnail}</div>
                <h2 className="text-xl font-black text-black mb-2">{selectedMaterial.title}</h2>
                <p className="text-sm text-gray-600 mb-3">{selectedMaterial.content}</p>
                
                {/* Stats */}
                <div className="flex items-center justify-center gap-6 text-sm">
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4 text-gray-400" />
                    <span className="font-bold">{selectedMaterial.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="font-bold">{selectedMaterial.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Share2 className="w-4 h-4 text-blue-500" />
                    <span className="font-bold">{selectedMaterial.shares}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleDownload(selectedMaterial)}
                  className="py-3 bg-black text-[#CCFF00] rounded-xl font-black flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  下载
                </button>
                <button
                  onClick={() => handleShare(selectedMaterial)}
                  className="py-3 bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-xl font-black flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  分享
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
