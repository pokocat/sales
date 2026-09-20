// 商品营销素材管理页面 V2 - 增强版（批量操作+预览功能）
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  Plus,
  Image as ImageIcon,
  Video,
  FileText,
  Upload,
  Check,
  X,
  Clock,
  XCircle,
  CheckCircle,
  AlertCircle,
  Trash2,
  Edit3,
  Eye,
  Download,
  Share2,
  Filter,
  Search,
  Play,
  Film,
  MessageSquare,
  BookOpen,
  Target,
  Zap,
  CheckSquare,
  Square,
} from "lucide-react";
import { toast } from "sonner";

interface MaterialItem {
  id: string;
  type: "image" | "video" | "document" | "text";
  title: string;
  url: string;
  thumbnail?: string;
  channel: string;
  category: "poster" | "copywriting" | "video" | "live_script" | "training" | "selling_points";
  uploadBy: "supplier" | "platform" | "agent";
  uploaderName: string;
  uploadTime: string;
  status: "pending" | "approved" | "rejected";
  reviewNote?: string;
  downloads: number;
  views: number;
  tags?: string[];
}

interface ProductBasicMaterial {
  mainImage: string;
  images: string[];
  videos: string[];
}

interface MiniProductMaterialManagerV2Props {
  productId: string;
  productName: string;
  productImage: string;
  onBack: () => void;
}

