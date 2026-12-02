import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Monitor,
  Layout,
  Palette,
  Users,
  Compass,
  Search,
  Heart,
  MessageSquare,
  Share2,
  Bookmark,
  Settings,
  Bell,
  ChevronRight,
  Star,
  MapPin,
  Phone
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { MiniWeightMonitor } from "./MiniWeightMonitor";
import { MiniWeightPlan } from "./MiniWeightPlan";
import { MiniWeightMall } from "./MiniWeightMall";

// Mock Data for Discovery (KOC/Community)
const discoveryPosts = [
  {
    id: 1,
    title: "我的 30 天减脂记录 💪 瘦了10斤！",
    author: "Alice 健身",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxwb3J0cmFpdHxlbnwxfHx8fDE3Njk1MzA5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxneW0lMjBzZWxmaWV8ZW58MXx8fHwxNzY5NTMwOTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: "1.2k"
  },
  {
    id: 2,
    title: "科学饮食：低卡也可以很好吃 🥗",
    author: "营养师 Chen",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdHxlbnwxfHx8fDE3Njk1MzA5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxoZWFsdGh5JTIwZm9vZHxlbnwxfHx8fDE3Njk1MzA5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: "890"
  },
  {
    id: 3,
    title: "ONDA 溶脂初体验，效果惊人 😲",
    author: "美妆博主 Coco",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxwb3J0cmFpdHxlbnwxfHx8fDE3Njk1MzA5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZXxlbnwxfHx8fDE3Njk1MzA5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: "2.5k"
  },
  {
    id: 4,
    title: "居家燃脂运动，每天20分钟 🔥",
    author: "Keep Moving",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdHxlbnwxfHx8fDE3Njk1MzA5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzfGVufDF8fHx8MTc2OTUzMDkxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: "1.5k"
  }
];

