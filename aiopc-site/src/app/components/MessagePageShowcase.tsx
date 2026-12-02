// 消息页面展示组件 - 用于独立预览
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Home, MessageSquare, User, Settings, Sparkles } from "lucide-react";
import { MiniMessagePage } from "./miniapp/MiniMessagePage";

interface MessagePageShowcaseProps {
  onBackToHome?: () => void;
}

export const MessagePageShowcase: React.FC<MessagePageShowcaseProps> = ({
  onBackToHome,
}) => {
  const [activeTab, setActiveTab] = useState("message");

  const handleNavigate = (page: string) => {
    console.log("Navigate to:", page);
    // 这里可以添加页面导航逻辑
  };

  const handleChatClick = (message: any) => {
    console.log("Chat clicked:", message);
    // 这里可以添加聊天详情页导航逻辑
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* 顶部标题栏 */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <button
          onClick={onBackToHome}
          className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-bold text-sm">返回首页</span>
        </button>
        <h1 className="text-base font-black text-black">
          Boss搞钱控制台 - 消息页
        </h1>
        <div className="w-20"></div>
      </div>

      {/* 手机预览容器 */}
      <div className="flex items-center justify-center py-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* 手机外壳 */}
          <div className="relative bg-black rounded-[50px] p-3 shadow-2xl">
            {/* 刘海 */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-50"></div>

            {/* 屏幕区域 */}
            <div className="bg-white rounded-[42px] overflow-hidden w-[375px] h-[750px] relative">
              {/* 消息页面内容 */}
              <MiniMessagePage
                onNavigate={handleNavigate}
                onChatClick={handleChatClick}
              />

              {/* 底部Tab导航栏 */}
              <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 flex justify-around items-center h-[70px] z-50">
                <TabButton
                  icon={Home}
                  label="首页"
                  active={activeTab === "home"}
                  onClick={() => setActiveTab("home")}
                />
                <TabButton
                  icon={MessageSquare}
                  label="消息"
                  active={activeTab === "message"}
                  onClick={() => setActiveTab("message")}
                  badge={19}
                />
                <TabButton
                  icon={Sparkles}
                  label="AI工作台"
                  active={activeTab === "ai"}
                  onClick={() => setActiveTab("ai")}
                />
                <TabButton
                  icon={User}
                  label="我的"
                  active={activeTab === "profile"}
                  onClick={() => setActiveTab("profile")}
                />
                <TabButton
                  icon={Settings}
                  label="设置"
                  active={activeTab === "settings"}
                  onClick={() => setActiveTab("settings")}
                />
              </div>
            </div>
          </div>

          {/* 设备信息标签 */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-black text-[#CCFF00] text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
            iPhone 15 Pro Max
          </div>
        </motion.div>
      </div>

      {/* 说明文字 */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-black text-black mb-4 flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[#CCFF00]" />
            消息页面设计说明
          </h2>
          <div className="space-y-3 text-sm text-gray-600">
            <p>
              <strong className="text-black">• 设计风格：</strong>
              极客风 + 卡片式 + 成长主题，采用荧光黄（#CCFF00）作为主题色
            </p>
            <p>
              <strong className="text-black">• 核心功能：</strong>
              待办任务提醒 + AI助手消息列表，整合Boss养成体系的主交互入口
            </p>
            <p>
              <strong className="text-black">• AI助手团队：</strong>
              6个角色（小财神、Boss小秘、心心、陈院长、买买、小法师），各司其职
            </p>
            <p>
              <strong className="text-black">• 交互亮点：</strong>
              横向滚动待办卡片、动态脉冲角标、黄色底纹强调、3D卡通头像
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Tab按钮组件
interface TabButtonProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: number;
}

const TabButton: React.FC<TabButtonProps> = ({
  icon: Icon,
  label,
  active,
  onClick,
  badge,
}) => {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all relative ${
        active
          ? "text-black"
          : "text-gray-400 hover:text-gray-600"
      }`}
    >
      <div className="relative">
        <Icon className="w-5 h-5" />
        {badge && badge > 0 && (
          <div className="absolute -top-1.5 -right-1.5 min-w-[16px] h-[16px] bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1">
            {badge > 99 ? "99+" : badge}
          </div>
        )}
      </div>
      <span className={`text-[10px] font-bold ${active ? "text-black" : "text-gray-500"}`}>
        {label}
      </span>
    </button>
  );
};

export default MessagePageShowcase;