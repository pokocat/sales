import { motion } from "motion/react";
import { useState } from "react";
import {
  Bot,
  Sparkles,
  FileText,
  Image,
  TrendingUp,
  MessageSquare,
  Zap,
  Clock,
  CheckCircle2,
  ArrowRight,
  Wand2,
  Brain,
  Lightbulb,
  Target,
  Video,
  Share2,
  Users,
  Package
} from "lucide-react";

export function EnhancedAIWorkspace() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const aiStats = [
    {
      title: '今日AI处理',
      value: '847',
      subtitle: '任务完成',
      icon: Zap,
      gradient: 'from-purple-500 to-purple-600',
      trend: '+125'
    },
    {
      title: '节省时间',
      value: '12.5小时',
      subtitle: '相当于1.5人工作量',
      icon: Clock,
      gradient: 'from-blue-500 to-blue-600',
      trend: '+3.2h'
    },
    {
      title: 'AI生成素材',
      value: '234',
      subtitle: '图片/文案/视频',
      icon: Wand2,
      gradient: 'from-teal-500 to-teal-600',
      trend: '+89'
    },
    {
      title: '智能优化',
      value: '156',
      subtitle: '产品已优化',
      icon: Brain,
      gradient: 'from-pink-500 to-pink-600',
      trend: '+42'
    },
  ];

  const aiTools = [
    {
      id: 'smart-upload',
      title: 'AI智能上货',
      description: '上传产品图片，AI自动生成标题、描述、卖点、SKU信息',
      icon: Package,
      gradient: 'from-purple-500 to-pink-500',
      features: ['智能识别', '自动优化', '多平台适配', 'SEO优化'],
      automation: '95%',
      avgTime: '2分钟',
      color: 'purple'
    },
    {
      id: 'copywriter',
      title: 'AI文案大师',
      description: '一键生成产品详情、种草文案、朋友圈素材、渠道商话术',
      icon: FileText,
      gradient: 'from-blue-500 to-teal-500',
      features: ['产品文案', '种草内容', '招募话术', '营销邮件'],
      automation: '92%',
      avgTime: '30秒',
      color: 'blue'
    },
    {
      id: 'material-maker',
      title: 'AI素材工厂',
      description: '智能生成产品海报、朋友圈配图、渠道招募物料',
      icon: Image,
      gradient: 'from-teal-500 to-green-500',
      features: ['产品海报', '朋友圈9图', '招募海报', '促销素材'],
      automation: '88%',
      avgTime: '1分钟',
      color: 'teal'
    },
    {
      id: 'video-creator',
      title: 'AI视频制作',
      description: '自动剪辑产品视频、生成短视频脚本、添加字幕特效',
      icon: Video,
      gradient: 'from-orange-500 to-red-500',
      features: ['产品视频', '短视频脚本', '自动字幕', '特效添加'],
      automation: '85%',
      avgTime: '5分钟',
      color: 'orange'
    },
    {
      id: 'data-insights',
      title: 'AI数据分析',
      description: '智能分析销售数据，预测趋势，提供优化建议',
      icon: TrendingUp,
      gradient: 'from-green-500 to-emerald-500',
      features: ['销售预测', '库存优化', '定价策略', '趋势分析'],
      automation: '90%',
      avgTime: '实时',
      color: 'green'
    },
    {
      id: 'social-manager',
      title: 'AI社交管理',
      description: '自动发布朋友圈、社群运营、客户互动、内容推荐',
      icon: Share2,
      gradient: 'from-pink-500 to-purple-500',
      features: ['定时发布', '内容推荐', '互动回复', '数据分析'],
      automation: '93%',
      avgTime: '自动化',
      color: 'pink'
    },
    {
      id: 'agent-recruiter',
      title: 'AI渠道招募',
      description: 'AI自动审核渠道申请、生成招募素材、智能匹配',
      icon: Users,
      gradient: 'from-indigo-500 to-blue-500',
      features: ['智能评分', '自动审核', '招募素材', '精准匹配'],
      automation: '96%',
      avgTime: '即时',
      color: 'indigo'
    },
    {
      id: 'ai-assistant',
      title: 'AI智能助手',
      description: '24小时在线，解答问题、提供建议、辅助决策',
      icon: MessageSquare,
      gradient: 'from-yellow-500 to-orange-500',
      features: ['智能问答', '策略建议', '问题诊断', '学习成长'],
      automation: '24/7',
      avgTime: '秒级响应',
      color: 'yellow'
    },
  ];

  const recentAIActivities = [
    {
      time: '刚刚',
      action: 'AI生成了产品文案',
      detail: '新款运动鞋 - 8个平台文案已优化',
      icon: FileText,
      color: 'blue'
    },
    {
      time: '2分钟前',
      action: 'AI制作了营销素材',
      detail: '生成朋友圈9图 + 产品海报',
      icon: Image,
      color: 'purple'
    },
    {
      time: '5分钟前',
      action: 'AI优化了产品定价',
      detail: '23个产品定价策略已更新',
      icon: TrendingUp,
      color: 'green'
    },
    {
      time: '10分钟前',
      action: 'AI自动审核渠道申请',
      detail: '张三 - 评分95分，已通过',
      icon: Users,
      color: 'pink'
    },
    {
      time: '15分钟前',
      action: 'AI生成短视频脚本',
      detail: '5个产品视频脚本已生成',
      icon: Video,
      color: 'orange'
    },
  ];

  const aiSuggestions = [
    {
      title: '优化产品详情',
      description: '发现12个产品详情页不完整，建议使用AI优化',
      action: '立即优化',
      priority: 'high'
    },
    {
      title: '生成种草素材',
      description: '本周需发布15条朋友圈，AI可自动生成',
      action: '自动生成',
      priority: 'medium'
    },
    {
      title: '审核渠道申请',
      description: '5个渠道申请待审核，AI已完成评分',
      action: '查看详情',
      priority: 'high'
    },
  ];

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">AI智能工作台</h2>
          <p className="text-gray-600 mt-1">AI为你全自动化运营 · 一人即可掌控全局</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200">
          <Bot className="w-5 h-5 text-purple-600" />
          <span className="text-sm font-semibold text-purple-700">AI运行中</span>
          <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse ml-1" />
        </div>
      </div>

      {/* AI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {aiStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="px-2 py-1 rounded-lg bg-green-100 text-green-600 text-xs font-semibold">
                      {stat.trend}
                    </span>
                  </div>

                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 mb-1">{stat.title}</div>
                  <div className="text-xs text-gray-500">{stat.subtitle}</div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* AI Tools */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">AI工具箱</h3>
            <span className="text-sm text-gray-600">一键启动，全自动化运营</span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {aiTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <motion.button
                  key={tool.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedTool(tool.id)}
                  className="group relative"
                >
                  <div className="group/card relative bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(124,58,237,0.12)] hover:border-purple-200 transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden">
                    {/* Decorative Gradient Background on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-transparent to-blue-50/30 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-5">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center shadow-md group-hover/card:scale-110 group-hover/card:rotate-3 transition-all duration-300`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div className="text-right">
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 text-[10px] font-bold mb-1 border border-purple-100">
                            <Zap className="w-3 h-3 fill-current" />
                            {tool.automation}
                          </div>
                          <div className="text-[10px] text-gray-400 font-medium flex items-center justify-end gap-1">
                            <Clock className="w-3 h-3" />
                            {tool.avgTime}
                          </div>
                        </div>
                      </div>
                      
                      <h4 className="font-bold text-gray-900 text-lg mb-2 group-hover/card:text-purple-600 transition-colors">{tool.title}</h4>
                      <p className="text-sm text-gray-500 mb-5 line-clamp-2 leading-relaxed h-10">{tool.description}</p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {tool.features.slice(0, 3).map((feature, i) => (
                          <span key={i} className={`text-[10px] font-medium px-2 py-1 rounded-md bg-gray-50 text-gray-500 border border-gray-100 group-hover/card:border-${tool.color}-200 group-hover/card:bg-${tool.color}-50 group-hover/card:text-${tool.color}-600 transition-colors`}>
                            {feature}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-100 group-hover/card:border-purple-100 transition-colors">
                        <div className="flex -space-x-2">
                          {[...Array(3)].map((_, i) => (
                            <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[8px] text-gray-400">
                              <Users className="w-3 h-3" />
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5 text-purple-600 font-bold text-sm bg-purple-50 pl-3 pr-2 py-1.5 rounded-full group-hover/card:bg-purple-600 group-hover/card:text-white transition-all duration-300">
                          <span>立即使用</span>
                          <div className="bg-white/20 rounded-full p-0.5">
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={`absolute inset-0 bg-gradient-to-r ${tool.gradient} opacity-0 group-hover:opacity-20 blur-xl rounded-2xl transition-opacity -z-10`} />
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* AI Activity Feed */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-purple-600" />
              <h3 className="font-bold text-gray-900">AI实时动态</h3>
            </div>

            <div className="space-y-3">
              {recentAIActivities.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex gap-3"
                  >
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg bg-${activity.color}-100 flex items-center justify-center`}>
                      <Icon className={`w-4 h-4 text-${activity.color}-600`} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-600">{activity.detail}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <button className="w-full mt-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-semibold text-gray-700">
              查看全部动态
            </button>
          </div>

          {/* AI Suggestions */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5" />
              <h3 className="font-bold">AI智能建议</h3>
            </div>

            <div className="space-y-3">
              {aiSuggestions.map((suggestion, index) => (
                <div key={index} className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-sm">{suggestion.title}</h4>
                    {suggestion.priority === 'high' && (
                      <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-xs font-semibold">
                        重要
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-white/90 mb-3">{suggestion.description}</p>
                  <button className="w-full py-2 rounded-lg bg-white/30 hover:bg-white/40 transition-colors text-sm font-semibold backdrop-blur-sm">
                    {suggestion.action}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* AI Performance */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-teal-600" />
              <h3 className="font-bold text-gray-900">AI性能指标</h3>
            </div>

            <div className="space-y-4">
              {[
                { label: '任务完成率', value: 98, color: 'green' },
                { label: '准确度', value: 96, color: 'blue' },
                { label: '响应速度', value: 94, color: 'purple' },
                { label: '用户满意度', value: 99, color: 'pink' },
              ].map((metric, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                    <span className="text-sm font-bold text-gray-900">{metric.value}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.value}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full bg-${metric.color}-500 rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* One Person Company Value */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 rounded-2xl p-8 text-white shadow-2xl">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">一人公司AI生态价值</h3>
            </div>
            
            <p className="text-white/90 mb-6 text-lg">
              通过AI自动化，原本需要10人团队完成的工作，现在你一个人就能轻松搞定。
              AI为你节省90%的时间成本，让你专注于战略决策和业务增长。
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold mb-1">90%</div>
                <div className="text-sm text-white/80">工作自动化率</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold mb-1">10倍</div>
                <div className="text-sm text-white/80">效率提升</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold mb-1">¥0</div>
                <div className="text-sm text-white/80">团队人力成本</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