function MiniWeightDiscovery() {
  return (
    <div className="p-4 pb-24">
      {/* Search & Tags */}
      <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
        {["推荐", "关注", "减脂餐", "运动打卡", "黑科技", "避坑指南"].map((tag, i) => (
           <span key={i} className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-bold ${i === 0 ? 'bg-black text-[#CCFF00]' : 'bg-gray-100 text-gray-500'}`}>
             {tag}
           </span>
        ))}
      </div>

      {/* Masonry Layout */}
      <div className="columns-2 gap-4 space-y-4">
        {discoveryPosts.map((post) => (
          <div key={post.id} className="break-inside-avoid bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 mb-4 group cursor-pointer">
            <div className="relative">
               <ImageWithFallback src={post.image} className="w-full h-auto object-cover" />
               <div className="absolute top-2 right-2 bg-black/50 backdrop-blur text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1">
                  <Heart className="w-3 h-3" /> {post.likes}
               </div>
            </div>
            <div className="p-2.5">
               <h3 className="font-bold text-sm text-gray-900 leading-snug mb-2 line-clamp-2">
                 {post.title}
               </h3>
               <div className="flex items-center gap-1.5">
                  <ImageWithFallback src={post.avatar} className="w-5 h-5 rounded-full object-cover" />
                  <span className="text-[10px] text-gray-500 line-clamp-1">{post.author}</span>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniWeightProfile() {
  return (
    <div className="pb-24">
       {/* Header Profile Card */}
       <div className="bg-black text-white p-6 pt-8 rounded-b-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#CCFF00] rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
          
          <div className="flex items-center gap-4 relative z-10 mb-6">
             <div className="w-16 h-16 rounded-full border-2 border-[#CCFF00] p-0.5">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxkb2N0b3J8ZW58MXx8fHwxNzY5NTMwOTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                  className="w-full h-full rounded-full object-cover bg-gray-800"
                />
             </div>
             <div>
                <h2 className="text-xl font-bold">Dr. Sarah Li</h2>
                <p className="text-xs text-[#CCFF00] font-mono mb-1">首席体重管理医师</p>
                <div className="flex gap-2 text-[10px] text-gray-400">
                   <span>从业 12 年</span>
                   <span>|</span>
                   <span>案例 5000+</span>
                </div>
             </div>
             <div className="ml-auto">
                <Settings className="w-5 h-5 text-gray-400" />
             </div>
          </div>

          <div className="flex justify-between gap-2">
             {[
               { label: "我的方案", value: "3" },
               { label: "优惠券", value: "8" },
               { label: "积分", value: "1,250" },
               { label: "收藏", value: "24" }
             ].map((item, i) => (
               <div key={i} className="flex-1 bg-white/10 backdrop-blur rounded-xl p-2 text-center">
                  <div className="font-bold font-mono text-lg">{item.value}</div>
                  <div className="text-[10px] text-gray-400">{item.label}</div>
               </div>
             ))}
          </div>
       </div>

       {/* Menu List */}
       <div className="px-4 -mt-4 relative z-20 space-y-3">
          <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
             {[
               { icon: Calendar, label: "预约记录", badge: "" },
               { icon: FileText, label: "体测报告", badge: "New" },
               { icon: Heart, label: "健康档案", badge: "" }
             ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                         <item.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-gray-700">{item.label}</span>
                   </div>
                   <div className="flex items-center gap-2">
                      {item.badge && <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full">{item.badge}</span>}
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                   </div>
                </div>
             ))}
          </div>

          <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
             {[
               { icon: MessageSquare, label: "我的评价" },
               { icon: Phone, label: "联系客服" },
               { icon: Share2, label: "分享给朋友" }
             ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                         <item.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-gray-700">{item.label}</span>
                   </div>
                   <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
             ))}
          </div>
       </div>
    </div>
  );
}

// Map components for simpler imports
import { Calendar, FileText } from "lucide-react"; 

interface MiniWeightManagementProps {
  onBack: () => void;
}

export function MiniWeightManagement({ onBack }: MiniWeightManagementProps) {
  const [activeTab, setActiveTab] = useState<"monitor" | "plan" | "mall" | "discovery" | "profile">("monitor");

  const getTitle = () => {
    switch(activeTab) {
      case "monitor": return "体重管理";
      case "plan": return "AI 方案";
      case "mall": return "严选商城";
      case "discovery": return "发现";
      case "profile": return "个人中心";
      default: return "";
    }
  };

  return (
    <div className="h-full bg-white flex flex-col relative overflow-hidden">
      {/* Header - Only show if not in Mall (Mall has its own search header) and not Profile (Profile has custom header) */}
      {activeTab !== 'mall' && activeTab !== 'profile' && (
        <div className="flex items-center px-4 py-3 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-30">
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="flex-1 text-center font-bold text-gray-900 text-lg mr-8">
            {getTitle()}
          </h1>
        </div>
      )}
      
      {/* Back button for Mall/Profile since they hide main header */}
      {(activeTab === 'mall' || activeTab === 'profile') && (
         <button
            onClick={onBack}
            className="absolute top-3 left-4 w-8 h-8 flex items-center justify-center rounded-full bg-black/10 backdrop-blur hover:bg-black/20 z-40 text-white transition-colors"
         >
            <ArrowLeft className="w-5 h-5" />
         </button>
      )}

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-hidden bg-white">
          {activeTab === 'mall' ? (
             <MiniWeightMall />
          ) : (
             <div className="h-full overflow-y-auto no-scrollbar">
                {activeTab === 'monitor' && <MiniWeightMonitor />}
                {activeTab === 'plan' && <MiniWeightPlan />}
                {activeTab === 'discovery' && <MiniWeightDiscovery />}
                {activeTab === 'profile' && <MiniWeightProfile />}
             </div>
          )}
      </div>

      {/* Bottom Navigation Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 pb-6 pt-2 flex justify-between items-end z-40">
        
        {/* Tab 1: Monitor (Management) */}
        <div 
          onClick={() => setActiveTab("monitor")}
          className="flex flex-col items-center gap-1 min-w-[3.5rem] cursor-pointer group"
        >
          <div className="relative">
            <Monitor 
              className={`w-6 h-6 transition-all group-active:scale-90 ${activeTab === 'monitor' ? 'text-black fill-black/10' : 'text-gray-300'}`} 
              strokeWidth={activeTab === 'monitor' ? 2.5 : 2} 
            />
            {activeTab === 'monitor' && <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#CCFF00] rounded-full border border-white"></span>}
          </div>
          <span className={`text-[10px] font-bold transition-colors ${activeTab === 'monitor' ? 'text-black' : 'text-gray-400'}`}>
            管理
          </span>
        </div>

        {/* Tab 2: Plan */}
        <div 
          onClick={() => setActiveTab("plan")}
          className="flex flex-col items-center gap-1 min-w-[3.5rem] cursor-pointer group"
        >
          <div className="relative">
             <Layout 
               className={`w-6 h-6 transition-all group-active:scale-90 ${activeTab === 'plan' ? 'text-black fill-black/10' : 'text-gray-300'}`} 
               strokeWidth={activeTab === 'plan' ? 2.5 : 2} 
             />
          </div>
          <span className={`text-[10px] font-bold transition-colors ${activeTab === 'plan' ? 'text-black' : 'text-gray-400'}`}>
            方案
          </span>
        </div>

        {/* Tab 3: Mall (Center) */}
        <div 
          onClick={() => setActiveTab("mall")}
          className="flex flex-col items-center gap-1 min-w-[3.5rem] cursor-pointer group"
        >
          <div className={`rounded-full p-2 -mt-6 shadow-lg group-active:scale-90 transition-all border-4 border-white
             ${activeTab === 'mall' ? 'bg-[#CCFF00] shadow-[#CCFF00]/40' : 'bg-black shadow-black/20'}`}>
             <Palette 
               className={`w-6 h-6 ${activeTab === 'mall' ? 'text-black' : 'text-white'}`} 
               strokeWidth={2} 
             />
          </div>
          <span className={`text-[10px] font-bold transition-colors ${activeTab === 'mall' ? 'text-black' : 'text-gray-400'}`}>
            严选
          </span>
        </div>

        {/* Tab 4: Discovery */}
        <div 
          onClick={() => setActiveTab("discovery")}
          className="flex flex-col items-center gap-1 min-w-[3.5rem] cursor-pointer group"
        >
          <div className="relative">
             <Compass 
               className={`w-6 h-6 transition-all group-active:scale-90 ${activeTab === 'discovery' ? 'text-black fill-black/10' : 'text-gray-300'}`} 
               strokeWidth={activeTab === 'discovery' ? 2.5 : 2} 
             />
          </div>
          <span className={`text-[10px] font-bold transition-colors ${activeTab === 'discovery' ? 'text-black' : 'text-gray-400'}`}>
            发现
          </span>
        </div>

        {/* Tab 5: Profile */}
        <div 
          onClick={() => setActiveTab("profile")}
          className="flex flex-col items-center gap-1 min-w-[3.5rem] cursor-pointer group"
        >
           <div className="relative">
             <Users 
               className={`w-6 h-6 transition-all group-active:scale-90 ${activeTab === 'profile' ? 'text-black fill-black/10' : 'text-gray-300'}`} 
               strokeWidth={activeTab === 'profile' ? 2.5 : 2} 
             />
           </div>
          <span className={`text-[10px] font-bold transition-colors ${activeTab === 'profile' ? 'text-black' : 'text-gray-400'}`}>
            我的
          </span>
        </div>
      </div>
    </div>
  );
}
