/**
 * 个人中心页面 - 测试版本2（添加ImageWithFallback和motion）
 */

import { motion } from "motion/react";
import {
  Crown,
  Settings,
  ChevronRight,
  Phone,
  Eye,
  EyeOff,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState } from "react";

interface ProfilePageProps {
  workspaceRole: "agent" | "supplier" | "platform";
  robotImage: string;
}

export function ProfilePageV2({ workspaceRole, robotImage }: ProfilePageProps) {
  const [showFullPhone, setShowFullPhone] = useState(false);

  // 用户数据
  const userData = {
    avatar: robotImage,
    wechatName: "赛博Boss_888",
    phone: "13812345678",
    phoneDisplay: "138****5678",
    level: 1,
    levelName: "见习创客",
    realm: "觉醒境·初阶",
    wCoin: 100,
    nextLevelProgress: 5,
  };

  return (
    <div className="flex-1 flex flex-col bg-white relative">
      <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
        {/* 融合个人信息大卡片 */}
        <div className="px-5 mt-4 mb-6">
          <div className="relative bg-gradient-to-br from-black to-gray-900 rounded-[24px] p-5 border border-[#CCFF00]/20 shadow-[0_0_30px_rgba(204,255,0,0.15)] overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#CCFF00]/5 rounded-full blur-3xl"></div>

            {/* 头像 + 基本信息 */}
            <div className="flex items-start gap-3 mb-4 relative z-10">
              {/* 头像 */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#CCFF00] to-[#00FF9D] p-[2.5px] shadow-[0_0_20px_rgba(204,255,0,0.3)] shrink-0">
                <div className="w-full h-full rounded-full bg-black overflow-hidden border-2 border-black">
                  <ImageWithFallback
                    src={userData.avatar}
                    className="w-full h-full object-cover opacity-90"
                    alt="User Avatar"
                  />
                </div>
              </div>

              {/* 右侧信息 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <h2 className="text-[16px] font-black text-white truncate">{userData.wechatName}</h2>
                  <span className="bg-[#CCFF00] text-black px-2 py-0.5 rounded-full text-[8px] font-black shrink-0">
                    LV.{userData.level}
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 font-medium mb-2">{userData.levelName} · {userData.realm}</p>
                
                {/* 手机号 */}
                <div 
                  onClick={() => setShowFullPhone(!showFullPhone)}
                  className="flex items-center gap-1.5 text-gray-300 cursor-pointer group"
                >
                  <Phone className="w-3 h-3" />
                  <span className="text-[11px] font-mono font-medium">
                    {showFullPhone ? userData.phone : userData.phoneDisplay}
                  </span>
                  {showFullPhone ? (
                    <EyeOff className="w-3 h-3 text-gray-400 group-hover:text-gray-300" />
                  ) : (
                    <Eye className="w-3 h-3 text-gray-400 group-hover:text-gray-300" />
                  )}
                </div>
              </div>
            </div>

            {/* W-Coin进度条 */}
            <div className="relative z-10 mb-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[9px] text-gray-400">距离下一级</span>
                <span className="text-[9px] font-mono font-bold text-[#CCFF00]">{userData.nextLevelProgress}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${userData.nextLevelProgress}%` }}
                  transition={{ duration: 1 }}
                  className="h-full bg-gradient-to-r from-[#CCFF00] to-[#00FF9D] rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 功能入口 */}
        <div className="px-5">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {[
              { icon: Settings, label: "系统设置" },
              { icon: Crown, label: "等级中心" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-gray-900" />
                  <span className="text-[13px] font-bold text-gray-900">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
