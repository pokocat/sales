import { motion } from "motion/react";
import { TrendingUp, Users, Package, DollarSign, Bot, Clock, Zap, Target } from "lucide-react";

export function StatsPanel() {
  const stats = [
    {
      label: "AI自动化率",
      value: "92%",
      change: "+18.5%",
      icon: Bot,
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100",
    },
    {
      label: "节省时间",
      value: "340小时/月",
      change: "+28.3%",
      icon: Clock,
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100",
    },
    {
      label: "收益倍增",
      value: "5.8倍",
      change: "+45.7%",
      icon: TrendingUp,
      gradient: "from-teal-500 to-teal-600",
      bgGradient: "from-teal-50 to-teal-100",
    },
    {
      label: "AI处理任务",
      value: "12,847",
      change: "+32.1%",
      icon: Zap,
      gradient: "from-pink-500 to-pink-600",
      bgGradient: "from-pink-50 to-pink-100",
    },
  ];

  return (
    <section className="px-6 pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            
            return (
              <motion.div
                key={stat.label}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative"
              >
                {/* Glassmorphism card */}
                <div className="relative backdrop-blur-xl bg-white/70 rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-2xl transition-all">
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity`} />
                  
                  <div className="relative">
                    {/* Icon */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      
                      {/* Change indicator */}
                      <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-green-100 border border-green-200">
                        <TrendingUp className="w-3 h-3 text-green-600" />
                        <span className="text-xs font-semibold text-green-600">{stat.change}</span>
                      </div>
                    </div>

                    {/* Value */}
                    <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                    
                    {/* Label */}
                    <p className="text-sm text-gray-600">{stat.label}</p>

                    {/* Progress bar */}
                    <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "75%" }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                        className={`h-full bg-gradient-to-r ${stat.gradient}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-20 blur-xl rounded-2xl transition-opacity -z-10`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}