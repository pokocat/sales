/**
 * 个人中心页面 - 测试简化版
 */

import { motion } from "motion/react";
import {
  Crown,
  Settings,
  ChevronRight,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState } from "react";

interface ProfilePageProps {
  workspaceRole: "agent" | "supplier" | "platform";
  robotImage: string;
}

export function ProfilePageTest({ workspaceRole, robotImage }: ProfilePageProps) {
  const [showFullPhone, setShowFullPhone] = useState(false);

  // 用户数据
  const userData = {
    avatar: robotImage,
    wechatName: "赛博Boss_888",
    phone: "13812345678",
    phoneDisplay: "138****5678",
    inviteCode: "ABC888",
    role: workspaceRole === "platform" ? "平台运营" : workspaceRole === "supplier" ? "优质供应商" : "金牌渠道",
    level: 1,
    levelName: "见习创客",
    realm: "觉醒境·初阶",
    totalEarnings: 128500,
    wCoin: 100,
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-50 relative">
      <div className="flex-1 bg-white overflow-y-auto no-scrollbar pb-20">
        {/* 融合个人信息大卡片 */}
        <div className="px-5 mt-4 mb-6">
          <div className="relative bg-gradient-to-br from-black to-gray-900 rounded-[24px] p-5 border border-[#CCFF00]/20 shadow-[0_0_30px_rgba(204,255,0,0.15)] overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#CCFF00]/5 rounded-full blur-3xl"></div>

            {/* 头像 + 基本信息 */}
            <div className="flex items-start gap-3 mb-4 relative z-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#CCFF00] to-[#00FF9D] p-[2.5px] shadow-[0_0_20px_rgba(204,255,0,0.3)] shrink-0">
                <div className="w-full h-full rounded-full bg-black overflow-hidden border-2 border-black">
                  <ImageWithFallback
                    src={userData.avatar}
                    className="w-full h-full object-cover opacity-90"
                    alt="User Avatar"
                  />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <h2 className="text-[16px] font-black text-white truncate">{userData.wechatName}</h2>
                  <span className="bg-[#CCFF00] text-black px-2 py-0.5 rounded-full text-[8px] font-black shrink-0">
                    LV.{userData.level}
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 font-medium">{userData.levelName} · {userData.realm}</p>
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
