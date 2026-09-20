import { motion } from "motion/react";
import { 
  Bot, 
  Zap, 
  TrendingUp, 
  Users, 
  Clock, 
  DollarSign,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Target,
  Shield,
  Rocket
} from "lucide-react";

interface OnePersonCompanyProps {
  onStartClick?: () => void;
}

export function OnePersonCompany({ onStartClick }: OnePersonCompanyProps) {
  const benefits = [
    {
      icon: Bot,
      title: "AI数字员工",
      description: "24/7全天候工作，永不疲倦",
      stat: "替代10人团队",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Clock,
      title: "时间自由",
      description: "自动化处理90%工作",
      stat: "每月节省340小时",
      gradient: "from-blue-500 to-teal-500",
    },
    {
      icon: DollarSign,
      title: "成本极低",
      description: "零团队成本，零办公成本",
      stat: "节省95%开支",
      gradient: "from-teal-500 to-green-500",
    },
    {
      icon: TrendingUp,
      title: "收益倍增",
      description: "AI优化转化率和客单价",
      stat: "收益提升5.8倍",
      gradient: "from-orange-500 to-red-500",
    },
  ];

  const journey = [
    {
      step: "01",
      title: "零基础启动",
      description: "无需团队，无需经验，AI引导你完成所有设置",
      icon: Rocket,
    },
    {
      step: "02",
      title: "AI智能运营",
      description: "产品上架、渠道管理、订单处理全自动化",
      icon: Bot,
    },
    {
      step: "03",
      title: "持续增长",
      description: "AI分析数据，优化策略，收益持续增长",
      icon: Target,
    },
    {
      step: "04",
      title: "规模扩张",
      description: "一个人管理千万级供应链生态",
      icon: Sparkles,
    },
  ];

  const features = [
    "AI自动上传优化产品",
    "AI生成所有营销素材",
    "AI自动审核管理渠道商",
    "AI智能分配计算分润",
    "AI自动处理订单物流",
    "AI分析预测市场趋势",
    "24/7全自动化运营",
    "零团队零办公成本",
  ];

  return (
    <section className="px-6 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-teal-100 border border-purple-200 mb-4">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent">
              一人公司模型
            </span>
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            一个人就是一家公司
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AI全自动化运营，让你摆脱团队管理的烦恼，专注于战略决策和业务增长。
            <br />
            这不是梦想，这是AI时代的新商业模式。
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative"
              >
                <div className="relative backdrop-blur-xl bg-white/70 rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-2xl transition-all">
                  <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`} />
                  
                  <div className="relative">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <div className={`text-2xl font-bold bg-gradient-to-r ${benefit.gradient} bg-clip-text text-transparent mb-2`}>
                      {benefit.stat}
                    </div>
                    
                    <h3 className="font-bold text-gray-900 mb-2">{benefit.title}</h3>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </div>
                </div>

                <div className={`absolute inset-0 bg-gradient-to-r ${benefit.gradient} opacity-0 group-hover:opacity-20 blur-xl rounded-2xl transition-opacity -z-10`} />
              </motion.div>
            );
          })}
        </div>

        {/* Journey Timeline */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="relative backdrop-blur-xl bg-white/70 rounded-3xl p-12 border border-white/50 shadow-2xl">
            <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              从零到千万级生态的旅程
            </h3>

            <div className="grid md:grid-cols-4 gap-8 relative">
              {/* Connection line */}
              <div className="hidden md:block absolute top-1/4 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 via-blue-500 to-teal-500" />

              {journey.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="relative"
                  >
                    <div className="text-center">
                      {/* Step number with icon */}
                      <div className="relative inline-block mb-6">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-teal-500 flex items-center justify-center shadow-xl relative z-10">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg font-bold text-sm text-purple-600">
                          {item.step}
                        </div>
                      </div>

                      <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Features Checklist + CTA */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Features checklist */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/50 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                AI为你做的一切
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-teal-500/10 rounded-3xl p-12 border border-white/50 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-teal-500/5" />
              
              <div className="relative">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-white/50 mb-6">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-600">限时优惠</span>
                </div>

                <h3 className="text-4xl font-bold text-gray-900 mb-4">
                  开启你的
                  <br />
                  一人公司时代
                </h3>
                
                <p className="text-lg text-gray-600 mb-8">
                  加入已有3,847位创业者的AI生态，平均每月收益增长5.8倍
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-teal-600" />
                    <span className="text-gray-700">7天免费试用，随时取消</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">专属AI顾问一对一指导</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-purple-600" />
                    <span className="text-gray-700">30分钟完成全部设置</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative w-full px-8 py-5 rounded-xl overflow-hidden"
                  onClick={onStartClick}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600" />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600 opacity-0 group-hover:opacity-100 blur transition-opacity" />
                  <div className="relative flex items-center justify-center gap-2 text-white font-semibold text-lg">
                    马上开始免费试用
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.button>

                <p className="text-sm text-gray-500 text-center mt-4">
                  无需信用卡 · 30秒注册 · 即刻体验
                </p>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-teal-500 to-blue-500 rounded-full opacity-20 blur-3xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}