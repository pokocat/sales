import { motion } from "motion/react";
import { 
  Layers, 
  Users, 
  ShoppingCart, 
  BarChart3, 
  Sparkles, 
  Globe, 
  Shield, 
  Zap,
  Image as ImageIcon,
  Bot,
  Wand2,
  Brain,
  Rocket
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function FeatureCards() {
  const features = [
    {
      title: "AI智能上货",
      description: "一键上传产品，AI自动优化8大维度，生成所有营销素材，一个人完成团队的工作",
      icon: Wand2,
      image: "https://images.unsplash.com/photo-1735116356965-ad5b323d1af8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGNvbG9yZnVsJTIwc2hhcGVzfGVufDF8fHx8MTc2NDYwNzc4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-purple-500 to-pink-500",
      features: ["AI自动填充", "素材自动生成", "零人工干预"]
    },
    {
      title: "AI代理管理",
      description: "AI自动审核代理申请，智能分配权限，自动计算分润，无需人工管理",
      icon: Bot,
      image: "https://images.unsplash.com/photo-1666302707255-13651d539be5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGFic3RyYWN0JTIwZ2VvbWV0cmljfGVufDF8fHx8MTc2NDYyODE0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-blue-500 to-teal-500",
      features: ["AI自动审核", "智能分润", "零人工成本"]
    },
    {
      title: "AI订单处理",
      description: "从下单到发货全自动化，AI智能调度库存，自动跟踪物流，一切尽在掌控",
      icon: Rocket,
      image: "https://images.unsplash.com/photo-1687618083947-691b6c4adb4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkaWVudCUyMGJhY2tncm91bmQlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NjQ1NzU4MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-teal-500 to-green-500",
      features: ["全自动处理", "智能调度", "实时追踪"]
    },
    {
      title: "AI数据洞察",
      description: "AI分析海量数据，预测市场趋势，自动生成商业报告，做出最优决策",
      icon: Brain,
      image: "https://images.unsplash.com/photo-1739798790686-e725924d5f62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGlsbHVzdHJhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY0NjI4MTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-orange-500 to-red-500",
      features: ["AI预测", "自动报告", "智能决策"]
    },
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-teal-100 border border-purple-200 mb-4">
            <Bot className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent">
              AI数字员工
            </span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            一个人 = 一支团队
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            AI全自动化处理，让你专注于战略决策，其他交给AI
          </p>
        </motion.div>

        {/* Feature cards grid */}
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <motion.div
                key={feature.title}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative aspect-square"
              >
                {/* Glassmorphism card */}
                <div className="relative backdrop-blur-xl bg-white/70 rounded-3xl overflow-hidden border border-white/50 shadow-lg hover:shadow-2xl transition-all h-full flex flex-col">
                  {/* Image section */}
                  <div className="relative flex-1 overflow-hidden">
                    <ImageWithFallback
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Gradient overlay */}
                    <div className={`absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-br ${feature.gradient} opacity-60 mix-blend-multiply`} />
                    
                    {/* Icon */}
                    <div className="absolute top-4 left-4">
                      <div className="w-10 h-10 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl">
                        <Icon className="w-5 h-5 text-gray-900" />
                      </div>
                    </div>
                  </div>

                  {/* Content section */}
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-xs mb-2 line-clamp-2">
                      {feature.description}
                    </p>

                    {/* Feature tags */}
                    <div className="flex flex-wrap gap-1 mb-2">
                      {feature.features.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white/50 backdrop-blur-sm border border-white/50 text-xs text-gray-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA button */}
                    <button className={`w-full py-1.5 rounded-lg bg-gradient-to-r ${feature.gradient} text-white text-xs font-semibold hover:shadow-lg transition-all`}>
                      了解详情
                    </button>
                  </div>

                  {/* Decorative corner */}
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feature.gradient} opacity-10 blur-2xl`} />
                </div>

                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-20 blur-xl rounded-3xl transition-opacity -z-10`} />
              </motion.div>
            );
          })}
        </div>

        {/* Additional features grid */}
        <div className="grid md:grid-cols-4 gap-6 mt-12">
          {[
            { icon: Globe, title: "跨境支持", desc: "全球化部署" },
            { icon: Shield, title: "安全保障", desc: "数据加密" },
            { icon: Zap, title: "高性能", desc: "毫秒级响应" },
            { icon: ImageIcon, title: "AI素材", desc: "智能生成" },
          ].map((item, index) => {
            const Icon = item.icon;
            
            return (
              <motion.div
                key={item.title}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="backdrop-blur-xl bg-white/70 rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all text-center group"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500 to-teal-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}