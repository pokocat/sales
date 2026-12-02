// 供应商底部导航 - 赛博朋克黄绿黑风格
import { Home, Package, ShoppingCart, DollarSign, User } from "lucide-react";
import { motion } from "motion/react";

interface NavItem {
  id: string;
  name: string;
  icon: React.ElementType;
  badge?: number;
}

interface SupplierBottomNavProps {
  activeTab: string;
  onChange: (tabId: string) => void;
}

export function SupplierBottomNav({ activeTab, onChange }: SupplierBottomNavProps) {
  const navItems: NavItem[] = [
    { id: "home", name: "首页", icon: Home },
    { id: "products", name: "商品", icon: Package },
    { id: "orders", name: "订单", icon: ShoppingCart, badge: 23 },
    { id: "finance", name: "财务", icon: DollarSign },
    { id: "profile", name: "我的", icon: User },
  ];

  return (
    <div className="bg-white border-t border-gray-200 px-4 py-2 flex items-center justify-around shrink-0 safe-bottom">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className="relative flex flex-col items-center gap-1 py-1 min-w-0 flex-1"
          >
            {/* 图标 */}
            <div className="relative">
              <Icon
                className={`w-5 h-5 transition-all ${
                  isActive ? "text-black" : "text-gray-400"
                }`}
              />
              {item.badge && item.badge > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[14px] h-[14px] bg-red-500 rounded-full text-white text-[8px] font-black flex items-center justify-center px-1">
                  {item.badge > 99 ? "99+" : item.badge}
                </span>
              )}
            </div>

            {/* 文字 */}
            <span
              className={`text-[10px] font-bold transition-all ${
                isActive ? "text-black" : "text-gray-400"
              }`}
            >
              {item.name}
            </span>

            {/* 激活指示器 */}
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#CCFF00]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
