import { motion } from "motion/react";
import { Home, Layers, Users, ShoppingCart, BarChart3, Sparkles, Bot, Zap } from "lucide-react";

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const navItems = [
    { id: "home", label: "首页", icon: Home },
    { id: "products", label: "AI上货", icon: Zap },
    { id: "dealers", label: "渠道商", icon: Users },
    { id: "orders", label: "订单", icon: ShoppingCart },
    { id: "analytics", label: "数据", icon: BarChart3 },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto">
        {/* Glassmorphism navbar */}
        <div className="backdrop-blur-xl bg-white/70 rounded-2xl shadow-lg border border-white/50 px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600 rounded-xl blur opacity-75" />
                <div className="relative bg-gradient-to-r from-purple-600 to-teal-600 p-2 rounded-xl">
                  <Bot className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="font-bold text-gray-900">一人公司AI生态</h1>
                <p className="text-xs text-gray-500">AI赋能 · 全自动化 · 零团队</p>
              </div>
            </div>

            {/* Nav items */}
            <div className="flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className="relative group"
                  >
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                      isActive 
                        ? 'bg-gradient-to-r from-purple-600 to-teal-600 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-white/50'
                    }`}>
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                    
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600 rounded-xl -z-10 blur"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* User profile */}
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-100 to-teal-100 border border-purple-200">
                <p className="text-sm font-medium bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent">
                  创业者账户
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-teal-600 flex items-center justify-center text-white font-bold shadow-lg">
                A
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}