export function MiniProductMaterialManagerV2({
  productId,
  productName,
  productImage,
  onBack,
}: MiniProductMaterialManagerV2Props) {
  const [activeTab, setActiveTab] = useState<"basic" | "channel" | "review">("channel");
  const [selectedChannel, setSelectedChannel] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showUploadModal, setShowUploadModal] = useState(false);
  
  // 批量选择
  const [batchMode, setBatchMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  // 预览
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [playingVideo, setPlayingVideo] = useState("");

  const [basicMaterials] = useState<ProductBasicMaterial>({
    mainImage: productImage,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400",
    ],
    videos: ["https://sample-videos.com/video.mp4"],
  });

  const [channelMaterials, setChannelMaterials] = useState<MaterialItem[]>([
    {
      id: "M001",
      type: "image",
      title: "微信朋友圈推广海报",
      url: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800",
      thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400",
      channel: "wechat",
      category: "poster",
      uploadBy: "platform",
      uploaderName: "平台运营",
      uploadTime: "2026-05-10 14:30",
      status: "approved",
      downloads: 156,
      views: 423,
      tags: ["促销", "新品"],
    },
    {
      id: "M002",
      type: "text",
      title: "抖音短视频文案话术",
      url: "",
      channel: "douyin",
      category: "copywriting",
      uploadBy: "supplier",
      uploaderName: "供应商-小米",
      uploadTime: "2026-05-12 09:15",
      status: "pending",
      downloads: 0,
      views: 12,
      tags: ["爆款", "种草"],
    },
    {
      id: "M003",
      type: "video",
      title: "产品使用演示视频",
      url: "https://sample-videos.com/video.mp4",
      thumbnail: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400",
      channel: "all",
      category: "video",
      uploadBy: "platform",
      uploaderName: "平台视频团队",
      uploadTime: "2026-05-08 16:45",
      status: "approved",
      downloads: 234,
      views: 678,
      tags: ["教程", "演示"],
    },
    {
      id: "M004",
      type: "document",
      title: "产品培训资料PPT",
      url: "/materials/training.pdf",
      channel: "all",
      category: "training",
      uploadBy: "agent",
      uploaderName: "招商经理-张伟",
      uploadTime: "2026-05-11 11:20",
      status: "approved",
      downloads: 89,
      views: 145,
      tags: ["培训", "渠道商"],
    },
    {
      id: "M005",
      type: "image",
      title: "小红书种草图文模板",
      url: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800",
      thumbnail: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=400",
      channel: "xiaohongshu",
      category: "poster",
      uploadBy: "agent",
      uploaderName: "招商专员-李娜",
      uploadTime: "2026-05-13 10:05",
      status: "rejected",
      reviewNote: "图片质量不符合规范，请重新上传高清图片",
      downloads: 0,
      views: 5,
      tags: ["种草"],
    },
  ]);

  const channels = [
    { id: "all", name: "全部渠道", icon: "🌐" },
    { id: "wechat", name: "微信", icon: "💬" },
    { id: "douyin", name: "抖音", icon: "🎵" },
    { id: "taobao", name: "淘宝", icon: "🛒" },
    { id: "pdd", name: "拼多多", icon: "🍊" },
    { id: "xiaohongshu", name: "小红书", icon: "📕" },
  ];

  const categories = [
    { id: "all", name: "全部", icon: <Zap className="w-3 h-3" /> },
    { id: "poster", name: "海报", icon: <ImageIcon className="w-3 h-3" /> },
    { id: "copywriting", name: "文案", icon: <MessageSquare className="w-3 h-3" /> },
    { id: "video", name: "视频", icon: <Video className="w-3 h-3" /> },
    { id: "live_script", name: "直播", icon: <Film className="w-3 h-3" /> },
    { id: "training", name: "培训", icon: <BookOpen className="w-3 h-3" /> },
    { id: "selling_points", name: "卖点", icon: <Target className="w-3 h-3" /> },
  ];

  const filteredMaterials = channelMaterials.filter((item) => {
    const matchChannel = selectedChannel === "all" || item.channel === selectedChannel || item.channel === "all";
    const matchCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchSearch = !searchQuery || item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.tags?.some(tag => tag.includes(searchQuery));
    return matchChannel && matchCategory && matchSearch;
  });

  const pendingMaterials = channelMaterials.filter(m => m.status === "pending");
  const approvedMaterials = channelMaterials.filter(m => m.status === "approved");
  const rejectedMaterials = channelMaterials.filter(m => m.status === "rejected");

  const getMaterialIcon = (type: string) => {
    switch (type) {
      case "image": return <ImageIcon className="w-4 h-4" />;
      case "video": return <Video className="w-4 h-4" />;
      case "document": return <FileText className="w-4 h-4" />;
      case "text": return <MessageSquare className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getUploaderBadge = (uploadBy: string) => {
    const badges = {
      supplier: { text: "供应商", color: "bg-blue-500" },
      platform: { text: "平台", color: "bg-purple-500" },
      agent: { text: "渠道商", color: "bg-green-500" },
    };
    const badge = badges[uploadBy as keyof typeof badges];
    return (
      <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold text-white ${badge.color}`}>
        {badge.text}
      </span>
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-600">
            <Clock className="w-3 h-3" />待审核
          </span>
        );
      case "approved":
        return (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-green-50 text-green-600">
            <CheckCircle className="w-3 h-3" />已通过
          </span>
        );
      case "rejected":
        return (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-50 text-red-600">
            <XCircle className="w-3 h-3" />已驳回
          </span>
        );
      default: return null;
    }
  };

  // 批量操作
  const toggleSelectAll = () => {
    if (selectedIds.length === filteredMaterials.length && filteredMaterials.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredMaterials.map(m => m.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleBatchApprove = () => {
    setChannelMaterials(prev =>
      prev.map(m => selectedIds.includes(m.id) ? { ...m, status: "approved" as const } : m)
    );
    toast.success(`已批量通过 ${selectedIds.length} 个素材`);
    setSelectedIds([]);
    setBatchMode(false);
  };

  const handleBatchReject = () => {
    const note = prompt("请输入批量驳回原因：");
    if (note) {
      setChannelMaterials(prev =>
        prev.map(m =>
          selectedIds.includes(m.id) ? { ...m, status: "rejected" as const, reviewNote: note } : m
        )
      );
      toast.error(`已批量驳回 ${selectedIds.length} 个素材`);
      setSelectedIds([]);
      setBatchMode(false);
    }
  };

  const handleBatchDelete = () => {
    if (confirm(`确定要删除选中的 ${selectedIds.length} 个素材吗？`)) {
      setChannelMaterials(prev => prev.filter(m => !selectedIds.includes(m.id)));
      toast.success(`已删除 ${selectedIds.length} 个素材`);
      setSelectedIds([]);
      setBatchMode(false);
    }
  };

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30 px-4 pt-3 pb-6">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* 顶部栏 */}
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-7 h-7 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-all">
              <ChevronLeft className="w-4 h-4 text-black" />
            </button>
            <div className="flex-1 flex items-center gap-2">
              <img src={productImage} alt={productName} className="w-10 h-10 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <h2 className="text-[13px] font-black text-black truncate">{productName}</h2>
                <p className="text-[9px] text-black/60">营销素材管理</p>
              </div>
            </div>
            {activeTab === "channel" && (
              <button
                onClick={() => {
                  setBatchMode(!batchMode);
                  setSelectedIds([]);
                }}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 ${
                  batchMode ? "bg-red-500 text-white" : "bg-black/10 text-black hover:bg-black/20"
                }`}
              >
                {batchMode ? <><X className="w-3 h-3" />取消</> : <><CheckSquare className="w-3 h-3" />批量</>}
              </button>
            )}
            {!batchMode && (
              <button
                onClick={() => setShowUploadModal(true)}
                className="px-3 py-1.5 rounded-lg bg-black text-[#CCFF00] text-[10px] font-bold hover:bg-gray-900 transition-all flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />上传
              </button>
            )}
          </div>

          {/* 批量操作栏 */}
          {batchMode && selectedIds.length > 0 && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-black/10 rounded-[14px] p-2 flex items-center justify-between">
              <div className="text-[10px] font-bold text-black">已选择 {selectedIds.length} 项</div>
              <div className="flex gap-1.5">
                {activeTab === "review" && (
                  <>
                    <button onClick={handleBatchApprove} className="px-2.5 py-1 rounded-lg bg-green-500 text-white text-[9px] font-bold hover:bg-green-600 flex items-center gap-1">
                      <Check className="w-3 h-3" />通过
                    </button>
                    <button onClick={handleBatchReject} className="px-2.5 py-1 rounded-lg bg-red-500 text-white text-[9px] font-bold hover:bg-red-600 flex items-center gap-1">
                      <X className="w-3 h-3" />驳回
                    </button>
                  </>
                )}
                <button onClick={handleBatchDelete} className="px-2.5 py-1 rounded-lg bg-gray-700 text-white text-[9px] font-bold hover:bg-gray-800 flex items-center gap-1">
                  <Trash2 className="w-3 h-3" />删除
                </button>
              </div>
            </motion.div>
          )}

          {/* Tab切换 */}
          <div className="flex bg-black/10 p-1 rounded-[14px]">
            <button onClick={() => setActiveTab("basic")} className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${activeTab === "basic" ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/40 hover:text-black/60"}`}>
              基础资料
            </button>
            <button onClick={() => setActiveTab("channel")} className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative ${activeTab === "channel" ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/40 hover:text-black/60"}`}>
              渠道素材
              {pendingMaterials.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[8px] font-black flex items-center justify-center">
                  {pendingMaterials.length}
                </span>
              )}
            </button>
            <button onClick={() => setActiveTab("review")} className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${activeTab === "review" ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/40 hover:text-black/60"}`}>
              审核记录
            </button>
          </div>

          {/* 搜索和筛选 */}
          {activeTab === "channel" && (
            <div className="bg-black/10 p-2 rounded-[14px] flex items-center gap-2">
              {batchMode && (
                <button onClick={toggleSelectAll} className={`h-7 w-7 rounded-[8px] flex items-center justify-center shadow-sm transition-all shrink-0 ${
                  selectedIds.length === filteredMaterials.length && filteredMaterials.length > 0 ? "bg-black text-[#CCFF00]" : "bg-white text-gray-700"
                }`}>
                  {selectedIds.length === filteredMaterials.length && filteredMaterials.length > 0 ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
                </button>
              )}
              <div className="flex-1 bg-white rounded-[8px] h-7 flex items-center shadow-sm px-3">
                <Search className="w-2.5 h-2.5 text-gray-400 mr-1.5 shrink-0" />
                <input
                  type="text"
                  placeholder="搜索素材..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="text-gray-300 hover:text-gray-500 ml-1 text-[10px] shrink-0">✕</button>
                )}
              </div>
              <button className={`h-7 w-7 rounded-[8px] flex items-center justify-center shadow-sm transition-all shrink-0 ${
                selectedChannel !== "all" || selectedCategory !== "all" ? "bg-black text-[#CCFF00]" : "bg-white text-gray-700 hover:text-black"
              }`}>
                <Filter className="w-2.5 h-2.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* 基础资料Tab */}
        {activeTab === "basic" && (
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-3 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[12px] font-black text-black">商品主图</h3>
                <button className="text-[9px] font-bold text-gray-500 hover:text-black flex items-center gap-1">
                  <Edit3 className="w-3 h-3" />修改
                </button>
              </div>
              <img src={basicMaterials.mainImage} alt="主图" className="w-full h-48 object-cover rounded-lg" />
            </div>
            <div className="bg-white rounded-xl p-3 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[12px] font-black text-black">商品轮播图</h3>
                <button className="text-[9px] font-bold text-gray-500 hover:text-black flex items-center gap-1">
                  <Plus className="w-3 h-3" />添加
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {basicMaterials.images.map((img, idx) => (
                  <div key={idx} className="relative group">
                    <img src={img} alt={`轮播图${idx + 1}`} className="w-full h-24 object-cover rounded-lg" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                      <button className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center">
                        <Edit3 className="w-3 h-3" />
                      </button>
                      <button className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 渠道素材Tab */}
        {activeTab === "channel" && (
          <div className="space-y-3">
            <div className="flex gap-1.5 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
              {channels.map((channel) => (
                <button key={channel.id} onClick={() => setSelectedChannel(channel.id)} className={`shrink-0 px-3 py-1.5 rounded-full text-[9px] font-bold transition-all whitespace-nowrap ${selectedChannel === channel.id ? "bg-black text-[#CCFF00]" : "bg-white text-gray-600 hover:bg-gray-100"}`}>
                  {channel.icon} {channel.name}
                </button>
              ))}
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
              {categories.map((cat) => (
                <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} className={`shrink-0 px-2.5 py-1 rounded-full text-[9px] font-bold transition-all whitespace-nowrap flex items-center gap-1 ${selectedCategory === cat.id ? "bg-black text-[#CCFF00]" : "bg-black/10 text-black/60 hover:bg-black/20"}`}>
                  {cat.icon}{cat.name}
                </button>
              ))}
            </div>
            {filteredMaterials.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center">
                <div className="text-gray-400 text-[11px] font-medium">暂无素材</div>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredMaterials.map((material) => (
                  <motion.div key={material.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-3 shadow-sm">
                    <div className="flex items-start gap-3">
                      {batchMode && (
                        <button onClick={() => toggleSelect(material.id)} className="shrink-0 mt-1">
                          {selectedIds.includes(material.id) ? <CheckSquare className="w-5 h-5 text-black" /> : <Square className="w-5 h-5 text-gray-300" />}
                        </button>
                      )}
                      <div
                        className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer hover:ring-2 hover:ring-[#CCFF00] transition-all"
                        onClick={() => {
                          if (material.type === "image" && material.url) {
                            setPreviewImage(material.url);
                            setShowImagePreview(true);
                          } else if (material.type === "video" && material.url) {
                            setPlayingVideo(material.url);
                            setShowVideoPlayer(true);
                          }
                        }}
                      >
                        {material.type === "image" && material.thumbnail ? (
                          <img src={material.thumbnail} alt={material.title} className="w-full h-full object-cover" />
                        ) : material.type === "video" && material.thumbnail ? (
                          <div className="relative w-full h-full">
                            <img src={material.thumbnail} alt={material.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                              <Play className="w-6 h-6 text-white" />
                            </div>
                          </div>
                        ) : (
                          <div className="text-gray-400">{getMaterialIcon(material.type)}</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="text-[11px] font-bold text-black leading-tight flex-1">{material.title}</h4>
                          {getStatusBadge(material.status)}
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                          {getUploaderBadge(material.uploadBy)}
                          <span className="text-[8px] text-gray-500">{material.uploaderName}</span>
                          <span className="text-[8px] text-gray-400">•</span>
                          <span className="text-[8px] text-gray-400">{material.uploadTime}</span>
                        </div>
                        {material.tags && (
                          <div className="flex gap-1 flex-wrap mb-2">
                            {material.tags.map((tag, idx) => (
                              <span key={idx} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-[8px] font-bold">#{tag}</span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center gap-3 text-[8px] text-gray-500">
                          <span className="flex items-center gap-0.5"><Eye className="w-3 h-3" />{material.views}</span>
                          <span className="flex items-center gap-0.5"><Download className="w-3 h-3" />{material.downloads}</span>
                        </div>
                        {material.status === "rejected" && material.reviewNote && (
                          <div className="mt-2 bg-red-50 border border-red-200 rounded-lg p-2">
                            <p className="text-[9px] text-red-600">
                              <AlertCircle className="w-3 h-3 inline mr-1" />{material.reviewNote}
                            </p>
                          </div>
                        )}
                      </div>
                      {!batchMode && (
                        <div className="flex flex-col gap-1">
                          <button onClick={() => toast.success("素材已下载")} className="w-7 h-7 rounded-lg bg-gray-100 text-gray-700 flex items-center justify-center hover:bg-gray-200">
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => toast.success("分享链接已复制")} className="w-7 h-7 rounded-lg bg-gray-100 text-gray-700 flex items-center justify-center hover:bg-gray-200">
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 审核记录Tab */}
        {activeTab === "review" && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-amber-50 rounded-xl p-3 border border-amber-200">
                <div className="text-[9px] text-amber-600 font-bold mb-1">待审核</div>
                <div className="text-[18px] font-black text-amber-700">{pendingMaterials.length}</div>
              </div>
              <div className="bg-green-50 rounded-xl p-3 border border-green-200">
                <div className="text-[9px] text-green-600 font-bold mb-1">已通过</div>
                <div className="text-[18px] font-black text-green-700">{approvedMaterials.length}</div>
              </div>
              <div className="bg-red-50 rounded-xl p-3 border border-red-200">
                <div className="text-[9px] text-red-600 font-bold mb-1">已驳回</div>
                <div className="text-[18px] font-black text-red-700">{rejectedMaterials.length}</div>
              </div>
            </div>
            <div className="space-y-2">
              {channelMaterials.sort((a, b) => new Date(b.uploadTime).getTime() - new Date(a.uploadTime).getTime()).map((material) => (
                <div key={material.id} className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex items-start gap-3">
                    {batchMode && (
                      <button onClick={() => toggleSelect(material.id)} className="shrink-0 mt-1">
                        {selectedIds.includes(material.id) ? <CheckSquare className="w-5 h-5 text-black" /> : <Square className="w-5 h-5 text-gray-300" />}
                      </button>
                    )}
                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                      {getMaterialIcon(material.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="text-[11px] font-bold text-black truncate">{material.title}</h4>
                        {getStatusBadge(material.status)}
                      </div>
                      <div className="flex items-center gap-1.5 mb-1">
                        {getUploaderBadge(material.uploadBy)}
                        <span className="text-[8px] text-gray-500">{material.uploaderName}</span>
                      </div>
                      <p className="text-[8px] text-gray-400">{material.uploadTime}</p>
                      {material.status === "rejected" && material.reviewNote && (
                        <div className="mt-2 bg-red-50 border border-red-200 rounded-lg p-2">
                          <p className="text-[9px] text-red-600">{material.reviewNote}</p>
                        </div>
                      )}
                    </div>
                    {material.status === "pending" && !batchMode && (
                      <div className="flex gap-1">
                        <button onClick={() => {
                          setChannelMaterials(prev => prev.map(m => m.id === material.id ? { ...m, status: "approved" as const } : m));
                          toast.success("审核通过");
                        }} className="w-7 h-7 rounded-lg bg-green-500 text-white flex items-center justify-center hover:bg-green-600">
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => {
                          const note = prompt("请输入驳回原因：");
                          if (note) {
                            setChannelMaterials(prev => prev.map(m => m.id === material.id ? { ...m, status: "rejected" as const, reviewNote: note } : m));
                            toast.error("已驳回");
                          }
                        }} className="w-7 h-7 rounded-lg bg-red-500 text-white flex items-center justify-center hover:bg-red-600">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 大图预览 */}
      <AnimatePresence>
        {showImagePreview && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowImagePreview(false)} className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} className="relative max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setShowImagePreview(false)} className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">
                <X className="w-5 h-5" />
              </button>
              <img src={previewImage} alt="预览" className="max-w-full max-h-[80vh] rounded-xl object-contain" />
              <div className="mt-4 flex justify-center gap-2">
                <button onClick={() => toast.success("图片已下载")} className="px-4 py-2 rounded-lg bg-[#CCFF00] text-black text-[11px] font-bold hover:bg-[#b8e600] flex items-center gap-1.5">
                  <Download className="w-4 h-4" />下载原图
                </button>
                <button onClick={() => toast.success("分享链接已复制")} className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold flex items-center gap-1.5">
                  <Share2 className="w-4 h-4" />分享
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 视频播放器 */}
      <AnimatePresence>
        {showVideoPlayer && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowVideoPlayer(false)} className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setShowVideoPlayer(false)} className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white z-10">
                <X className="w-5 h-5" />
              </button>
              <video src={playingVideo} controls autoPlay className="w-full rounded-xl" style={{ maxHeight: "80vh" }}>您的浏览器不支持视频播放</video>
              <div className="mt-4 flex justify-center gap-2">
                <button onClick={() => toast.success("视频已下载")} className="px-4 py-2 rounded-lg bg-[#CCFF00] text-black text-[11px] font-bold hover:bg-[#b8e600] flex items-center gap-1.5">
                  <Download className="w-4 h-4" />下载视频
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 上传弹窗 */}
      <AnimatePresence>
        {showUploadModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowUploadModal(false)} className="fixed inset-0 bg-black/50 z-40" />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-50 p-4 shadow-2xl max-h-[80vh] overflow-y-auto">
              <div className="text-[15px] font-black text-black mb-4">上传营销素材</div>
              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-1 block">素材类型</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: "image", name: "图片", icon: <ImageIcon className="w-4 h-4" /> },
                      { id: "video", name: "视频", icon: <Video className="w-4 h-4" /> },
                      { id: "document", name: "文档", icon: <FileText className="w-4 h-4" /> },
                      { id: "text", name: "文案", icon: <MessageSquare className="w-4 h-4" /> },
                    ].map((type) => (
                      <button key={type.id} className="py-2.5 rounded-lg bg-gray-100 hover:bg-black hover:text-[#CCFF00] transition-all flex flex-col items-center gap-1">
                        {type.icon}
                        <span className="text-[9px] font-bold">{type.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-1 block">选择渠道</label>
                  <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-[11px] font-medium">
                    {channels.map((ch) => (
                      <option key={ch.id} value={ch.id}>{ch.icon} {ch.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-1 block">素材分类</label>
                  <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-[11px] font-medium">
                    {categories.filter(c => c.id !== "all").map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-1 block">素材标题</label>
                  <input type="text" placeholder="请输入素材标题" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-[11px] font-medium" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-1 block">上传文件</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#CCFF00] transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-[10px] text-gray-500">点击或拖拽文件到此处上传</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <button onClick={() => setShowUploadModal(false)} className="flex-1 py-2.5 rounded-lg bg-gray-100 text-gray-700 text-[11px] font-bold hover:bg-gray-200">取消</button>
                  <button onClick={() => {
                    toast.success("素材已提交审核");
                    setShowUploadModal(false);
                  }} className="flex-1 py-2.5 rounded-lg bg-[#CCFF00] text-black text-[11px] font-bold hover:bg-[#b8e600]">提交审核</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
