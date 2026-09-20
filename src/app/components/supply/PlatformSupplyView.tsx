import { motion } from "motion/react";
import { useState } from "react";
import {
  Store,
  Users,
  TrendingUp,
  ShoppingCart,
  Package,
  DollarSign,
  BarChart3,
  ArrowLeft,
  Plus,
  Eye,
  AlertTriangle,
  CheckCircle,
  Star,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface PlatformSupplyViewProps {
  onBack?: () => void;
}

export function PlatformSupplyView({ onBack }: PlatformSupplyViewProps) {
  const [selectedTab, setSelectedTab] = useState<'products' | 'agents' | 'orders'>('products');

  // 在售产品
  const products = [
    { 
      id: '1', 
      name: '日本进口美白精华液', 
      saasSystem: 'SAAS-001',
      stock: 245,
      sales: 892,
      price: 299,
      profit: 89,
      image: 'https://images.unsplash.com/photo-1643379850623-7eb6442cd262?w=400'
    },
    { 
      id: '2', 
      name: '蓝牙降噪耳机', 
      saasSystem: 'SAAS-001',
      stock: 156,
      sales: 645,
      price: 599,
      profit: 150,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
    },
    { 
      id: '3', 
      name: '有机燕麦片', 
      saasSystem: 'SAAS-008',
      stock: 567,
      sales: 1234,
      price: 89,
      profit: 28,
      image: 'https://images.unsplash.com/photo-1574856344991-aaa31b6f4ce3?w=400'
    },
  ];

  // 渠道商
  const agents = [
    { id: '1', name: '王芳', level: '金牌渠道', sales: 156000, orders: 234, commission: 15600 },
    { id: '2', name: '李明', level: '银牌渠道', sales: 98000, orders: 168, commission: 9800 },
    { id: '3', name: '张伟', level: '普通渠道', sales: 45000, orders: 89, commission: 4500 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-green-50 to-emerald-50 p-6">
      {/* 页面头部 */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          返回多身份视图
        </button>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-teal-200 shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-green-500 flex items-center justify-center shadow-lg">
                <Store className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
                  平台终端控制台
                </h1>
                <p className="text-gray-600 mt-1">管理您的平台供应链 · 选择SAAS供应商</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 核心指标 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">平台GMV</p>
              <p className="text-3xl font-bold">¥2.3M</p>
            </div>
          </div>
          <div className="text-sm opacity-80">平台交易额</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Users className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">渠道商</p>
              <p className="text-3xl font-bold">234</p>
            </div>
          </div>
          <div className="text-sm opacity-80">平台渠道商</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <ShoppingCart className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">平台订单</p>
              <p className="text-3xl font-bold">5.6K</p>
            </div>
          </div>
          <div className="text-sm opacity-80">本平台订单</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Package className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">在售产品</p>
              <p className="text-3xl font-bold">892</p>
            </div>
          </div>
          <div className="text-sm opacity-80">SKU数量</div>
        </motion.div>
      </div>

      {/* 标签页 */}
      <div className="flex gap-2 mb-6">
        {[
          { value: 'products', label: '产品选品', icon: Package },
          { value: 'agents', label: '渠道管理', icon: Users },
          { value: 'orders', label: '订单管理', icon: ShoppingCart },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.value}
              onClick={() => setSelectedTab(tab.value as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                selectedTab === tab.value
                  ? 'bg-gradient-to-r from-teal-500 to-green-500 text-white shadow-lg'
                  : 'bg-white/80 text-gray-700 hover:bg-white border border-gray-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 内容区域 */}
      {selectedTab === 'products' && (
        <div className="space-y-6">
          {/* 库存预警 */}
          <div className="bg-gradient-to-r from-orange-100 to-red-100 border-2 border-orange-300 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-orange-900">库存预警</h3>
                <p className="text-sm text-orange-700">有 3 个产品库存不足，建议及时补货</p>
              </div>
            </div>
          </div>

          {/* 产品列表 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">平台产品库</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-all text-sm font-medium shadow-lg shadow-gray-200">
                <Plus className="w-4 h-4" />
                从 SaaS 选品
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl hover:border-teal-400 transition-all duration-300 flex flex-col"
                >
                  {/* Image Section */}
                  <div className="relative aspect-square bg-gray-50 overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* SaaS Source Badge */}
                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] px-2.5 py-1 rounded-full border border-white/10 flex items-center gap-1">
                        <Store className="w-3 h-3 text-teal-400" />
                        {product.saasSystem}
                    </div>
                    {/* Status Badge */}
                    {product.stock < 200 && (
                        <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded font-bold shadow-sm flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            库存紧缺
                        </div>
                    )}
                  </div>

                  {/* Info Section */}
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-teal-600 transition-colors" title={product.name}>
                        {product.name}
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 my-3 text-xs">
                        <div className="flex flex-col">
                            <span className="text-gray-400 scale-90 origin-left">售价</span>
                            <span className="font-bold text-gray-900 text-sm">¥{product.price}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-400 scale-90 origin-left">预计利润</span>
                            <span className="font-bold text-green-600 text-sm">+¥{product.profit}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-400 scale-90 origin-left">当前库存</span>
                            <span className={`font-bold text-sm ${product.stock < 200 ? 'text-red-500' : 'text-gray-700'}`}>{product.stock}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-400 scale-90 origin-left">累计销量</span>
                            <span className="font-bold text-gray-700 text-sm">{product.sales}</span>
                        </div>
                    </div>

                    <div className="mt-auto flex gap-2 pt-3 border-t border-gray-100">
                        <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-lg text-xs font-bold transition-colors">
                            详情
                        </button>
                        <button className="flex-1 bg-black hover:bg-gray-800 text-white py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1">
                            <Plus className="w-3 h-3" /> 补货
                        </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'agents' && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">渠道商管理</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-green-500 text-white rounded-lg hover:shadow-lg transition-all">
              <Plus className="w-4 h-4" />
              添加渠道商
            </button>
          </div>
          <div className="space-y-4">
            {agents.map((agent, index) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-5 rounded-xl border-2 hover:border-teal-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-100 to-green-100 flex items-center justify-center">
                    <Users className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{agent.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        agent.level === '金牌渠道' ? 'bg-yellow-100 text-yellow-700' :
                        agent.level === '银牌渠道' ? 'bg-gray-200 text-gray-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {agent.level}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-gray-600">销售额</p>
                    <p className="font-semibold text-gray-900">¥{(agent.sales / 1000).toFixed(0)}K</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">订单数</p>
                    <p className="font-semibold text-gray-900">{agent.orders}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">佣金</p>
                    <p className="font-semibold text-green-600">¥{(agent.commission / 1000).toFixed(1)}K</p>
                  </div>
                  <button className="px-4 py-2 bg-teal-100 text-teal-600 rounded-lg hover:bg-teal-200 transition-colors">
                    查看详情
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {selectedTab === 'orders' && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">订单管理</h2>
          <div className="grid grid-cols-4 gap-4 mb-6">
            {[
              { label: '待发货', count: 45, color: 'orange' },
              { label: '已发货', count: 128, color: 'blue' },
              { label: '已完成', count: 892, color: 'green' },
              { label: '售后中', count: 12, color: 'red' },
            ].map((status) => (
              <div key={status.label} className={`p-4 rounded-xl bg-${status.color}-50 border border-${status.color}-200`}>
                <p className={`text-sm text-${status.color}-600 mb-1`}>{status.label}</p>
                <p className={`text-2xl font-bold text-${status.color}-700`}>{status.count}</p>
              </div>
            ))}
          </div>
          <div className="text-center py-8 text-gray-500">
            <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>订单列表功能开发中...</p>
          </div>
        </div>
      )}
    </div>
  );
}
