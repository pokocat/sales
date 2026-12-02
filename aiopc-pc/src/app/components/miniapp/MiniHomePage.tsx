import { useState } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  Package,
  ShoppingCart,
  DollarSign,
  Users,
  Zap,
  Target,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Star,
  Crown,
  Database
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface MiniHomePageProps {
  currentIdentity: 'super-eco' | 'eco' | 'saas' | 'platform';
  onNavigate?: (page: string, data?: any) => void;
}

export function MiniHomePage({ currentIdentity, onNavigate }: MiniHomePageProps) {
  // 数据概览统计
  const stats = [
    { label: '今日销售额', value: '¥24,580', change: '+12.5%', trend: 'up', icon: DollarSign, color: 'green' },
    { label: '待处理订单', value: '38', change: '+5', trend: 'up', icon: ShoppingCart, color: 'orange' },
    { label: '在售商品', value: '256', change: '+12', trend: 'up', icon: Package, color: 'blue' },
    { label: '团队成员', value: '48', change: '+3', trend: 'up', icon: Users, color: 'purple' },
  ];

  // 快捷功能
  const quickActions = [
    { id: 1, label: 'AI选品', icon: Sparkles, gradient: 'from-purple-500 to-pink-500', desc: '智能推荐', page: 'selection' },
    { id: 2, label: 'AI助手', icon: Zap, gradient: 'from-blue-500 to-cyan-500', desc: '智能对话', page: 'ai-workspace' },
    { id: 3, label: '数据分析', icon: BarChart3, gradient: 'from-green-500 to-teal-500', desc: '实时洞察', page: 'data-analysis' },
    { id: 4, label: '供应链', icon: Database, gradient: 'from-orange-500 to-red-500', desc: '库存管理', page: 'supply' },
  ];

  // 待办事项
  const todos = [
    { id: 1, text: '5个新订单待审核', type: 'order', time: '10分钟前', urgent: true },
    { id: 2, text: '12个商品库存不足', type: 'stock', time: '1小时前', urgent: true },
    { id: 3, text: '新供应商申请待处理', type: 'supplier', time: '2小时前', urgent: false },
    { id: 4, text: '月度报表待生成', type: 'report', time: '今天', urgent: false },
  ];

  // 热销商品
  const hotProducts = [
    {
      id: 1,
      name: '玻尿酸精华液套装',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop',
      sales: 328,
      revenue: '¥52,480',
      trend: '+15%'
    },
    {
      id: 2,
      name: '胶原蛋白肽粉',
      image: 'https://images.unsplash.com/photo-1556228852-80980e0e6308?w=200&h=200&fit=crop',
      sales: 256,
      revenue: '¥38,400',
      trend: '+22%'
    },
    {
      id: 3,
      name: '维生素C片剂',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop',
      sales: 189,
      revenue: '¥28,350',
      trend: '+8%'
    },
  ];

  return (
    <div className="pb-4">
      {/* 数据概览卡片 */}
      <div className="px-4 pt-4 pb-3 bg-white">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">数据概览</h2>
          <span className="text-xs text-gray-500">实时更新</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-xl p-3"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className={`w-8 h-8 rounded-lg bg-${stat.color}-100 flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 text-${stat.color}-600`} />
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-3 h-3 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3 text-red-600" />
                    )}
                    <span className={stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="text-xl font-semibold mb-1">{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 快捷功能 */}
      <div className="px-4 py-4 bg-white mt-2">
        <h3 className="font-semibold mb-3">快捷功能</h3>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onNavigate?.(action.page)}
                className="flex flex-col items-center gap-2"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-[10px] text-gray-700 text-center leading-tight">
                  {action.label}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* 待办事项 */}
      <div className="px-4 py-4 bg-white mt-2">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">待办事项</h3>
          <span className="text-xs text-blue-600">查看全部</span>
        </div>
        <div className="space-y-2">
          {todos.map((todo, index) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-3 p-3 rounded-lg border ${
                todo.urgent ? 'bg-orange-50 border-orange-200' : 'bg-gray-50 border-gray-200'
              }`}
            >
              {todo.urgent ? (
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0" />
              ) : (
                <Clock className="w-5 h-5 text-gray-400 flex-shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate">{todo.text}</div>
                <div className="text-xs text-gray-500 mt-0.5">{todo.time}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* 热销商品 */}
      <div className="px-4 py-4 bg-white mt-2">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">热销商品 TOP3</h3>
          <span className="text-xs text-blue-600">查看更多</span>
        </div>
        <div className="space-y-3">
          {hotProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onNavigate?.('product-detail', { productId: product.id })}
              className="flex items-center gap-3 p-3 bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-xl cursor-pointer active:scale-98 transition-transform"
            >
              <div className="relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="absolute -top-1 -left-1 w-5 h-5 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white text-[10px] font-semibold">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate mb-1">{product.name}</div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-gray-600">销量 {product.sales}</span>
                  <span className="text-green-600 font-medium">{product.revenue}</span>
                  <span className="text-blue-600 flex items-center gap-0.5">
                    <ArrowUpRight className="w-3 h-3" />
                    {product.trend}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI推荐横幅 */}
      <div className="px-4 py-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-4 text-white shadow-xl"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span className="font-semibold">AI智能推荐</span>
            </div>
            <span className="text-xs bg-white/20 px-2 py-1 rounded-full">新功能</span>
          </div>
          <p className="text-sm opacity-90 mb-3">
            基于大数据分析，为您推荐12款高潜力商品
          </p>
          <button className="bg-white text-purple-600 px-4 py-2 rounded-lg text-sm font-medium w-full hover:bg-opacity-90 transition-colors">
            立即查看
          </button>
        </motion.div>
      </div>
    </div>
  );
}
