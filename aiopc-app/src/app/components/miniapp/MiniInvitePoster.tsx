import React, { useState } from "react";
import {
  ArrowLeft,
  Settings,
  MessageSquare,
  Smartphone,
  Package,
  Grid,
  Share2,
  Layers,
  Save,
  Sparkles,
  CheckCircle
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface AgentLevel {
  id: string;
  name: string;
  minRevenue: number;
  commissionRate: number;
  color: string;
  iconName: string;
}

export function MiniInvitePoster({ onBack, levels }: { onBack: () => void, levels: AgentLevel[] }) {
  const [selectedLevel, setSelectedLevel] = useState<AgentLevel>(levels[0] || { id: '0', name: '默认', minRevenue: 0, commissionRate: 0, color: 'bg-gray-50', iconName: 'User' });
  const [referrerIdentity, setReferrerIdentity] = useState("高级合伙人");

  return (
    <div className="w-full h-full bg-black relative flex flex-col overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between mb-2 relative z-10 shrink-0 px-5 pt-5">
        <button
          onClick={onBack}
          className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white backdrop-blur-md border border-white/5 active:scale-95 transition-all hover:bg-white/20"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h3 className="text-white font-bold text-lg tracking-wide">邀请海报</h3>
        <button className="w-10 h-10 bg-transparent flex items-center justify-center text-white/50 hover:text-white transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Level Selector */}
      <div className="px-4 mb-6">
         <p className="text-xs text-gray-400 mb-3 px-2">选择邀请级别</p>
         <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 px-1">
            {levels.map((level) => (
               <button
                 key={level.id}
                 onClick={() => setSelectedLevel(level)}
                 className={`flex items-center gap-2 px-3 h-8 rounded-full border transition-all duration-300 shrink-0 ${
                    selectedLevel.id === level.id 
                    ? 'bg-white border-white text-black shadow-sm' 
                    : 'bg-transparent border-white/10 text-gray-500 hover:border-white/30 hover:text-gray-300'
                 }`}
               >
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black ${
                     selectedLevel.id === level.id ? 'bg-black text-white' : 'bg-white/10'
                  }`}>
                     {level.name[0]}
                  </div>
                  <span className="text-[10px] font-bold whitespace-nowrap">{level.name}</span>
               </button>
            ))}
         </div>
      </div>

      {/* Main Poster Area */}
      <div className="flex-1 flex flex-col items-center justify-center min-h-0 mb-6 shrink-0 px-4">
        {/* Poster Card */}
        <div className="w-full max-w-[300px] bg-white rounded-[24px] overflow-hidden shadow-[0_0_40px_-10px_rgba(204,255,0,0.15)] relative group transform transition-all duration-500 hover:scale-[1.02]">
          {/* Decorative Top */}
          <div className={`h-36 relative p-6 flex flex-col justify-center overflow-hidden transition-colors duration-500`}
               style={{ 
                 background: selectedLevel.id === '5' // Platform Boss
                   ? 'linear-gradient(135deg, #FF3B30, #FF9500)' 
                   : selectedLevel.id === '4' 
                   ? 'linear-gradient(135deg, #AF52DE, #5856D6)'
                   : 'linear-gradient(135deg, #CCFF00, #b3ff00)' 
               }}
          >
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/30 rounded-full blur-2xl mix-blend-overlay"></div>
            <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-white/30 rounded-full blur-2xl mix-blend-overlay"></div>

            {/* Referrer Info */}
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-14 h-14 rounded-full border-[3px] border-white bg-black overflow-hidden shadow-lg shrink-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1605504836193-e77d3d9ede8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWNoYXQlMjBhdmF0YXIlMjBwb3J0cmFpdCUyMGFzaWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2OTM3OTAxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-black min-w-0 flex flex-col items-start">
                <div className="flex items-center gap-2 mb-1">
                   <span className="text-[10px] bg-black/10 text-black px-1.5 py-0.5 rounded-[4px] font-bold">
                     推荐人
                   </span>
                   {/* Referrer Level Identity */}
                   <span className="text-[10px] bg-black text-[#CCFF00] px-1.5 py-0.5 rounded-[4px] font-bold flex items-center gap-1 shadow-sm">
                     <CheckCircle className="w-2.5 h-2.5" />
                     {selectedLevel.name === '平台总裁' ? '全球合伙人' : '高级运营官'}
                   </span>
                </div>
                <div className="font-black text-lg leading-none mb-1.5 truncate">
                  Boss_888
                </div>
                <div className="text-[10px] font-bold opacity-70 flex flex-col gap-0.5 font-mono">
                  <span className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" /> wxid_8888
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-8 flex flex-col items-center text-center -mt-6 relative z-10 bg-white rounded-t-[24px]">
            <h4 className="text-2xl font-black text-black mb-2 tracking-tight">
              诚邀入驻 - {selectedLevel.name}
            </h4>
            <p className="text-xs text-gray-400 mb-8 font-medium">
              扫描下方二维码，成为{selectedLevel.name}
              <br/>开启数字化商业之旅
            </p>

            {/* QR Code */}
            <div className="w-48 h-48 bg-black rounded-2xl p-3 relative mb-6 shadow-xl group-hover:shadow-2xl transition-all duration-500">
              <div className="w-full h-full bg-white rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#000_0,#000_1px,#fff_0,#fff_50%)] opacity-[0.03] bg-[length:10px_10px]"></div>
                 {/* Decorative Corners */}
                <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-black rounded-tl-sm z-20"></div>
                <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-black rounded-tr-sm z-20"></div>
                <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-black rounded-bl-sm z-20"></div>
                <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-black rounded-br-sm z-20"></div>
                
                <Package className="w-12 h-12 text-black relative z-10" />
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <Grid className="w-full h-full text-black scale-[2]" />
                </div>
              </div>
            </div>

            <div className="text-[10px] text-gray-300 font-mono tracking-widest uppercase">
              Invite Code: {selectedLevel.id}-888
            </div>
          </div>
        </div>
      </div>

      {/* Actions Area */}
      <div className="w-full shrink-0 bg-[#1A1A1A] rounded-t-[32px] border-t border-white/5 relative z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] pt-[0px] pr-[24px] pb-[32px] pl-[24px] px-[24px] py-[0px]">
         {/* Share Grid */}
         <div className="grid grid-cols-4 gap-2 mb-[10px] pt-[0px] pr-[0px] pb-[-5px] pl-[0px] mt-[5px] mr-[0px] ml-[0px]">
          {[
            { name: "微信好友", icon: MessageSquare, color: "#07C160" },
            { name: "微信群", icon: Layers, color: "#07C160" }, 
            { name: "朋友圈", icon: Share2, color: "#07C160" },
            { name: "保存图片", icon: Save, color: "#FF3B30" }
          ].map((action, i) => (
            <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group/share active:scale-95 transition-transform">
              <div className="w-11 h-11 rounded-full bg-[#252525] border border-white/5 flex items-center justify-center group-hover/share:bg-white group-hover/share:border-white transition-all duration-300 shadow-lg relative overflow-hidden">
                 <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/share:opacity-100 transition-opacity"></div>
                <action.icon className="w-5 h-5 text-gray-500 group-hover/share:text-black transition-colors stroke-[1.5px]" />
              </div>
              <span className="text-[10px] text-gray-500 font-bold group-hover/share:text-white transition-colors">{action.name}</span>
            </div>
          ))}
        </div>

        {/* AI Input Bar */}
        <div className="w-full h-16 bg-black rounded-full flex items-center p-2 pl-6 gap-3 border border-white/10 shadow-inner relative group/input">
          <div className="absolute inset-0 bg-[#CCFF00]/5 rounded-full opacity-0 group-hover/input:opacity-100 transition-opacity pointer-events-none"></div>
          <input 
              type="text" 
              placeholder="输入提示词，如：科技感、商务..." 
              className="flex-1 bg-transparent text-white text-sm placeholder:text-gray-600 focus:outline-none relative z-10"
          />
          <button className="h-full px-6 bg-[#CCFF00] hover:bg-[#b3ff00] active:bg-[#a6e600] rounded-full text-black text-sm font-black flex items-center gap-2 active:scale-95 transition-all shadow-[0_0_20px_-5px_rgba(204,255,0,0.4)] relative z-10 whitespace-nowrap">
              <Sparkles className="w-4 h-4 fill-black/20" />
              AI 换海报
          </button>
        </div>
        
        <p className="text-[10px] text-center text-gray-700 font-mono tracking-wider opacity-60 mt-[5px] mr-[0px] mb-[10px] ml-[0px] mx-[0px] my-[5px]">
          POWERED BY BOSS AI GENERATOR
        </p>
      </div>
    </div>
  );
}
