/**
 * 个人中心页面 - 测试版本5（极简+逐步添加）
 */

import { useState } from "react";
import { Phone, Eye, EyeOff } from "lucide-react";

interface ProfilePageProps {
  workspaceRole: "agent" | "supplier" | "platform";
  robotImage: string;
}

export function ProfilePageV5({ workspaceRole, robotImage }: ProfilePageProps) {
  const [showFullPhone, setShowFullPhone] = useState(false);

  const userData = {
    avatar: robotImage,
    wechatName: "赛博Boss_888",
    phone: "13812345678",
    phoneDisplay: "138****5678",
    level: 1,
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      <div className="flex-1 overflow-y-auto p-5">
        <h1 className="text-xl font-bold mb-4">个人中心 V5</h1>
        
        {/* 测试头像 */}
        <div className="mb-4">
          <img
            src={userData.avatar}
            className="w-16 h-16 rounded-full"
            alt="Avatar"
          />
        </div>

        {/* 测试文本 */}
        <div className="mb-4">
          <p className="text-sm">{userData.wechatName}</p>
          <p className="text-xs text-gray-500">等级: {userData.level}</p>
        </div>

        {/* 测试手机号切换 */}
        <div 
          onClick={() => setShowFullPhone(!showFullPhone)}
          className="cursor-pointer bg-gray-100 p-3 rounded"
        >
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span className="text-sm">
              {showFullPhone ? userData.phone : userData.phoneDisplay}
            </span>
            {showFullPhone ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </div>
        </div>
      </div>
    </div>
  );
}
