import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Users, 
  Store, 
  Image as ImageIcon, 
  Link2, 
  QrCode, 
  Copy, 
  Download, 
  ChevronRight, 
  TrendingUp, 
  DollarSign,
  FileText,
  Video,
  MessageSquare,
  Package,
  Check,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ProductShareDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    sourceOriginalPrice: number;
    officialChannels: string[];
  };
}

export function ProductShareDialog({ open, onClose, product }: ProductShareDialogProps) {
  // 分享对象类型 - 默认选中客户
  const [audienceType, setAudienceType] = useState<'agent' | 'customer' | null>(null);
  
  // 客户分享时选择的项目
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  
  // 生成的内容
  const [generatedContent, setGeneratedContent] = useState<{
    agentLink?: string;
    customerLink?: string;
    agentCopywriting?: string;
    customerCopywriting?: string;
  }>({});
  
  const [showQRCode, setShowQRCode] = useState(false);

  // 监听弹窗打开，自动选中"分享给客户"
  useEffect(() => {
    if (open) {
      setAudienceType('customer');
      setSelectedProject(null);
      setGeneratedContent({});
      setShowQRCode(false);
    } else {
      // 关闭时重置所有状态
      setAudienceType(null);
      setSelectedProject(null);
      setGeneratedContent({});
      setShowQRCode(false);
    }
  }, [open]);

  // 收单渠道配置
  const channelConfig: Record<string, { name: string; brandColor: string; shortName: string; logo: string }> = {
    'wechat_video': { 
      name: '视频号小店', 
      brandColor: '#07C160', 
      shortName: '视',
      logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop'
    },
    'douyin': { 
      name: '抖音小店', 
      brandColor: '#000000', 
      shortName: '抖',
      logo: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=100&h=100&fit=crop'
    },
    'pinduoduo': { 
      name: '拼多多', 
      brandColor: '#E02E24', 
      shortName: '拼',
      logo: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=100&h=100&fit=crop'
    },
    'taobao': { 
      name: '淘宝', 
      brandColor: '#FF6A00', 
      shortName: '淘',
      logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=100&h=100&fit=crop'
    },
    'xiaohongshu': { 
      name: '小红书', 
      brandColor: '#FF2442', 
      shortName: '红',
      logo: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=100&h=100&fit=crop'
    },
    'platform_miniapp': { 
      name: '平台小程序', 
      brandColor: '#CCFF00', 
      shortName: '平',
      logo: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=100&h=100&fit=crop'
    },
    'amazon': { 
      name: '亚马逊', 
      brandColor: '#FF9900', 
      shortName: 'A',
      logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=100&h=100&fit=crop'
    },
    'aliexpress': { 
      name: '速卖通', 
      brandColor: '#E62E04', 
      shortName: '速',
      logo: 'https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=100&h=100&fit=crop'
    },
  };

  // 根据商品的实际收单渠道生成项目列表
  const projectMiniapps = product.officialChannels
    .filter(channelId => channelConfig[channelId])
    .map((channelId, index) => {
      const channel = channelConfig[channelId];
      const isEvenIndex = index % 2 === 0;
      const baseProfit = 75 + (index * 15);
      const baseMember = 800 + (index * 500);
      
      return {
        id: `project-${channelId}`,
        name: `${channel.name}项目`,
        logo: channel.logo,
        joined: isEvenIndex,
        estimatedProfit: baseProfit,
        retailPrice: product.sourceOriginalPrice * (1.7 + index * 0.1),
        members: baseMember,
        channelId: channelId,
        channelColor: channel.brandColor,
      };
    });

  // 渠道商分享形式配置
  const agentShareFormats = [
    {
      id: 'agent-link',
      title: '分享链接',
      desc: '复制进货链接',
      icon: Link2,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 'agent-poster',
      title: '分享海报',
      desc: '生成进货海报',
      icon: ImageIcon,
      gradient: 'from-orange-500 to-red-500',
    },
    {
      id: 'agent-material',
      title: '素材包',
      desc: '图+文案+视频',
      icon: Package,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      id: 'agent-script',
      title: '话术模板',
      desc: '推荐话术',
      icon: MessageSquare,
      gradient: 'from-blue-500 to-indigo-500',
    },
  ];

  // 客户分享形式配置
  const customerShareFormats = [
    {
      id: 'customer-link',
      title: '商品链接',
      desc: '小程序链接',
      icon: Link2,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 'customer-poster',
      title: '营销海报',
      desc: '精美海报',
      icon: ImageIcon,
      gradient: 'from-orange-500 to-red-500',
    },
    {
      id: 'customer-video',
      title: '短视频',
      desc: '推广视频',
      icon: Video,
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      id: 'customer-copywriting',
      title: '推广文案',
      desc: '营销文案',
      icon: FileText,
      gradient: 'from-blue-500 to-cyan-500',
    },
  ];

  // 选择分享对象
  const handleSelectAudience = (type: 'agent' | 'customer') => {
    if (audienceType === type) {
      // 点击已选中的，取消选择
      setAudienceType(null);
      setSelectedProject(null);
      setGeneratedContent({});
      setShowQRCode(false);
    } else {
      setAudienceType(type);
      setSelectedProject(null);
      setShowQRCode(false);
      
      // 自动生成渠道商分享内容
      if (type === 'agent') {
        const agentLink = `https://b2b.platform.com/share/agent/${product.id}?ref=YOUR_AGENT_ID`;
        const agentCopywriting = `🔥【爆款推荐】${product.name}\n\n💰 进货价：¥${product.sourceOriginalPrice}\n📦 现货充足，质量保证\n🚀 多渠道销售，利润可观\n\n👉 立即进货：${agentLink}`;
        
        setGeneratedContent({
          agentLink,
          agentCopywriting,
        });
      } else {
        setGeneratedContent({});
      }
    }
  };

  // 选择项目
  const handleSelectProject = (projectId: string) => {
    const project = projectMiniapps.find(p => p.id === projectId);
    if (project && project.joined) {
      setSelectedProject(projectId);
      
      // 自动生成客户分享内容
      const customerLink = `https://miniapp.platform.com/product/${product.id}?project=${projectId}`;
      const retailPrice = project.retailPrice.toFixed(2);
      const customerCopywriting = `✨【限时特惠】${product.name}\n\n💖 原价：¥${retailPrice}\n🎁 现在下单立享优惠\n📦 包邮到家，品质保证\n\n👆 点击链接立即购买：${customerLink}`;
      
      setGeneratedContent({
        customerLink,
        customerCopywriting,
      });
    } else {
      toast.info('请先加入该项目');
    }
  };

  // 选择分享形式
  const handleSelectShareFormat = (formatId: string) => {
    setShowQRCode(false);
    
    // 生成对应内容
    generateShareContent(formatId);
  };

  // 生成分享内容
  const generateShareContent = (formatId: string) => {
    let link = '';
    let copywriting = '';
    
    if (audienceType === 'agent') {
      link = `https://b2b.platform.com/share/agent/${product.id}?ref=YOUR_AGENT_ID`;
      
      if (formatId === 'agent-script') {
        copywriting = `🔥【爆款推荐】${product.name}\n\n💰 进货价：¥${product.sourceOriginalPrice}\n📦 现货充足，质量保证\n🚀 多渠道销售，利润可观\n\n👉 立即进货：${link}`;
      }
    } else if (audienceType === 'customer' && selectedProject) {
      const project = projectMiniapps.find(p => p.id === selectedProject);
      link = `https://miniapp.platform.com/product/${product.id}?project=${selectedProject}`;
      
      if (formatId === 'customer-copywriting' && project) {
        const retailPrice = project.retailPrice.toFixed(2);
        copywriting = `✨【限时特惠】${product.name}\n\n💖 原价：¥${retailPrice}\n🎁 现在下单立享优惠\n📦 包邮到家，品质保证\n\n👆 点击链接立即购买：${link}`;
      }
    }
    
    setGeneratedContent({
      agentLink: audienceType === 'agent' ? link : undefined,
      customerLink: audienceType === 'customer' ? link : undefined,
      agentCopywriting: audienceType === 'agent' ? copywriting : undefined,
      customerCopywriting: audienceType === 'customer' ? copywriting : undefined,
    });
  };

  // 复制链接
  const handleCopyLink = () => {
    const link = audienceType === 'agent' ? generatedContent.agentLink : generatedContent.customerLink;
    if (link) {
      navigator.clipboard.writeText(link);
      toast.success('链接已复制到剪贴板');
    }
  };

  // 复制文案
  const handleCopyCopywriting = () => {
    const copywriting = audienceType === 'agent' ? generatedContent.agentCopywriting : generatedContent.customerCopywriting;
    if (copywriting) {
      navigator.clipboard.writeText(copywriting);
      toast.success('文案已复制到剪贴板');
    }
  };

  // 生成二维码
  const handleGenerateQRCode = () => {
    setShowQRCode(!showQRCode);
    if (!showQRCode) {
      toast.success('二维码已生成');
    }
  };

  // 下载海报
  const handleDownloadPoster = () => {
    toast.success('海报生成中，请稍候...');
  };

  // 分享到微信
  const handleShareToWechat = () => {
    toast.success('正在调用微信分享...');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gradient-to-br from-black/80 via-gray-900/90 to-black/80 backdrop-blur-md z-[100]"
            onClick={onClose}
          >
            {/* 暗黑赛博朋克背景动画 */}
            <div className="absolute inset-0 overflow-hidden opacity-30">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#CCFF00]/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
          </motion.div>

          {/* Dialog - 从底部滑上来 */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-[101] mx-auto overflow-hidden"
            style={{ maxHeight: '90vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 玻璃态容器 */}
            <div className="relative bg-black/40 backdrop-blur-xl rounded-t-3xl border-t border-x border-[#CCFF00]/30 shadow-2xl shadow-[#CCFF00]/20 overflow-hidden">
              {/* 霓虹发光边框效果 */}
              <div className="absolute inset-0 rounded-t-3xl border-2 border-[#CCFF00]/50 blur-sm" />
              
              {/* Header */}
              <div className="relative bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-sm px-5 py-4 border-b border-[#CCFF00]/30">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-black text-[#CCFF00] tracking-wide">分享商品</h3>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">选择分享方式</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-red-500/20 flex items-center justify-center transition-all active:scale-95 border border-white/20 hover:border-red-500/50"
                  >
                    <X className="w-5 h-5 text-gray-300 hover:text-red-400" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="overflow-y-auto p-5" style={{ maxHeight: 'calc(85vh - 80px)' }}>
                <div className="space-y-4">
                  {/* Product Info */}
                  <div className="relative bg-gradient-to-br from-white/5 to-white/10 rounded-2xl p-3 border border-white/20 backdrop-blur-sm overflow-hidden">
                    {/* 霓虹光晕 */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#CCFF00]/20 rounded-full blur-2xl" />
                    
                    <div className="relative flex items-center gap-3">
                      <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-[#CCFF00]/50 shrink-0 shadow-lg shadow-[#CCFF00]/30">
                        <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm text-white line-clamp-2 leading-tight mb-1">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400">进货价</span>
                          <span className="font-black text-[#CCFF00] text-base">¥{product.sourceOriginalPrice}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 分享对象选择 - 横向布局 */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-gray-400 px-1">选择分享对象</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {/* 分享给渠道商 */}
                      <button
                        onClick={() => handleSelectAudience('agent')}
                        className={`relative p-2.5 rounded-xl border-2 transition-all ${
                          audienceType === 'agent'
                            ? 'border-[#CCFF00] bg-gradient-to-br from-[#CCFF00]/10 to-[#CCFF00]/5 shadow-lg shadow-[#CCFF00]/30'
                            : 'border-white/20 bg-gradient-to-br from-white/5 to-white/10 hover:border-white/40'
                        } backdrop-blur-sm active:scale-95`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shrink-0 shadow-lg">
                            <Users className="w-4 h-4 text-white" />
                          </div>
                          <div className="font-bold text-sm text-white text-left">分享给渠道商</div>
                          {audienceType === 'agent' && (
                            <div className="ml-auto w-4 h-4 rounded-full bg-[#CCFF00] flex items-center justify-center shadow-lg shadow-[#CCFF00]/50">
                              <Check className="w-2.5 h-2.5 text-black" />
                            </div>
                          )}
                        </div>
                      </button>

                      {/* 分享给客户 */}
                      <button
                        onClick={() => handleSelectAudience('customer')}
                        className={`relative p-2.5 rounded-xl border-2 transition-all ${
                          audienceType === 'customer'
                            ? 'border-[#CCFF00] bg-gradient-to-br from-[#CCFF00]/10 to-[#CCFF00]/5 shadow-lg shadow-[#CCFF00]/30'
                            : 'border-white/20 bg-gradient-to-br from-white/5 to-white/10 hover:border-white/40'
                        } backdrop-blur-sm active:scale-95`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#CCFF00] to-[#a8d600] flex items-center justify-center shrink-0 shadow-lg">
                            <Store className="w-4 h-4 text-black" />
                          </div>
                          <div className="font-bold text-sm text-white text-left">分享给客户</div>
                          {audienceType === 'customer' && (
                            <div className="ml-auto w-4 h-4 rounded-full bg-[#CCFF00] flex items-center justify-center shadow-lg shadow-[#CCFF00]/50">
                              <Check className="w-2.5 h-2.5 text-black" />
                            </div>
                          )}
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* 渠道商分享 - 分享内容直接展示 */}
                  <AnimatePresence>
                    {audienceType === 'agent' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-2 overflow-hidden"
                      >
                        <div className="flex items-center gap-2">
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CCFF00]/30 to-transparent" />
                          <span className="text-xs font-bold text-gray-400 px-2">渠道商分享内容</span>
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CCFF00]/30 to-transparent" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* 客户分享 - 先选择项目 */}
                  <AnimatePresence>
                    {audienceType === 'customer' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-3 overflow-hidden"
                      >
                        <div className="flex items-center gap-2">
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CCFF00]/30 to-transparent" />
                          <span className="text-xs font-bold text-gray-400 px-2">选择项目小程序 ({projectMiniapps.length})</span>
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CCFF00]/30 to-transparent" />
                        </div>

                        {projectMiniapps.map((project) => {
                          const isSelected = selectedProject === project.id;
                          const profitMargin = Math.round(((project.retailPrice - product.sourceOriginalPrice) / project.retailPrice) * 100);
                          
                          return (
                            <button
                              key={project.id}
                              onClick={() => {
                                if (project.joined) {
                                  handleSelectProject(project.id);
                                } else {
                                  toast.info(`请先加入 ${project.name}`);
                                }
                              }}
                              className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                                isSelected
                                  ? 'border-[#CCFF00] bg-gradient-to-br from-[#CCFF00]/10 to-[#CCFF00]/5 shadow-lg shadow-[#CCFF00]/30'
                                  : project.joined
                                  ? 'border-white/20 bg-gradient-to-br from-white/5 to-white/10 hover:border-white/40'
                                  : 'border-dashed border-white/10 bg-white/5 opacity-60'
                              } backdrop-blur-sm active:scale-95`}
                            >
                              <div className="flex items-start gap-3">
                                {/* Project Logo */}
                                <div className="w-12 h-12 rounded-lg overflow-hidden border-2 border-white/30 shrink-0 shadow-lg">
                                  <ImageWithFallback 
                                    src={project.logo} 
                                    alt={project.name} 
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                
                                {/* Project Info */}
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2 mb-1.5">
                                    <h5 className="font-bold text-sm text-white leading-tight line-clamp-1">
                                      {project.name}
                                    </h5>
                                    {project.joined ? (
                                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#CCFF00] text-black font-bold shrink-0">
                                        已加入✓
                                      </span>
                                    ) : (
                                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/10 text-gray-400 font-bold shrink-0">
                                        未加入
                                      </span>
                                    )}
                                  </div>
                                  
                                  {/* Stats Row */}
                                  <div className="flex items-center gap-3 mb-2">
                                    <div className="flex items-center gap-1">
                                      <Users className="w-3 h-3 text-gray-400" />
                                      <span className="text-[10px] text-gray-400">{project.members}人</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <TrendingUp className="w-3 h-3 text-green-400" />
                                      <span className="text-[10px] text-gray-400">{profitMargin}%毛利</span>
                                    </div>
                                  </div>
                                  
                                  {/* Profit Display */}
                                  <div className="flex items-center justify-between bg-gradient-to-r from-green-500/10 to-transparent rounded-lg px-2 py-1.5 border border-green-500/30">
                                    <div className="flex items-center gap-1.5">
                                      <DollarSign className="w-3.5 h-3.5 text-green-400" />
                                      <span className="text-[10px] text-gray-300">预估收益</span>
                                    </div>
                                    <div className="flex items-baseline gap-1">
                                      <span className="text-sm font-black text-[#CCFF00]">¥{project.estimatedProfit}</span>
                                      <span className="text-[9px] text-gray-500">/单</span>
                                    </div>
                                  </div>
                                  
                                  {/* Action for unjoined projects */}
                                  {!project.joined && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toast.success(`正在跳转到 ${project.name} 申请页面...`);
                                      }}
                                      className="mt-2 w-full h-7 flex items-center justify-center gap-1 bg-white/10 border border-white/20 rounded-lg text-xs font-bold text-gray-300 hover:bg-white/20 hover:border-[#CCFF00]/50 hover:text-[#CCFF00] transition-all"
                                    >
                                      <ChevronRight className="w-3 h-3" />
                                      去加入项目
                                    </button>
                                  )}
                                </div>
                              </div>
                            </button>
                          );
                        })}

                        {/* 客户分享形式选择 - 选择项目后显示 */}
                        <AnimatePresence>
                          {selectedProject && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="space-y-2 overflow-hidden"
                            >
                              <div className="flex items-center gap-2 mt-1">
                                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CCFF00]/30 to-transparent" />
                                <span className="text-xs font-bold text-gray-400 px-2">客户分享内容</span>
                                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CCFF00]/30 to-transparent" />
                              </div>

                              {/* Tab 横向布局 */}
                              <div className="flex gap-1 overflow-x-auto scrollbar-hide">
                                {customerShareFormats.map((format) => {
                                  const Icon = format.icon;
                                  const isSelected = format.id === 'customer-link' || format.id === 'customer-poster' || format.id === 'customer-video' || format.id === 'customer-copywriting';
                                  
                                  return (
                                    <button
                                      key={format.id}
                                      onClick={() => handleSelectShareFormat(format.id)}
                                      className={`relative flex-1 min-w-0 px-2 py-2.5 rounded-lg transition-all ${
                                        isSelected
                                          ? 'bg-gradient-to-br from-[#CCFF00]/15 to-[#CCFF00]/5'
                                          : 'bg-gradient-to-br from-white/5 to-white/10 hover:from-white/10 hover:to-white/15'
                                      } backdrop-blur-sm active:scale-95`}
                                    >
                                      <div className="flex flex-col items-center gap-1.5">
                                        <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${format.gradient} flex items-center justify-center shadow-md`}>
                                          <Icon className="w-3.5 h-3.5 text-white" />
                                        </div>
                                        <div className={`font-bold text-[10px] transition-colors ${
                                          isSelected ? 'text-[#CCFF00]' : 'text-gray-300'
                                        }`}>
                                          {format.title}
                                        </div>
                                      </div>
                                      {/* 底部激活线 */}
                                      {isSelected && (
                                        <motion.div
                                          layoutId="customer-tab-indicator"
                                          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent rounded-full shadow-lg shadow-[#CCFF00]/50"
                                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* 生成的分享内容 */}
                  <AnimatePresence>
                    {((audienceType === 'agent') || (audienceType === 'customer' && selectedProject)) && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-3 overflow-hidden"
                      >
                        <div className="flex items-center gap-2">
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CCFF00]/30 to-transparent" />
                          <span className="text-xs font-bold text-gray-400 px-2">分享内容</span>
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CCFF00]/30 to-transparent" />
                        </div>

                        {/* 链接分享 */}
                        {audienceType && generatedContent[`${audienceType}Link`] && (
                          <div className="relative bg-gradient-to-br from-white/5 to-white/10 rounded-xl p-3 border border-white/20 backdrop-blur-sm overflow-hidden">
                            <div className="absolute -top-10 -right-10 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl" />
                            
                            <div className="relative space-y-2">
                              <div className="flex items-center gap-2 mb-2">
                                <Link2 className="w-4 h-4 text-[#CCFF00]" />
                                <span className="text-xs font-bold text-gray-300">分享链接</span>
                              </div>
                              <div className="bg-black/40 rounded-lg p-2 border border-white/10 font-mono text-[10px] text-gray-300 break-all">
                                {generatedContent[`${audienceType}Link`]}
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  onClick={handleCopyLink}
                                  className="h-9 flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#CCFF00] to-[#a8d600] text-black rounded-lg font-bold text-xs hover:shadow-lg hover:shadow-[#CCFF00]/50 active:scale-95 transition-all"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                  复制链接
                                </button>
                                <button
                                  onClick={handleGenerateQRCode}
                                  className="h-9 flex items-center justify-center gap-1.5 bg-white/10 border border-white/20 text-gray-300 rounded-lg font-bold text-xs hover:bg-white/20 hover:border-[#CCFF00]/50 hover:text-[#CCFF00] active:scale-95 transition-all"
                                >
                                  <QrCode className="w-3.5 h-3.5" />
                                  二维码
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 二维码显示 */}
                        <AnimatePresence>
                          {showQRCode && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="relative bg-gradient-to-br from-white/5 to-white/10 rounded-xl p-4 border-2 border-[#CCFF00]/50 backdrop-blur-sm shadow-lg shadow-[#CCFF00]/20 overflow-hidden"
                            >
                              <div className="flex flex-col items-center gap-3">
                                <div className="w-48 h-48 bg-white rounded-xl border-4 border-dashed border-[#CCFF00]/30 flex items-center justify-center shadow-lg">
                                  <div className="text-center">
                                    <QrCode className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                                    <span className="text-xs text-gray-500 font-medium">二维码预览</span>
                                  </div>
                                </div>
                                <button
                                  onClick={handleDownloadPoster}
                                  className="w-full h-10 flex items-center justify-center gap-2 bg-gradient-to-r from-[#CCFF00] to-[#a8d600] text-black rounded-lg font-bold text-sm shadow-lg shadow-[#CCFF00]/30 hover:shadow-[#CCFF00]/50 active:scale-95 transition-all"
                                >
                                  <Download className="w-4 h-4" />
                                  下载二维码
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* 海报分享 */}
                        {audienceType && generatedContent[`${audienceType}Link`] && (
                          <button
                            onClick={handleDownloadPoster}
                            className="w-full h-10 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-orange-500/50 active:scale-95 transition-all"
                          >
                            <ImageIcon className="w-4 h-4" />
                            生成分享海报
                          </button>
                        )}

                        {/* 文案/话术 */}
                        {audienceType && generatedContent[`${audienceType}Copywriting`] && (
                          <div className="relative bg-gradient-to-br from-white/5 to-white/10 rounded-xl p-3 border border-white/20 backdrop-blur-sm overflow-hidden">
                            <div className="absolute -top-10 -left-10 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl" />
                            
                            <div className="relative space-y-2">
                              <div className="flex items-center gap-2 mb-2">
                                <MessageSquare className="w-4 h-4 text-[#CCFF00]" />
                                <span className="text-xs font-bold text-gray-300">
                                  {audienceType === 'agent' ? '推荐话术' : '推广文案'}
                                </span>
                              </div>
                              <div className="bg-black/40 rounded-lg p-3 border border-white/10 text-xs text-gray-300 whitespace-pre-line leading-relaxed">
                                {generatedContent[`${audienceType}Copywriting`]}
                              </div>

                              <button
                                onClick={handleCopyCopywriting}
                                className="w-full h-10 flex items-center justify-center gap-2 bg-gradient-to-r from-[#CCFF00] to-[#a8d600] text-black rounded-lg font-bold text-sm shadow-lg shadow-[#CCFF00]/30 hover:shadow-[#CCFF00]/50 active:scale-95 transition-all"
                              >
                                <Copy className="w-4 h-4" />
                                复制文案
                              </button>
                            </div>
                          </div>
                        )}

                        {/* 素材包 */}
                        {audienceType === 'agent' && (
                          <div className="space-y-3">
                            <div className="relative bg-gradient-to-br from-white/5 to-white/10 rounded-xl p-3 border border-white/20 backdrop-blur-sm overflow-hidden">
                              <div className="absolute -top-10 -right-10 w-24 h-24 bg-green-500/20 rounded-full blur-2xl" />
                              
                              <div className="relative">
                                <div className="flex items-center gap-2 mb-3">
                                  <Package className="w-4 h-4 text-[#CCFF00]" />
                                  <span className="text-xs font-bold text-gray-300">素材包内容</span>
                                </div>

                                {/* 商品主图 */}
                                <div className="space-y-2 mb-3">
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-white">商品主图 (5张)</span>
                                    <button
                                      onClick={() => toast.success('主图已下载')}
                                      className="text-[10px] px-2 py-1 rounded-md bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/30 hover:bg-[#CCFF00]/20 active:scale-95 transition-all"
                                    >
                                      下载全部
                                    </button>
                                  </div>
                                  <div className="grid grid-cols-5 gap-1.5">
                                    {[1, 2, 3, 4, 5].map((index) => (
                                      <button
                                        key={index}
                                        onClick={() => toast.success(`主图${index}已下载`)}
                                        className="relative aspect-square rounded-lg overflow-hidden border border-white/20 hover:border-[#CCFF00]/50 active:scale-95 transition-all group"
                                      >
                                        <ImageWithFallback
                                          src={product.image}
                                          alt={`主图${index}`}
                                          className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                          <Download className="w-3 h-3 text-white" />
                                        </div>
                                        <div className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-black/60 flex items-center justify-center">
                                          <span className="text-[8px] text-white font-bold">{index}</span>
                                        </div>
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                {/* 营销文案 */}
                                <div className="space-y-2 mb-3">
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-white">营销文案 (3套)</span>
                                    <button
                                      onClick={() => toast.success('文案已下载')}
                                      className="text-[10px] px-2 py-1 rounded-md bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/30 hover:bg-[#CCFF00]/20 active:scale-95 transition-all"
                                    >
                                      下载全部
                                    </button>
                                  </div>
                                  <div className="space-y-1.5">
                                    {[
                                      { title: '促销文案', preview: '🔥【限时特惠】' + product.name + '，现货充足，品质保证！立即下单享优惠...' },
                                      { title: '种草文案', preview: '✨真心推荐！' + product.name + '用了一段时间，效果真的太好了！姐妹们冲...' },
                                      { title: '专业文案', preview: '💎' + product.name + '，精选优质材料，严格质检标准，值得信赖的品质...' },
                                    ].map((copy, index) => (
                                      <button
                                        key={index}
                                        onClick={() => toast.success(`${copy.title}已复制`)}
                                        className="w-full p-2 bg-black/30 rounded-lg border border-white/10 hover:border-[#CCFF00]/30 hover:bg-black/50 active:scale-95 transition-all text-left group"
                                      >
                                        <div className="flex items-start justify-between gap-2 mb-1">
                                          <span className="text-[10px] font-bold text-[#CCFF00]">{copy.title}</span>
                                          <Copy className="w-3 h-3 text-gray-400 group-hover:text-[#CCFF00] shrink-0" />
                                        </div>
                                        <p className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed">
                                          {copy.preview}
                                        </p>
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                {/* 推广视频 */}
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-white">推广视频 (3个)</span>
                                    <button
                                      onClick={() => toast.success('视频已下载')}
                                      className="text-[10px] px-2 py-1 rounded-md bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/30 hover:bg-[#CCFF00]/20 active:scale-95 transition-all"
                                    >
                                      下载全部
                                    </button>
                                  </div>
                                  <div className="grid grid-cols-3 gap-1.5">
                                    {[
                                      { duration: '15s', type: '竖屏' },
                                      { duration: '30s', type: '横屏' },
                                      { duration: '60s', type: '方形' },
                                    ].map((video, index) => (
                                      <button
                                        key={index}
                                        onClick={() => toast.success(`视频${index + 1}已下载`)}
                                        className="relative aspect-[9/16] rounded-lg overflow-hidden border border-white/20 hover:border-[#CCFF00]/50 active:scale-95 transition-all group bg-gradient-to-br from-purple-500/20 to-pink-500/20"
                                      >
                                        <ImageWithFallback
                                          src={product.image}
                                          alt={`视频${index + 1}`}
                                          className="w-full h-full object-cover opacity-60"
                                        />
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                          <Download className="w-4 h-4 text-white" />
                                        </div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                          <div className="w-8 h-8 rounded-full bg-black/60 flex items-center justify-center border border-white/30">
                                            <Video className="w-4 h-4 text-white" />
                                          </div>
                                        </div>
                                        <div className="absolute bottom-1 left-1 right-1">
                                          <div className="text-[8px] text-white font-bold bg-black/60 rounded px-1 py-0.5 text-center">
                                            {video.duration} · {video.type}
                                          </div>
                                        </div>
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <button
                              onClick={() => toast.success('素材包打包下载中...')}
                              className="w-full h-10 flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-green-500/50 active:scale-95 transition-all"
                            >
                              <Download className="w-4 h-4" />
                              下载全部素材
                            </button>
                          </div>
                        )}

                        {/* 短视频素材 */}
                        {audienceType === 'customer' && (
                          <button
                            onClick={() => toast.success('视频生成中，请稍候...')}
                            className="w-full h-10 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-pink-500/50 active:scale-95 transition-all"
                          >
                            <Video className="w-4 h-4" />
                            生成推广视频
                          </button>
                        )}

                        {/* 分享到微信 */}
                        <button
                          onClick={handleShareToWechat}
                          className="w-full h-10 flex items-center justify-center gap-2 bg-gradient-to-r from-[#07C160] to-[#06ad51] text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-green-500/50 active:scale-95 transition-all"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 6.092-1.738-.362-3.502-3.867-6.448-8.835-6.448zm5.7 8.744c-.129 0-.244.054-.334.139a.556.556 0 0 0-.139.334c0 .129.054.244.139.334.09.085.205.139.334.139.129 0 .244-.054.334-.139a.556.556 0 0 0 .139-.334.556.556 0 0 0-.139-.334.457.457 0 0 0-.334-.139zm-3.436 0c-.129 0-.244.054-.334.139a.556.556 0 0 0-.139.334c0 .129.054.244.139.334.09.085.205.139.334.139.129 0 .244-.054.334-.139a.556.556 0 0 0 .139-.334.556.556 0 0 0-.139-.334.457.457 0 0 0-.334-.139z"/>
                            <path d="M23.035 13.997c0-3.183-3.007-5.762-6.723-5.762-3.715 0-6.723 2.579-6.723 5.762 0 3.184 3.008 5.762 6.723 5.762a7.618 7.618 0 0 0 2.119-.303.673.673 0 0 1 .551.077l1.463.855a.25.25 0 0 0 .129.042.225.225 0 0 0 .223-.228.284.284 0 0 0-.037-.164l-.3-1.138a.454.454 0 0 1 .164-.512c1.414-1.049 2.411-2.61 2.411-4.39zm-9.046-.537a.428.428 0 0 1-.256-.096.389.389 0 0 1-.107-.265c0-.103.039-.186.107-.265a.428.428 0 0 1 .256-.096.453.453 0 0 1 .262.096c.068.079.107.162.107.265 0 .102-.039.186-.107.265a.453.453 0 0 1-.262.096zm3.359 0a.428.428 0 0 1-.256-.096.389.389 0 0 1-.107-.265c0-.103.039-.186.107-.265a.428.428 0 0 1 .256-.096.453.453 0 0 1 .262.096c.068.079.107.162.107.265 0 .102-.039.186-.107.265a.453.453 0 0 1-.262.096z"/>
                          </svg>
                          分享到微信
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}