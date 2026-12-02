import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Briefcase, 
  ShoppingCart, 
  Eye,
  FileText,
  X,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Smartphone,
  ChevronDown
} from "lucide-react";

interface MiniAppShowcaseProps {
  onBackToHome?: () => void;
}

type MiniAppType = 
  | "boss_b2b"
  | "boss_multi"
  | "boss_single"
  | "traditional_agent"
  | "cps_boss"
  | "cps_traditional"
  | "amazing_ai"
  | "knowledge_multi"
  | "knowledge_single"
  | "weight_management"
  | "fortune_shop"
  | "video_factory";

interface MiniAppConfig {
  id: MiniAppType;
  name: string;
  description: string;
  color: string;
  bgGradient: string;
  icon: string;
  category: "b2b" | "b2c";
  features: string[];
}

interface PhoneModel {
  name: string;
  width: number;
  height: number;
}

type PhoneModelType = "iphone16promax" | "iphone15pro" | "xiaomi14" | "huaweimate60";

export function MiniAppShowcase({ onBackToHome }: MiniAppShowcaseProps) {
  const [selectedApp, setSelectedApp] = useState<MiniAppType | null>(null);
  const [showDocument, setShowDocument] = useState(false);
  const [scale, setScale] = useState(100);
  const [phoneModel, setPhoneModel] = useState<PhoneModelType>("iphone16promax");
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const phoneModels: Record<PhoneModelType, PhoneModel> = {
    iphone16promax: { name: "iPhone 16 Pro Max", width: 430, height: 932 },
    iphone15pro: { name: "iPhone 15 Pro", width: 393, height: 852 },
    xiaomi14: { name: "小米14", width: 440, height: 960 },
    huaweimate60: { name: "华为Mate 60", width: 436, height: 948 }
  };

  const miniApps: MiniAppConfig[] = [
    {
      id: "boss_b2b",
      name: "BOSS养成式B2B",
      description: "18级晋级体系+W-Coin财富值",
      color: "#CCFF00",
      bgGradient: "from-lime-900 via-yellow-900 to-black",
      icon: "🌟",
      category: "b2b",
      features: [
        "18级Boss成长体系",
        "W-Coin财富值系统",
        "三身份自由切换",
        "AI智能配置中心",
        "数据分析看板"
      ]
    },
    {
      id: "boss_multi",
      name: "BOSS养成·多模式",
      description: "支持多项目并行运营",
      color: "#CCFF00",
      bgGradient: "from-yellow-900 via-lime-900 to-black",
      icon: "🎯",
      category: "b2b",
      features: [
        "多项目同时运营",
        "独立权益配置",
        "跨项目数据分析",
        "统一财务管理",
        "灵活晋级规则"
      ]
    },
    {
      id: "boss_single",
      name: "BOSS养成·单模式",
      description: "聚焦单一项目深度运营",
      color: "#CCFF00",
      bgGradient: "from-green-900 via-lime-900 to-black",
      icon: "💎",
      category: "b2b",
      features: [
        "单项目精细运营",
        "深度用户运营",
        "简化配置流程",
        "专注核心业务",
        "快速上手部署"
      ]
    },
    {
      id: "traditional_agent",
      name: "传统渠道商系统",
      description: "经典三级渠道分销模式",
      color: "#FF8C00",
      bgGradient: "from-orange-900 via-amber-900 to-black",
      icon: "📦",
      category: "b2b",
      features: [
        "三级渠道分销",
        "固定佣金比例",
        "经典推广模式",
        "成熟运营体系",
        "快速复制裂变"
      ]
    },
    {
      id: "cps_boss",
      name: "CPS·BOSS养成",
      description: "按效果付费+Boss成长",
      color: "#4ADE80",
      bgGradient: "from-green-900 via-emerald-900 to-black",
      icon: "💰",
      category: "b2b",
      features: [
        "CPS按效果付费",
        "Boss等级特权",
        "灵活分成规则",
        "数据实时追踪",
        "高效转化激励"
      ]
    },
    {
      id: "cps_traditional",
      name: "CPS·传统系统",
      description: "纯CPS按效果付费模式",
      color: "#10B981",
      bgGradient: "from-emerald-900 via-teal-900 to-black",
      icon: "🎁",
      category: "b2b",
      features: [
        "纯CPS分成模式",
        "按销售额提成",
        "0门槛加入",
        "多维度追踪",
        "自动化结算"
      ]
    },
    {
      id: "amazing_ai",
      name: "惊艳AI知识合伙人",
      description: "AI教育项目·三级渠道",
      color: "#CCFF00",
      bgGradient: "from-purple-900 via-black to-black",
      icon: "🤖",
      category: "b2c",
      features: [
        "AI课程分销",
        "三级渠道体系",
        "实时收益结算",
        "丰富营销素材",
        "完善培训体系"
      ]
    },
    {
      id: "knowledge_multi",
      name: "知识合伙人·多模式",
      description: "多品类知识产品分销",
      color: "#FFD700",
      bgGradient: "from-yellow-900 via-orange-900 to-black",
      icon: "🎓",
      category: "b2c",
      features: [
        "多品类知识产品",
        "灵活分销模式",
        "会员订阅系统",
        "社群运营工具",
        "内容创作支持"
      ]
    },
    {
      id: "knowledge_single",
      name: "知识合伙人·单模式",
      description: "专注单一知识领域",
      color: "#FFA500",
      bgGradient: "from-orange-900 via-red-900 to-black",
      icon: "📚",
      category: "b2c",
      features: [
        "垂直领域深耕",
        "专业内容体系",
        "精准用户运营",
        "高转化率优化",
        "品牌IP打造"
      ]
    },
    {
      id: "weight_management",
      name: "体重管理小程序",
      description: "健康减重·科学管理",
      color: "#4ADE80",
      bgGradient: "from-green-900 via-emerald-900 to-black",
      icon: "⚖️",
      category: "b2c",
      features: [
        "体重记录追踪",
        "饮食计划定制",
        "运动方案推荐",
        "社群打卡激励",
        "健康产品商城"
      ]
    },
    {
      id: "fortune_shop",
      name: "发财小店",
      description: "社交电商·社区团购",
      color: "#F59E0B",
      bgGradient: "from-orange-900 via-red-900 to-black",
      icon: "🛒",
      category: "b2c",
      features: [
        "社区团购模式",
        "爆品秒杀活动",
        "拼团优惠玩法",
        "分销推广体系",
        "本地化运营"
      ]
    },
    {
      id: "video_factory",
      name: "短视频带货工厂",
      description: "视频带货·直播分销",
      color: "#8B5CF6",
      bgGradient: "from-purple-900 via-indigo-900 to-black",
      icon: "🎬",
      category: "b2c",
      features: [
        "短视频内容库",
        "直播带货工具",
        "一键分销素材",
        "数据分析看板",
        "达人合作管理"
      ]
    }
  ];

  const getCurrentApp = () => {
    return miniApps.find(app => app.id === selectedApp);
  };

  const handleZoomIn = () => {
    setScale(prev => Math.min(prev + 10, 150));
  };

  const handleZoomOut = () => {
    setScale(prev => Math.max(prev - 10, 50));
  };

  const handleResetZoom = () => {
    setScale(100);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const renderMiniApp = (appId: MiniAppType) => {
    const app = miniApps.find(a => a.id === appId);
    if (!app) return null;

    return (
      <div className={`w-full h-full bg-gradient-to-br ${app.bgGradient} flex items-center justify-center p-8`}>
        <div className="text-center">
          <div className="text-8xl mb-6">{app.icon}</div>
          <h3 className="text-3xl font-bold text-white mb-3">{app.name}</h3>
          <p className="text-gray-300 text-lg mb-6">{app.description}</p>
          <div className="space-y-3">
            {app.features.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center gap-3 text-gray-200"
              >
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: app.color }}
                />
                <span>{feature}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 px-6 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 inline-block">
            <p className="text-gray-300 text-sm">
              🚀 完整小程序正在开发中...
            </p>
          </div>
        </div>
      </div>
    );
  };

  const b2bApps = miniApps.filter(app => app.category === "b2b");
  const b2cApps = miniApps.filter(app => app.category === "b2c");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent opacity-50" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.03)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 min-h-screen p-6 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          {onBackToHome && (
            <div className="mb-4">
              <button
                onClick={onBackToHome}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 
                         border border-white/10 hover:border-[#CCFF00]/50 transition-all text-white"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回首页</span>
              </button>
            </div>
          )}

          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
            小程序展示中心
          </h1>
          
          <p className="text-gray-400 text-base mb-4">
            "1+4"双层架构 • 1个B2B运营端 + 4个B2C项目端
          </p>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/20">
              <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
              <span className="text-[#CCFF00]">共12个小程序模版</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <span className="text-gray-400">B2B运营端 × 6</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <span className="text-gray-400">B2C项目端 × 6</span>
            </div>
          </div>
        </motion.div>

        {/* B2B运营端区域 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/30">
              <Briefcase className="w-6 h-6 text-[#CCFF00]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">B2B运营端</h2>
              <span className="text-sm text-gray-400">（6种系统模版）</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {b2bApps.map((app, index) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.08 }}
                className="group relative p-5 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] 
                         backdrop-blur-sm border border-white/10 hover:border-[#CCFF00]/50 
                         transition-all duration-300 cursor-pointer overflow-hidden"
                onClick={() => setSelectedApp(app.id)}
              >
                <div 
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: app.color }}
                />

                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                  style={{ background: `linear-gradient(135deg, ${app.color}, transparent)` }}
                />
                
                <div className="relative">
                  <div className="mb-4">
                    <div className="text-5xl mb-3">{app.icon}</div>
                    <h3 className="text-base font-bold text-white mb-1.5">{app.name}</h3>
                    <p className="text-xs text-gray-400">{app.description}</p>
                  </div>

                  <div className="space-y-2 mb-4">
                    {app.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div 
                          className="w-1 h-1 rounded-full flex-shrink-0" 
                          style={{ backgroundColor: app.color }}
                        />
                        <span className="text-xs text-gray-300 line-clamp-1">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button 
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg 
                             bg-white/5 hover:bg-white/10 border border-white/10 
                             hover:border-[#CCFF00]/50 transition-all text-white text-sm group-hover:scale-[1.02]"
                  >
                    <Eye className="w-4 h-4" />
                    <span>预览小程序</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* B2C项目端区域 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/30">
              <ShoppingCart className="w-6 h-6 text-[#CCFF00]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">B2C项目端</h2>
              <span className="text-sm text-gray-400">（6种项目模版）</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {b2cApps.map((app, index) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.08 }}
                className="group relative p-5 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] 
                         backdrop-blur-sm border border-white/10 hover:border-white/30
                         transition-all duration-300 cursor-pointer overflow-hidden"
                onClick={() => setSelectedApp(app.id)}
              >
                <div 
                  className="absolute top-0 left-0 right-0 h-1 opacity-70 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: app.color }}
                />
                
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                  style={{ background: `linear-gradient(135deg, ${app.color}, transparent)` }}
                />
                
                <div className="relative">
                  <div className="mb-4">
                    <div className="text-5xl mb-3">{app.icon}</div>
                    <h3 className="text-base font-bold text-white mb-1.5">{app.name}</h3>
                    <p className="text-xs text-gray-400">{app.description}</p>
                  </div>

                  <div className="space-y-2 mb-4">
                    {app.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div 
                          className="w-1 h-1 rounded-full flex-shrink-0" 
                          style={{ backgroundColor: app.color }}
                        />
                        <span className="text-xs text-gray-300 line-clamp-1">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button 
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg 
                             bg-white/5 border border-white/10 transition-all text-white text-sm 
                             group-hover:scale-[1.02]"
                  >
                    <Eye className="w-4 h-4" />
                    <span>预览小程序</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 文档对比入口 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center"
        >
          <button
            onClick={() => setShowDocument(true)}
            className="group relative px-8 py-4 rounded-xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#CCFF00]/10 to-green-500/10 
                          group-hover:from-[#CCFF00]/20 group-hover:to-green-500/20 transition-all" />
            <div className="absolute inset-0 border-2 border-[#CCFF00]/20 rounded-xl 
                          group-hover:border-[#CCFF00]/40 transition-all" />
            <div className="relative flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#CCFF00]" />
              <div className="text-left">
                <h3 className="text-white font-bold text-base mb-0.5">三份文档对比</h3>
                <p className="text-gray-400 text-xs">查看页面结构图、业务关系图、登录页详解</p>
              </div>
            </div>
          </button>
        </motion.div>
      </div>

      {/* 小程序预览模态框 */}
      <AnimatePresence>
        {selectedApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center"
          >
            <div className="w-full h-full flex flex-col">
              <div className="bg-gray-900/95 border-b border-white/10 px-6 py-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => {
                        setSelectedApp(null);
                        setScale(100);
                        setPosition({ x: 0, y: 0 });
                      }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 
                               hover:border-[#CCFF00]/50 transition-all"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>

                    <div className="h-8 w-px bg-white/10" />

                    <div className="flex items-center gap-2">
                      <div className="text-2xl">{getCurrentApp()?.icon}</div>
                      <div>
                        <h3 className="text-white font-semibold text-sm">{getCurrentApp()?.name}</h3>
                        <p className="text-gray-400 text-xs">{getCurrentApp()?.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                      <Smartphone className="w-4 h-4 text-gray-400" />
                      <select
                        value={phoneModel}
                        onChange={(e) => setPhoneModel(e.target.value as PhoneModelType)}
                        className="bg-transparent text-white text-sm outline-none cursor-pointer"
                      >
                        {Object.entries(phoneModels).map(([key, model]) => (
                          <option key={key} value={key} className="bg-gray-900">
                            {model.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>

                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                      <button
                        onClick={handleZoomOut}
                        disabled={scale <= 50}
                        className="p-1 hover:bg-white/10 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <ZoomOut className="w-4 h-4 text-white" />
                      </button>
                      <span className="text-white text-sm font-medium min-w-[3rem] text-center">
                        {scale}%
                      </span>
                      <button
                        onClick={handleZoomIn}
                        disabled={scale >= 150}
                        className="p-1 hover:bg-white/10 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <ZoomIn className="w-4 h-4 text-white" />
                      </button>
                      <div className="w-px h-4 bg-white/20 mx-1" />
                      <button
                        onClick={handleResetZoom}
                        className="p-1 hover:bg-white/10 rounded transition-colors"
                        title="重置视图"
                      >
                        <Maximize2 className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div 
                className="flex-1 flex items-center justify-center overflow-hidden"
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              >
                <div
                  style={{
                    width: `${phoneModels[phoneModel].width}px`,
                    height: `${phoneModels[phoneModel].height}px`,
                    transform: `scale(${scale / 100}) translate(${position.x}px, ${position.y}px)`,
                    cursor: isDragging ? 'grabbing' : 'grab',
                    transition: isDragging ? 'none' : 'transform 0.2s ease-out'
                  }}
                  onMouseDown={handleMouseDown}
                  className="bg-black rounded-[3rem] shadow-2xl border-[14px] border-gray-800 overflow-hidden relative"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-800 rounded-b-3xl z-10" />
                  
                  <div className="w-full h-full overflow-auto">
                    {selectedApp && renderMiniApp(selectedApp)}
                  </div>
                </div>
              </div>

              <div className="bg-gray-900/95 border-t border-white/10 px-6 py-3">
                <div className="flex items-center justify-center gap-6 text-xs text-gray-400 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
                    <span>拖拽移动预览位置</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
                    <span>使用缩放按钮调整大小</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
                    <span>切换不同手机型号预览</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 文档对比模态框 */}
      <AnimatePresence>
        {showDocument && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6"
            onClick={() => setShowDocument(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-4xl w-full bg-gradient-to-br from-gray-900 to-black 
                       border border-[#CCFF00]/30 rounded-2xl p-8 max-h-[80vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowDocument(false)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 
                         border border-white/10 hover:border-[#CCFF00]/50 transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              <div className="text-center mb-8">
                <div className="text-6xl mb-4">📄</div>
                <h3 className="text-3xl font-bold text-white mb-3">三份文档对比</h3>
                <p className="text-gray-400 text-lg">
                  详细了解系统架构和业务关系
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {[
                  { icon: "🗂️", title: "页面结构图", desc: "完整的页面层级关系" },
                  { icon: "🔗", title: "业务关系图", desc: "B2B与B2C业务流程" },
                  { icon: "🔐", title: "登录页详解", desc: "三身份登录机制" }
                ].map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] 
                             border border-white/10 hover:border-[#CCFF00]/50 transition-all cursor-pointer"
                  >
                    <div className="text-4xl mb-3">{doc.icon}</div>
                    <h4 className="text-white font-bold mb-2">{doc.title}</h4>
                    <p className="text-gray-400 text-sm">{doc.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-2 text-[#CCFF00] text-sm">
                <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
                <span>详细文档内容整理中，敬请期待...</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default MiniAppShowcase;
