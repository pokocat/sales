import { motion } from "motion/react";
import {
  TrendingUp,
  Users,
  ShoppingCart,
  Package,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Target,
  Zap,
  Clock,
  Store,
  Award,
  Sparkles,
  AlertCircle,
  CheckCircle,
  BarChart3
} from "lucide-react";

export function PlatformDashboard() {
  return (
    <div className="p-8 space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-500 via-green-500 to-emerald-500 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">平台终端控制台</h1>
                <p className="text-white/90 text-sm mt-1">专注终端销售 · AI赋能增长</p>
              </div>
            </div>
            <p className="text-white/90 text-lg mb-4">
              您的平台正在快速增长！今日已新增 <span className="font-bold text-2xl">23</span> 个渠道商
            </p>
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm">
                <p className="text-xs text-white/80">平台等级</p>
                <p className="font-bold">旗舰平台 Lv.8</p>
              </div>
              <div className="px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm">
                <p className="text-xs text-white/80">运营天数</p>
                <p className="font-bold">156天</p>
              </div>
              <div className="px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm">
                <p className="text-xs text-white/80">AI自动化率</p>
                <p className="font-bold">92%</p>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-white/80 text-sm mb-2">本月目标完成度</p>
            <div className="text-5xl font-bold mb-2">78%</div>
            <div className="w-48 h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full" style={{ width: '78%' }} />
            </div>
            <p className="text-xs text-white/80 mt-2">还差 ¥156K 达成月度目标</p>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: "今日销售额",
            value: "¥45,680",
            change: "+23.5%",
            trend: "up",
            icon: DollarSign,
            gradient: "from-green-500 to-emerald-500",
            bgGradient: "from-green-50 to-emerald-50",
            subtitle: "较昨日"
          },
          {
            label: "活跃渠道商",
            value: "234",
            change: "+12",
            trend: "up",
            icon: Users,
            gradient: "from-blue-500 to-cyan-500",
            bgGradient: "from-blue-50 to-cyan-50",
            subtitle: "本周新增"
          },
          {
            label: "今日订单",
            value: "1,456",
            change: "+18.2%",
            trend: "up",
            icon: ShoppingCart,
            gradient: "from-purple-500 to-pink-500",
            bgGradient: "from-purple-50 to-pink-50",
            subtitle: "订单增长"
          },
          {
            label: "在售商品",
            value: "892",
            change: "+45",
            trend: "up",
            icon: Package,
            gradient: "from-orange-500 to-red-500",
            bgGradient: "from-orange-50 to-red-50",
            subtitle: "本周上架"
          }
        ].map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${metric.bgGradient} rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.gradient} flex items-center justify-center shadow-md`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${
                  metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.trend === 'up' ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  {metric.change}
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{metric.value}</div>
              <div className="text-sm text-gray-600">{metric.label}</div>
              <div className="text-xs text-gray-500 mt-1">{metric.subtitle}</div>
              
              {/* Progress indicator */}
              <div className="mt-4 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                  className={`h-full bg-gradient-to-r ${metric.gradient} rounded-full`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts and Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sales Trend */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-teal-600" />
              7日销售趋势
            </h3>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 rounded-lg bg-teal-100 text-teal-700 text-sm font-semibold">
                销售额
              </button>
              <button className="px-3 py-1 rounded-lg bg-gray-100 text-gray-600 text-sm font-semibold hover:bg-gray-200">
                订单量
              </button>
            </div>
          </div>

          {/* Simple Chart Visualization */}
          <div className="space-y-3">
            {[
              { day: '周一', amount: 35680, percentage: 70 },
              { day: '周二', amount: 42150, percentage: 85 },
              { day: '周三', amount: 38900, percentage: 75 },
              { day: '周四', amount: 45200, percentage: 90 },
              { day: '周五', amount: 51300, percentage: 100 },
              { day: '周六', amount: 48600, percentage: 95 },
              { day: '今日', amount: 45680, percentage: 88 },
            ].map((data, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 text-sm font-semibold text-gray-600">{data.day}</div>
                <div className="flex-1">
                  <div className="h-10 bg-gray-100 rounded-lg overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${data.percentage}%` }}
                      transition={{ delay: index * 0.05 + 0.2, duration: 0.6 }}
                      className="h-full bg-gradient-to-r from-teal-500 to-green-500 rounded-lg flex items-center justify-end pr-3"
                    >
                      <span className="text-xs font-bold text-white">¥{data.amount.toLocaleString()}</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-teal-50 to-green-50 border border-teal-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-teal-600" />
              <span className="font-semibold text-gray-900">周销售额增长 23.5%</span>
            </div>
            <p className="text-sm text-gray-600">
              本周表现优异！周五达到峰值 ¥51,300，建议继续加大推广力度
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          {/* AI Recommendations */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6" />
              <h3 className="font-bold text-lg">AI智能推荐</h3>
            </div>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-white/20 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Target className="w-4 h-4" />
                  <span className="text-sm font-semibold">高潜力选品</span>
                </div>
                <p className="text-xs text-white/90">发现12款热销产品，预计提升35%销量</p>
                <button className="mt-2 text-xs font-semibold text-white underline">
                  立即查看 →
                </button>
              </div>
              <div className="p-3 rounded-lg bg-white/20 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4" />
                  <span className="text-sm font-semibold">渠道商激励方案</span>
                </div>
                <p className="text-xs text-white/90">AI生成最优激励策略，激活沉睡渠道商</p>
                <button className="mt-2 text-xs font-semibold text-white underline">
                  查看方案 →
                </button>
              </div>
            </div>
          </div>

          {/* Platform Status */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-teal-600" />
              平台健康度
            </h3>
            <div className="space-y-3">
              {[
                { label: '订单处理', status: '优秀', value: 98, color: 'green' },
                { label: '渠道商活跃度', status: '良好', value: 85, color: 'blue' },
                { label: '商品库存', status: '正常', value: 75, color: 'teal' },
                { label: '客户满意度', status: '优秀', value: 92, color: 'purple' },
              ].map((item, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 font-medium">{item.label}</span>
                    <span className={`font-semibold text-${item.color}-600`}>{item.status}</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ delay: index * 0.1, duration: 0.8 }}
                      className={`h-full bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Products & Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-600" />
            热销商品 TOP 5
          </h3>
          <div className="space-y-3">
            {[
              { name: '短视频赚钱训练营', sales: 2847, revenue: '¥142,350', trend: '+23%', rank: 1 },
              { name: '社交电商运营课程', sales: 2134, revenue: '¥106,700', trend: '+18%', rank: 2 },
              { name: 'AI工具大礼包', sales: 1956, revenue: '¥97,800', trend: '+31%', rank: 3 },
              { name: '个人品牌打造', sales: 1723, revenue: '¥86,150', trend: '+15%', rank: 4 },
              { name: '私域流量增长', sales: 1589, revenue: '¥79,450', trend: '+12%', rank: 5 },
            ].map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white ${
                  index === 0 ? 'bg-gradient-to-br from-yellow-500 to-orange-500' :
                  index === 1 ? 'bg-gradient-to-br from-gray-400 to-gray-500' :
                  index === 2 ? 'bg-gradient-to-br from-orange-600 to-orange-700' :
                  'bg-gradient-to-br from-gray-300 to-gray-400'
                }`}>
                  {product.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{product.name}</p>
                  <p className="text-xs text-gray-600">销量 {product.sales} · {product.revenue}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-green-600">{product.trend}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-600" />
              最近动态
            </h3>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 border border-green-300">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-green-700">实时</span>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { 
                type: 'order', 
                message: '新订单 #45678 已自动分配', 
                time: '2分钟前', 
                icon: ShoppingCart, 
                color: 'teal',
                status: 'success'
              },
              { 
                type: 'agent', 
                message: '渠道商 张小明 升级为金牌渠道', 
                time: '5分钟前', 
                icon: Users, 
                color: 'blue',
                status: 'success'
              },
              { 
                type: 'product', 
                message: '商品库存预警：3个SKU库存不足', 
                time: '10分钟前', 
                icon: Package, 
                color: 'orange',
                status: 'warning'
              },
              { 
                type: 'revenue', 
                message: 'AI自动分润完成：¥12,450', 
                time: '15分钟前', 
                icon: DollarSign, 
                color: 'green',
                status: 'success'
              },
              { 
                type: 'system', 
                message: '数据同步完成，所有数据已更新', 
                time: '20分钟前', 
                icon: CheckCircle, 
                color: 'purple',
                status: 'success'
              },
            ].map((activity, index) => {
              const Icon = activity.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-lg bg-${activity.color}-100 flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 text-${activity.color}-600`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{activity.time}</span>
                    </div>
                  </div>
                  {activity.status === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0" />
                  )}
                </motion.div>
              );
            })}
          </div>
          <button className="w-full mt-4 py-2 text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors">
            查看所有动态 →
          </button>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="grid md:grid-cols-3 gap-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white text-left shadow-lg hover:shadow-xl transition-all"
        >
          <Package className="w-10 h-10 mb-3" />
          <h4 className="font-bold text-lg mb-1">从SAAS选品</h4>
          <p className="text-sm text-white/90">浏览上级SAAS系统的优质商品</p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xs font-semibold">立即选品</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-left shadow-lg hover:shadow-xl transition-all"
        >
          <Users className="w-10 h-10 mb-3" />
          <h4 className="font-bold text-lg mb-1">邀请渠道商</h4>
          <p className="text-sm text-white/90">发展渠道体系，扩大销售网络</p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xs font-semibold">邀请渠道商</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-teal-500 to-green-500 text-white text-left shadow-lg hover:shadow-xl transition-all"
        >
          <Sparkles className="w-10 h-10 mb-3" />
          <h4 className="font-bold text-lg mb-1">AI生成素材</h4>
          <p className="text-sm text-white/90">一键生成营销素材和文案</p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xs font-semibold">开始创作</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </motion.button>
      </div>
    </div>
  );
}
