import { motion } from "motion/react";
import { 
  Brain, 
  Wand2, 
  Target, 
  CheckCircle2, 
  Sparkles,
  Layers,
  Image as ImageIcon,
  FileText,
  Bot,
  Zap,
  TrendingUp,
  Users
} from "lucide-react";

export function AISection() {
  const aiFeatures = [
    {
      icon: Bot,
      title: "AI自动化运营",
      description: "AI自动处理90%的日常工作，从产品上传到订单管理，完全自动化",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Wand2,
      title: "AI素材生成",
      description: "一键生成主图、详情页、朋友圈、社群种草等所有营销素材，无需设计师",
      gradient: "from-blue-500 to-teal-500",
    },
    {
      icon: TrendingUp,
      title: "AI智能分润",
      description: "自动计算多层级分润，实时结算，无需人工核对，让收益自动增长",
      gradient: "from-teal-500 to-green-500",
    },
    {
      icon: Brain,
      title: "AI决策助手",
      description: "分析市场趋势，预测销售数据，AI给出最优经营策略，助你做对决策",
      gradient: "from-orange-500 to-red-500",
    },
  ];

  const scoreDimensions = [
    { name: "基础信息完整度", score: 95, color: "bg-purple-500" },
    { name: "主图素材完整度", score: 88, color: "bg-blue-500" },
    { name: "详情页完整度", score: 92, color: "bg-teal-500" },
    { name: "朋友圈素材完整度", score: 78, color: "bg-green-500" },
    { name: "社群种草完整度", score: 85, color: "bg-yellow-500" },
    { name: "定价策略完整度", score: 90, color: "bg-orange-500" },
    { name: "产品视频完整度", score: 82, color: "bg-red-500" },
    { name: "SKU信息完整度", score: 94, color: "bg-pink-500" },
  ];

  return (
    <section className="px-6 pb-20">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 mb-4">
            <Zap className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI赋能一人公司
            </span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            让AI成为你的数字员工
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            从产品到营销，从渠道商到分润，AI全自动化，你只需专注战略
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - AI Features */}
          <div className="space-y-6">
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon;
              
              return (
                <motion.div
                  key={feature.title}
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 10, transition: { duration: 0.2 } }}
                  className="group"
                >
                  <div className="relative backdrop-blur-xl bg-white/70 rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600">
                          {feature.description}
                        </p>
                      </div>

                      {/* Check icon */}
                      <CheckCircle2 className="flex-shrink-0 w-6 h-6 text-green-500" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right - 8 Score Dimensions */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/50 shadow-2xl">
              {/* Layout: Left side (title + score card) | Right side (8 score bars) */}
              <div className="flex gap-8">
                {/* Left - Header and Overall Score Card */}
                <div className="w-64 flex-shrink-0 space-y-6">
                  {/* Header */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                      <Layers className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">8大评分维度</h3>
                      <p className="text-sm text-gray-600">AI智能评估</p>
                    </div>
                  </div>

                  {/* Overall score square card */}
                  <div className="w-full aspect-square">
                    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white flex flex-col justify-between shadow-xl p-[24px] mx-[0px] my-[60px]">
                      <div className="flex items-center justify-between">
                        <p className="text-sm opacity-90">综合评分</p>
                        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <Sparkles className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-5xl font-bold mb-2">88.5%</p>
                        <div className="flex items-center justify-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>可以发布</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right - 8 Score bars */}
                <div className="flex-1 space-y-5">
                  {scoreDimensions.map((dimension, index) => (
                    <motion.div
                      key={dimension.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">
                          {dimension.name}
                        </span>
                        <span className="text-sm font-bold text-gray-900">
                          {dimension.score}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${dimension.score}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.05 + 0.2 }}
                          className={`h-full ${dimension.color} rounded-full relative`}
                        >
                          <div className="absolute inset-0 bg-white/30 animate-pulse" />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold shadow-xl"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm">AI已优化</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="relative backdrop-blur-xl bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-teal-500/10 rounded-3xl p-12 border border-white/50 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-teal-500/5" />
            
            <div className="relative">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                一个人 = 完整的商业系统
              </h3>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                AI自动处理产品、渠道商、订单、分润，你只需要做决策
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-10 py-4 rounded-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 blur transition-opacity" />
                <div className="relative flex items-center gap-2 text-white font-semibold text-lg">
                  <Bot className="w-5 h-5" />
                  体验AI自动化运营
                </div>
              </motion.button>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 opacity-10 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-teal-500 to-blue-500 opacity-10 blur-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}