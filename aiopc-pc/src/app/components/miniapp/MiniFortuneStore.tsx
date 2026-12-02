import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Sparkles, Zap, Gem, Moon, Sun, ChevronRight, Gift, Share2, Wallet, Camera, Upload, RefreshCw, Download, Check } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface MiniFortuneStoreProps {
  onBack: () => void;
}

export function MiniFortuneStore({ onBack }: MiniFortuneStoreProps) {
  const [activeTab, setActiveTab] = useState<'fortune' | 'shop' | 'mine' | 'avatar_creator'>('fortune');
  const [shaking, setShaking] = useState(false);
  const [fortuneResult, setFortuneResult] = useState<string | null>(null);
  
  // Avatar Creator State
  const [uploading, setUploading] = useState(false);
  const [uploadedImg, setUploadedImg] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [generatedAvatar, setGeneratedAvatar] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState(0);

  const handleDivination = () => {
    setShaking(true);
    setFortuneResult(null);
    setTimeout(() => {
      setShaking(false);
      const results = ["大吉 - 财源广进", "中吉 - 稳步上升", "上上签 - 贵人相助", "吉 - 小有所成"];
      setFortuneResult(results[Math.floor(Math.random() * results.length)]);
    }, 2000);
  };

  const handleUpload = () => {
      setUploading(true);
      setTimeout(() => {
          setUploading(false);
          setUploadedImg("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop");
      }, 1500);
  };

  const handleGenerateAvatar = () => {
      setGenerating(true);
      setTimeout(() => {
          setGenerating(false);
          setGeneratedAvatar("https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=400&h=400&fit=crop&q=80"); // Fake generated result
      }, 3000);
  };

  const avatarStyles = [
      { name: "赛博财神", img: "https://images.unsplash.com/photo-1633511090164-b43840ea1607?w=200&h=200&fit=crop" },
      { name: "国潮插画", img: "https://images.unsplash.com/photo-1578307223030-2495b6c23173?w=200&h=200&fit=crop" },
      { name: "3D 萌系", img: "https://images.unsplash.com/photo-1634926878768-2a5b3c42f139?w=200&h=200&fit=crop" },
  ];

  return (
    <div className="h-full bg-[#0A0A0A] flex flex-col relative text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-[-20%] left-[-20%] w-[150%] h-[60%] bg-gradient-to-b from-yellow-600/10 via-red-900/5 to-transparent blur-3xl pointer-events-none"></div>
      
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 sticky top-0 z-20 backdrop-blur-md bg-black/20 border-b border-white/5">
        <button 
            onClick={activeTab === 'avatar_creator' ? () => setActiveTab('shop') : onBack} 
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex flex-col items-center">
             <span className="font-bold text-lg tracking-widest text-[#FFD700] drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
                 {activeTab === 'avatar_creator' ? '定制财神头像' : '财运便利店'}
             </span>
             <span className="text-[9px] text-gray-400 tracking-[0.2em] uppercase">
                 {activeTab === 'avatar_creator' ? 'AI AVATAR GEN' : 'CYBER FORTUNE'}
             </span>
        </div>
        <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-20 relative z-10">
        {activeTab === 'fortune' && (
            <div className="flex flex-col items-center pt-10 px-6">
                {/* Digital Shrine */}
                <div className="w-full aspect-[4/5] bg-gradient-to-br from-gray-900 to-black rounded-[32px] border border-[#FFD700]/30 relative overflow-hidden flex flex-col items-center justify-center shadow-[0_0_50px_rgba(255,215,0,0.1)] mb-8">
                     <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #FFD700 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                     
                     {/* Halo */}
                     <div className="absolute w-64 h-64 border border-[#FFD700]/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                     <div className="absolute w-48 h-48 border border-[#FFD700]/40 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>

                     {/* Main Visual */}
                     <div className="relative z-10 flex flex-col items-center">
                        <motion.div 
                            animate={shaking ? { x: [-5, 5, -5, 5, 0], rotate: [-2, 2, -2, 2, 0] } : {}}
                            transition={{ duration: 0.5, repeat: shaking ? Infinity : 0 }}
                            className="w-40 h-40 mb-6"
                        >
                            <ImageWithFallback 
                                src="https://images.unsplash.com/photo-1768854625448-0571debd7fd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwbHVja3klMjBjYXQlMjBnb2xkfGVufDF8fHx8MTc2OTcyODUxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                                className="w-full h-full object-cover rounded-full border-4 border-[#FFD700] shadow-[0_0_30px_#FFD700]"
                            />
                        </motion.div>
                        
                        <AnimatePresence mode="wait">
                            {fortuneResult ? (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-[#FFD700] text-black px-6 py-3 rounded-xl font-black text-xl tracking-widest shadow-lg"
                                >
                                    {fortuneResult}
                                </motion.div>
                            ) : (
                                <button 
                                    onClick={handleDivination}
                                    disabled={shaking}
                                    className="px-8 py-3 bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black font-bold rounded-full text-lg shadow-[0_0_20px_rgba(255,215,0,0.4)] active:scale-95 transition-transform"
                                >
                                    {shaking ? "诚心祈福中..." : "点击求签"}
                                </button>
                            )}
                        </AnimatePresence>
                     </div>

                     {/* Bottom Text */}
                     <div className="absolute bottom-6 text-[#FFD700]/60 text-xs font-mono">
                        DAILY FORTUNE CHECK
                     </div>
                </div>

                {/* Daily Tasks */}
                <div className="w-full space-y-3">
                    <div className="flex items-center justify-between text-sm text-gray-400 px-2">
                        <span>功德任务</span>
                        <span>今日功德 +88</span>
                    </div>
                    {[
                        { title: "电子木鱼", desc: "敲击 50 次", reward: "+10", icon: Moon, color: "text-purple-400" },
                        { title: "赛博烧香", desc: "供奉 1 柱", reward: "+20", icon: Sun, color: "text-orange-400" },
                        { title: "分享好运", desc: "邀请好友", reward: "+50", icon: Share2, color: "text-blue-400" }
                    ].map((task, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full bg-black/40 flex items-center justify-center ${task.color}`}>
                                    <task.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-sm">{task.title}</h4>
                                    <p className="text-xs text-gray-500">{task.desc}</p>
                                </div>
                            </div>
                            <div className="px-3 py-1 bg-[#FFD700]/10 text-[#FFD700] text-xs font-bold rounded-full border border-[#FFD700]/20">
                                {task.reward}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {activeTab === 'shop' && (
            <div className="p-4 space-y-6">
                {/* Banner */}
                <div 
                    onClick={() => setActiveTab('avatar_creator')}
                    className="w-full aspect-[2/1] rounded-2xl bg-gradient-to-r from-yellow-600 to-red-600 relative overflow-hidden flex items-center p-6 cursor-pointer transform transition-transform active:scale-95 group"
                >
                    <div className="relative z-10 pointer-events-none">
                        <div className="text-[#FFD700] text-xs font-bold border border-[#FFD700] px-2 py-0.5 rounded inline-block mb-2">新品上架</div>
                        <h2 className="text-2xl font-black text-white mb-2 italic">财神 AI 头像</h2>
                        <p className="text-white/80 text-xs mb-4 max-w-[70%]">基于您的面相特征，定制专属招财头像，助您事业腾飞。</p>
                        <button className="bg-white text-red-600 px-4 py-2 rounded-full text-xs font-bold shadow-lg group-hover:bg-gray-100 transition-colors">立即定制 ¥9.9</button>
                    </div>
                    <Sparkles className="absolute right-[-20px] bottom-[-20px] w-40 h-40 text-yellow-400/20 rotate-12" />
                </div>

                {/* Categories */}
                <div className="grid grid-cols-2 gap-3">
                    {[
                        { title: "旺运壁纸", price: "¥2.99", color: "bg-blue-500/10 border-blue-500/20" },
                        { title: "水晶手串", price: "¥199", color: "bg-purple-500/10 border-purple-500/20" },
                        { title: "八字精批", price: "¥588", color: "bg-red-500/10 border-red-500/20" },
                        { title: "风水咨询", price: "¥888", color: "bg-green-500/10 border-green-500/20" }
                    ].map((item, i) => (
                        <div key={i} className={`rounded-2xl p-4 border ${item.color} backdrop-blur-sm flex flex-col justify-between aspect-square hover:scale-[1.02] transition-transform`}>
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mb-2">
                                <Gem className="w-4 h-4 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">{item.title}</h3>
                                <p className="text-[#FFD700] font-mono font-bold mt-1">{item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}
        
        {activeTab === 'avatar_creator' && (
            <div className="p-5 h-full flex flex-col">
                <div className="flex-1 overflow-y-auto pb-4">
                    {/* Step 1: Upload */}
                    <div className="mb-8">
                        <h3 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-[#FFD700] text-black flex items-center justify-center text-xs">1</span>
                            上传面部照片
                        </h3>
                        <div 
                            onClick={handleUpload}
                            className="w-full aspect-square max-h-64 rounded-2xl border-2 border-dashed border-white/20 bg-white/5 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-colors relative overflow-hidden"
                        >
                            {uploadedImg ? (
                                <ImageWithFallback src={uploadedImg} className="w-full h-full object-cover" />
                            ) : uploading ? (
                                <div className="w-8 h-8 border-2 border-[#FFD700] border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-3">
                                        <Camera className="w-6 h-6 text-gray-400" />
                                    </div>
                                    <p className="text-xs text-gray-400">点击上传或拍照</p>
                                </>
                            )}
                            {uploadedImg && <div className="absolute top-2 right-2 bg-black/50 p-1 rounded-full"><RefreshCw className="w-4 h-4 text-white"/></div>}
                        </div>
                    </div>

                    {/* Step 2: Choose Style */}
                    <div className="mb-8">
                        <h3 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-[#FFD700] text-black flex items-center justify-center text-xs">2</span>
                            选择财神风格
                        </h3>
                        <div className="grid grid-cols-3 gap-3">
                            {avatarStyles.map((style, i) => (
                                <div 
                                    key={i} 
                                    onClick={() => setSelectedStyle(i)}
                                    className={`relative rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${selectedStyle === i ? 'border-[#FFD700] scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                >
                                    <ImageWithFallback src={style.img} className="w-full aspect-square object-cover" />
                                    <div className="absolute bottom-0 w-full bg-black/60 text-[10px] text-center py-1 text-white backdrop-blur-sm">
                                        {style.name}
                                    </div>
                                    {selectedStyle === i && (
                                        <div className="absolute top-1 right-1 w-4 h-4 bg-[#FFD700] rounded-full flex items-center justify-center">
                                            <Check className="w-3 h-3 text-black" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Result */}
                    {generatedAvatar && (
                        <div className="mb-8 animate-in fade-in zoom-in duration-500">
                             <h3 className="text-sm font-bold text-[#FFD700] mb-3 text-center">✨ 您的专属财神头像 ✨</h3>
                             <div className="w-64 h-64 mx-auto rounded-full border-4 border-[#FFD700] shadow-[0_0_50px_rgba(255,215,0,0.3)] overflow-hidden relative group">
                                 <ImageWithFallback src={generatedAvatar} className="w-full h-full object-cover" />
                                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                                     <button className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2">
                                         <Download className="w-4 h-4" /> 保存图片
                                     </button>
                                 </div>
                             </div>
                        </div>
                    )}
                </div>

                {/* Footer Action */}
                <div className="mt-auto pt-4 border-t border-white/10">
                    <button 
                        onClick={handleGenerateAvatar}
                        disabled={!uploadedImg || generating}
                        className={`w-full py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
                            !uploadedImg ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 
                            generating ? 'bg-[#FFD700] text-black cursor-wait' : 'bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black hover:scale-[1.02]'
                        }`}
                    >
                        {generating ? (
                            <>
                                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                                AI 正在祈福生成中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                {generatedAvatar ? '重新生成' : '立即生成 (消耗 99 功德)'}
                            </>
                        )}
                    </button>
                </div>
            </div>
        )}

        {activeTab === 'mine' && (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <Wallet className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-sm">功德箱空空如也</p>
                <p className="text-xs mt-2">快去祈福积攒功德吧</p>
            </div>
        )}
      </div>

      {/* Tab Bar - Hide when in creator mode */}
      {activeTab !== 'avatar_creator' && (
        <div className="absolute bottom-0 w-full bg-black/80 backdrop-blur-xl border-t border-white/10 px-6 py-4 flex justify-between items-center z-30 safe-area-bottom">
            <button onClick={() => setActiveTab('fortune')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'fortune' ? 'text-[#FFD700]' : 'text-gray-500'}`}>
                <Sparkles className="w-6 h-6" />
                <span className="text-[10px] font-bold">祈福</span>
            </button>
            <button onClick={() => setActiveTab('shop')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'shop' ? 'text-[#FFD700]' : 'text-gray-500'}`}>
                <Gift className="w-6 h-6" />
                <span className="text-[10px] font-bold">请愿</span>
            </button>
            <button onClick={() => setActiveTab('mine')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'mine' ? 'text-[#FFD700]' : 'text-gray-500'}`}>
                <Wallet className="w-6 h-6" />
                <span className="text-[10px] font-bold">功德箱</span>
            </button>
        </div>
      )}
    </div>
  );
}