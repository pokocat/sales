import { LucideIcon } from "lucide-react";

interface IconStyleButtonProps {
  icon: LucideIcon;
  name: string;
  badge?: number | string;
  onClick?: () => void;
}

export function IconStyleButton({
  icon: Icon,
  name,
  badge,
  onClick,
}: IconStyleButtonProps) {
  const isChannelStores = name === "多平台店铺";
  const shouldShowBadge =
    badge !== undefined && badge !== null && badge !== 0 && badge !== "";

  return (
    <button
      type="button"
      className="relative flex flex-col items-center gap-2 text-center active:scale-95 transition-transform"
      onClick={onClick}
    >
      <div
        className={`w-14 h-14 rounded-2xl border shadow-sm flex items-center justify-center ${
          isChannelStores ? "bg-black border-black" : "bg-white border-gray-200"
        }`}
      >
        <Icon
          className={`w-7 h-7 stroke-[1.8px] ${
            isChannelStores ? "text-[#CCFF00]" : "text-black"
          }`}
        />
        {shouldShowBadge && (
          <div className="absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full bg-black text-[#CCFF00] text-[9px] font-black flex items-center justify-center px-1 border-2 border-white z-20">
            {typeof badge === "number" && badge > 99 ? "99+" : badge}
          </div>
        )}
      </div>
      <span className="text-[11px] text-gray-500 font-bold leading-tight">
        {name}
      </span>
    </button>
  );
}
