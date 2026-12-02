// 供应商统一Header组件 - 赛博朋克黄绿黑风格
import { Bell, ChevronLeft, Settings } from "lucide-react";
import { useSupplier } from "../SupplierContext";
import { motion } from "motion/react";

interface SupplierHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export function SupplierHeader({
  title,
  subtitle,
  showBack = false,
  onBack,
  rightAction,
}: SupplierHeaderProps) {
  const { supplierInfo, unreadMessages } = useSupplier();
  
  const totalUnread = Object.values(unreadMessages).reduce((sum, count) => sum + count, 0);

  return (
    <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30 px-4 pt-3 pb-6">
      {/* 装饰光晕 */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

      <div className="relative z-10 space-y-3">
        {/* 顶部栏 */}
        <div className="flex items-center justify-between">
          {/* 左侧：返回按钮或供应商信息 */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {showBack && onBack ? (
              <button
                onClick={onBack}
                className="w-7 h-7 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-all"
              >
                <ChevronLeft className="w-4 h-4 text-black" />
              </button>
            ) : (
              <img
                src={supplierInfo.avatar}
                alt={supplierInfo.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-black/10"
              />
            )}
            
            <div className="flex-1 min-w-0">
              <h1 className="text-[13px] font-black text-black truncate">{title}</h1>
              {subtitle && (
                <p className="text-[9px] text-black/60">{subtitle}</p>
              )}
            </div>
          </div>

          {/* 右侧：消息通知或自定义操作 */}
          <div className="flex items-center gap-2">
            {rightAction || (
              <>
                {/* 消息通知 */}
                <button className="relative w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-all">
                  <Bell className="w-4 h-4 text-black" />
                  {totalUnread > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[8px] font-black flex items-center justify-center">
                      {totalUnread > 99 ? "99+" : totalUnread}
                    </span>
                  )}
                </button>

                {/* 设置 */}
                <button className="w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-all">
                  <Settings className="w-4 h-4 text-black" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* 认证状态 */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div className={`px-2 py-0.5 rounded-full text-[8px] font-bold ${
              supplierInfo.certificationStatus === "已认证"
                ? "bg-green-500/20 text-green-700 border border-green-500/30"
                : supplierInfo.certificationStatus === "审核中"
                ? "bg-amber-500/20 text-amber-700 border border-amber-500/30"
                : "bg-gray-500/20 text-gray-700 border border-gray-500/30"
            }`}>
              {supplierInfo.certificationStatus}
            </div>
            
            <div className={`px-2 py-0.5 rounded-full text-[8px] font-bold ${
              supplierInfo.level === "战略"
                ? "bg-purple-500/20 text-purple-700 border border-purple-500/30"
                : supplierInfo.level === "优质"
                ? "bg-blue-500/20 text-blue-700 border border-blue-500/30"
                : "bg-gray-500/20 text-gray-700 border border-gray-500/30"
            }`}>
              {supplierInfo.level}供应商
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-[9px] text-black/60 truncate">{supplierInfo.companyName}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
