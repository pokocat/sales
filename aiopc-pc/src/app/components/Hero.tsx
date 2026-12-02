import { motion } from "motion/react";
import { ArrowRight, Sparkles, TrendingUp, Shield, Bot, Zap, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroProps {
  onStartClick?: () => void;
}

export function Hero({ onStartClick }: HeroProps) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-teal-100 border border-purple-200 mb-6">
              <Bot className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent">
                AI生态数字化系统
              </span>
            </div>

            <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
              打造你的
              <br />
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent">
                一人公司
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              AI全自动化运营，一个人管理整个供应链生态。
              <br />
              从产品上架到订单分润，让AI成为你的数字员工。
            </p>

            {/* Feature highlights */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-white/50 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">AI自动化</p>
                  <p className="text-sm text-gray-500">90%工作自动化</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-white/50 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">一人运营</p>
                  <p className="text-sm text-gray-500">零团队成本</p>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 rounded-xl overflow-hidden"
                onClick={onStartClick}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600 opacity-0 group-hover:opacity-100 blur transition-opacity" />
                <div className="relative flex items-center gap-2 text-white font-semibold">
                  马上开始
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-white/70 backdrop-blur-sm border border-white/50 font-semibold text-gray-700 hover:bg-white transition-all shadow-sm"
              >
                了解更多
              </motion.button>
            </div>
          </motion.div>

          {/* Right - 3D illustration */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative">
              {/* Glassmorphism card with 3D image */}
              <div className="relative backdrop-blur-xl bg-white/40 rounded-3xl p-8 border border-white/50 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-teal-500/10 rounded-3xl" />
                <div className="relative rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1739798790686-e725924d5f62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGlsbHVzdHJhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY0NjI4MTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="3D Illustration"
                    className="w-full h-auto"
                  />
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-32 h-32 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-2xl opacity-80 blur-sm"
              />
              
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 w-40 h-40 rounded-full bg-gradient-to-br from-teal-500 to-blue-600 shadow-2xl opacity-60 blur-sm"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}