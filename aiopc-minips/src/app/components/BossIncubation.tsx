import { motion } from "motion/react";
import { 
  Crown, 
  Sparkles, 
  TrendingUp, 
  Award,
  CheckCircle2,
  ArrowRight,
  Zap,
  Target,
  Users,
  DollarSign,
  BarChart3,
  Rocket,
  Star,
  Trophy,
  Shield
} from "lucide-react";

export function BossIncubation() {
  const incubationStages = [
    {
      level: 1,
      title: "创业萌芽期",
      duration: "第1-7天",
      icon: Rocket,
      color: "from-green-500 to-emerald-600",
      tasks: [
        "AI帮你选择创业方向",
        "自动生成商业计划",
        "一键注册公司主体",
        "AI配置供应链系统"
      ],
      milestone: "完成创业基础搭建",
      badge: "青铜创业者",
    },
    {
      level: 2,
      title: "产品孵化期",
      duration: "第8-14天",
      icon: Sparkles,
      color: "from-blue-500 to-cyan-600",
      tasks: [
        "AI智能选品推荐",
        "自动上架优化产品",
        "AI生成营销素材",
        "设置自动化定价"
      ],
      milestone: "首批产品成功上线",
      badge: "白银运营者",
    },
    {
      level: 3,
      title: "渠道商拓展期",
      duration: "第15-21天",
      icon: Users,
      color: "from-purple-500 to-violet-600",
      tasks: [
        "AI自动招募渠道商",
        "智能分配经销权限",
        "设置多层级分润",
        "AI培训渠道团队"
      ],
      milestone: "建立渠道商分销网络",
      badge: "黄金管理者",
    },
    {
      level: 4,
      title: "收益增长期",
      duration: "第22-30天",
      icon: TrendingUp,
      color: "from-amber-500 to-orange-600",
      tasks: [
        "AI优化转化策略",
        "自动处理订单物流",
        "智能数据分析决策",
        "收益自动化分配"
      ],
      milestone: "实现收益持续增长",
      badge: "铂金BOSS",
    },
    {
      level: 5,
      title: "生态扩张期",
      duration: "第30天+",
      icon: Crown,
      color: "from-red-500 to-pink-600",
      tasks: [
        "复制成功商业模式",
        "开启多品类扩张",
        "打造个人品牌IP",
        "实现被动收入"
      ],
      milestone: "成为真正的商业BOSS",
      badge: "钻石BOSS",
    },
  ];

  const bossLevels = [
    { name: "青铜创业者", minRevenue: "0", color: "text-green-600", icon: Shield },
    { name: "白银运营者", minRevenue: "1万", color: "text-blue-600", icon: Star },
    { name: "黄金管理者", minRevenue: "5万", color: "text-purple-600", icon: Award },
    { name: "铂金BOSS", minRevenue: "20万", color: "text-amber-600", icon: Trophy },
    { name: "钻石BOSS", minRevenue: "100万", color: "text-red-600", icon: Crown },
  ];

  const successMetrics = [
    { label: "孵化成功率", value: "96.8%", icon: Target, color: "from-green-500 to-emerald-600" },
    { label: "平均孵化周期", value: "28天", icon: Zap, color: "from-blue-500 to-cyan-600" },
    { label: "首月平均收益", value: "¥18,500", icon: DollarSign, color: "from-purple-500 to-violet-600" },
    { label: "渠道商平均数量", value: "47人", icon: Users, color: "from-amber-500 to-orange-600" },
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-200 mb-4">
            <Crown className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              30天BOSS养成计划
            </span>
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            AI陪你从零到BOSS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            不是简单的创业培训，而是AI全程陪伴的孵化系统。
            <br />
            每个阶段都有清晰目标，每个任务都有AI协助，30天见证你的蜕变。
          </p>
        </motion.div>

        {/* Success Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {successMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative backdrop-blur-xl bg-white/70 rounded-2xl p-6 border border-white/50 shadow-lg text-center group hover:shadow-2xl transition-all"
              >
                <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className={`text-3xl font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent mb-2`}>
                  {metric.value}
                </div>
                <p className="text-sm text-gray-600">{metric.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Incubation Stages Timeline */}
        <div className="relative mb-20">
          {/* Timeline line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 via-purple-500 to-red-500 transform -translate-x-1/2" />

          <div className="space-y-12">
            {incubationStages.map((stage, index) => {
              const Icon = stage.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={stage.level}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`relative grid lg:grid-cols-2 gap-8 items-center ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  {/* Stage card */}
                  <div className={isEven ? '' : 'lg:col-start-2'}>
                    <div className="relative backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/50 shadow-xl hover:shadow-2xl transition-all group">
                      {/* Level badge */}
                      <div className="absolute -top-4 -left-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-xl">
                        <span className="text-2xl font-bold text-white">L{stage.level}</span>
                      </div>

                      {/* Icon */}
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stage.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Title and duration */}
                      <div className="text-center mb-6">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{stage.title}</h3>
                        <p className="text-sm text-gray-500">{stage.duration}</p>
                      </div>

                      {/* Tasks */}
                      <div className="space-y-3 mb-6">
                        {stage.tasks.map((task) => (
                          <div key={task} className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br ${stage.color} flex items-center justify-center`}>
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-sm text-gray-700">{task}</span>
                          </div>
                        ))}
                      </div>

                      {/* Milestone */}
                      <div className={`p-4 rounded-xl bg-gradient-to-r ${stage.color} bg-opacity-10 border border-white/50`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-gray-500 mb-1">里程碑</p>
                            <p className="font-semibold text-gray-900">{stage.milestone}</p>
                          </div>
                          <Award className={`w-6 h-6 bg-gradient-to-r ${stage.color} bg-clip-text text-transparent`} />
                        </div>
                      </div>

                      {/* Badge earned */}
                      <div className="mt-4 text-center">
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${stage.color} text-white font-semibold text-sm shadow-lg`}>
                          <Trophy className="w-4 h-4" />
                          解锁：{stage.badge}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center timeline dot */}
                  <div className="hidden lg:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${stage.color} flex items-center justify-center shadow-2xl border-4 border-white`}>
                      <span className="text-xl font-bold text-white">{stage.duration.split('-')[0]}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* BOSS Levels System */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="relative backdrop-blur-xl bg-white/70 rounded-3xl p-12 border border-white/50 shadow-2xl">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold text-gray-900 mb-3">BOSS等级体系</h3>
              <p className="text-gray-600">随着收益增长，你的BOSS等级也会不断提升</p>
            </div>

            <div className="grid md:grid-cols-5 gap-6">
              {bossLevels.map((level, index) => {
                const Icon = level.icon;
                return (
                  <motion.div
                    key={level.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="text-center group"
                  >
                    <div className="relative mb-4">
                      <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${level.color} bg-opacity-10 border-2 border-current flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className={`w-10 h-10 ${level.color}`} />
                      </div>
                      {index < bossLevels.length - 1 && (
                        <ArrowRight className="hidden md:block absolute top-1/2 -right-8 transform -translate-y-1/2 w-6 h-6 text-gray-300" />
                      )}
                    </div>
                    <h4 className={`font-bold ${level.color} mb-2`}>{level.name}</h4>
                    <p className="text-xs text-gray-500">月收益 {level.minRevenue}+</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative backdrop-blur-xl bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-red-500/10 rounded-3xl p-12 border border-white/50 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-red-500/5" />
            
            <div className="relative text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-white/50 mb-6">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-medium text-amber-600">限时优惠中</span>
              </div>

              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                你也可以成为下一个BOSS
              </h3>
              
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                加入BOSS孵化计划，AI全程陪伴，30天从零到BOSS
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-10 py-5 rounded-xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600" />
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600 opacity-0 group-hover:opacity-100 blur transition-opacity" />
                  <div className="relative flex items-center gap-2 text-white font-semibold text-lg">
                    <Crown className="w-5 h-5" />
                    马上开始孵化
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 rounded-xl bg-white/70 backdrop-blur-sm border border-white/50 font-semibold text-gray-700 hover:bg-white transition-all shadow-lg"
                >
                  预约一对一咨询
                </motion.button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span>7天免费试用</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span>专属AI导师</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span>96.8%孵化成功率</span>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full opacity-20 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br from-red-500 to-pink-600 rounded-full opacity-20 blur-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}