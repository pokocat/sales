// 供应商统计卡片组件 - 赛博朋克黄绿黑风格
import { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

interface SupplierStatCardProps {
  icon: LucideIcon;
  iconColor?: string;
  label: string;
  value: string | number;
  subValue?: string;
  trend?: "up" | "down";
  trendValue?: string;
  onClick?: () => void;
  gradient?: boolean;
}

export function SupplierStatCard({
  icon: Icon,
  iconColor = "text-[#CCFF00]",
  label,
  value,
  subValue,
  trend,
  trendValue,
  onClick,
  gradient = false,
}: SupplierStatCardProps) {
  const cardClass = gradient
    ? "bg-gradient-to-br from-black/40 to-black/20 border border-[#CCFF00]/30"
    : "bg-white border border-gray-200";

  return (
    <motion.div
      whileTap={onClick ? { scale: 0.98 } : undefined}
      onClick={onClick}
      className={`${cardClass} rounded-xl p-3 shadow-sm ${
        onClick ? "cursor-pointer hover:shadow-md transition-all" : ""
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        {/* 图标 */}
        <div
          className={`w-8 h-8 rounded-lg ${
            gradient ? "bg-[#CCFF00]/20" : "bg-gray-100"
          } flex items-center justify-center shrink-0`}
        >
          <Icon className={`w-4 h-4 ${gradient ? "text-[#CCFF00]" : iconColor}`} />
        </div>

        {/* 趋势 */}
        {trend && trendValue && (
          <div
            className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[8px] font-bold ${
              trend === "up"
                ? "bg-green-50 text-green-600"
                : "bg-red-50 text-red-600"
            }`}
          >
            {trend === "up" ? "↑" : "↓"}
            {trendValue}
          </div>
        )}
      </div>

      {/* 标签 */}
      <p
        className={`text-[9px] font-medium mb-1 ${
          gradient ? "text-[#CCFF00]/60" : "text-gray-500"
        }`}
      >
        {label}
      </p>

      {/* 数值 */}
      <div className="flex items-baseline gap-1">
        <span
          className={`text-[18px] font-black ${
            gradient ? "text-[#CCFF00]" : "text-black"
          }`}
        >
          {value}
        </span>
        {subValue && (
          <span
            className={`text-[9px] font-medium ${
              gradient ? "text-[#CCFF00]/60" : "text-gray-400"
            }`}
          >
            {subValue}
          </span>
        )}
      </div>
    </motion.div>
  );
}
