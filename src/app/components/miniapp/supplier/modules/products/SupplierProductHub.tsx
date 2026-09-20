// 供应商商品中心 - 整合商品列表和营销素材
import { useState } from 'react';
import { motion } from 'motion/react';
import { Package, Image as ImageIcon, BarChart3 } from 'lucide-react';
import { SupplierProductList } from './SupplierProductList';
import { useSupplier } from '../../SupplierContext';

// 动态导入营销素材组件（如果存在）
// import { MiniProductMaterialManagerV2 } from '../../../MiniProductMaterialManagerV2';

interface SupplierProductHubProps {
  initialTab?: 'products' | 'materials' | 'analysis';
}

export function SupplierProductHub({ initialTab = 'products' }: SupplierProductHubProps) {
  const { dashboardData, unreadMessages } = useSupplier();
  const [activeTab, setActiveTab] = useState<'products' | 'materials' | 'analysis'>(initialTab);

  // Tab配置
  const tabs = [
    {
      id: 'products' as const,
      name: '商品列表',
      icon: Package,
      badge: unreadMessages.products,
    },
    {
      id: 'materials' as const,
      name: '营销素材',
      icon: ImageIcon,
      badge: 3, // 待审核素材数量
    },
    {
      id: 'analysis' as const,
      name: '商品分析',
      icon: BarChart3,
      badge: 0,
    },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Tab导航 */}
      <div className="shrink-0 px-4 pt-4 pb-3">
        <div className="bg-white rounded-xl p-1 shadow-sm flex">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 py-2.5 rounded-lg text-[11px] font-black transition-all ${
                  activeTab === tab.id
                    ? 'bg-black text-[#CCFF00] shadow-sm'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5">
                  <Icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </div>
                {tab.badge > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 rounded-full text-white text-[9px] font-black flex items-center justify-center px-1">
                    {tab.badge > 99 ? '99+' : tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab内容 */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'products' && (
          <motion.div
            key="products"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="h-full"
          >
            <SupplierProductList 
              onNavigateToMaterials={() => setActiveTab('materials')}
            />
          </motion.div>
        )}

        {activeTab === 'materials' && (
          <motion.div
            key="materials"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="h-full overflow-y-auto px-4 py-4"
          >
            {/* 营销素材管理 */}
            <div className="space-y-4">
              {/* 头部统计 */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-3">
                  <span className="text-[9px] font-medium text-purple-700 block mb-1">渠道素材</span>
                  <span className="text-[18px] font-black text-purple-700">15</span>
                </div>
                <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-400/30 rounded-xl p-3">
                  <span className="text-[9px] font-medium text-amber-700 block mb-1">待审核</span>
                  <span className="text-[18px] font-black text-amber-700">3</span>
                </div>
                <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-xl p-3">
                  <span className="text-[9px] font-medium text-green-700 block mb-1">下载量</span>
                  <span className="text-[18px] font-black text-green-700">567</span>
                </div>
              </div>

              {/* 提示信息 */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
                <div className="flex items-start gap-2">
                  <ImageIcon className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="text-[11px] font-black text-blue-900 mb-1">营销素材管理</h3>
                    <p className="text-[9px] text-blue-700 leading-relaxed">
                      营销素材功能已集成到独立的素材管理系统中。
                      您可以为每个商品上传海报、文案、视频等推广资料，
                      系统会自动同步给关联渠道商，提升推广效率。
                    </p>
                  </div>
                </div>
              </div>

              {/* 快捷入口 */}
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <ImageIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[13px] font-black text-black mb-0.5">商品营销素材管理系统</h3>
                    <p className="text-[9px] text-gray-600">支持混合模式上传，自动审核流程</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-white/60 rounded-lg p-2">
                    <p className="text-[9px] text-gray-600">基础资料</p>
                    <p className="text-[14px] font-black text-purple-600">8个</p>
                  </div>
                  <div className="bg-white/60 rounded-lg p-2">
                    <p className="text-[9px] text-gray-600">渠道素材</p>
                    <p className="text-[14px] font-black text-pink-600">15个</p>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    // TODO: 跳转到完整的素材管理系统
                    console.log('跳转到MiniProductMaterialManagerV2');
                  }}
                  className="w-full py-2.5 bg-black text-[#CCFF00] rounded-lg text-[11px] font-black hover:shadow-md transition-all"
                >
                  前往素材管理系统 →
                </button>
              </div>

              {/* 最近上传 */}
              <div className="space-y-2">
                <h3 className="text-[13px] font-black text-black">最近上传</h3>
                
                {[
                  {
                    id: '1',
                    name: '智能保温杯 - 春季促销海报',
                    type: '渠道素材',
                    status: '审核中',
                    time: '2小时前',
                    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
                  },
                  {
                    id: '2',
                    name: '蓝牙耳机 - 产品详情图',
                    type: '基础资料',
                    status: '已通过',
                    time: '5小时前',
                    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
                  },
                  {
                    id: '3',
                    name: '花茶礼盒 - 推广视频',
                    type: '渠道素材',
                    status: '已通过',
                    time: '1天前',
                    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
                  },
                ].map((material, index) => (
                  <motion.div
                    key={material.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl p-3 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={material.image}
                        alt={material.name}
                        className="w-12 h-12 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[11px] font-bold text-black truncate mb-1">
                          {material.name}
                        </h4>
                        <div className="flex items-center gap-2">
                          <span className={`px-1.5 py-0.5 text-[8px] font-bold rounded ${
                            material.type === '渠道素材'
                              ? 'bg-purple-100 text-purple-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {material.type}
                          </span>
                          <span className={`px-1.5 py-0.5 text-[8px] font-bold rounded ${
                            material.status === '已通过'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}>
                            {material.status}
                          </span>
                        </div>
                      </div>
                      <span className="text-[9px] text-gray-500 shrink-0">{material.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* 底部占位 */}
              <div className="h-4"></div>
            </div>
          </motion.div>
        )}

        {activeTab === 'analysis' && (
          <motion.div
            key="analysis"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="h-full overflow-y-auto px-4 py-4"
          >
            {/* 商品分析 */}
            <div className="space-y-4">
              {/* 头部统计 */}
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <span className="text-[9px] font-medium text-gray-500 block mb-1">在售商品</span>
                  <span className="text-[20px] font-black text-black">{dashboardData.onSaleProducts}</span>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[8px] text-green-600">↑ 12%</span>
                    <span className="text-[8px] text-gray-400">较上周</span>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <span className="text-[9px] font-medium text-gray-500 block mb-1">总销量</span>
                  <span className="text-[20px] font-black text-black">1.2k</span>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[8px] text-green-600">↑ 23%</span>
                    <span className="text-[8px] text-gray-400">较上周</span>
                  </div>
                </div>
              </div>

              {/* 分类分析 */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-[12px] font-black text-black mb-3">分类销售占比</h3>
                <div className="space-y-2">
                  {[
                    { name: '智能数码', value: 45, color: 'bg-blue-500' },
                    { name: '生活家居', value: 30, color: 'bg-purple-500' },
                    { name: '健康养生', value: 15, color: 'bg-green-500' },
                    { name: '其他', value: 10, color: 'bg-gray-400' },
                  ].map((category) => (
                    <div key={category.name}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold text-black">{category.name}</span>
                        <span className="text-[10px] font-black text-black">{category.value}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${category.color} rounded-full transition-all`}
                          style={{ width: `${category.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 价格区间分析 */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-[12px] font-black text-black mb-3">价格区间分布</h3>
                <div className="space-y-2">
                  {[
                    { range: '¥0-100', count: 8, percent: 25 },
                    { range: '¥100-200', count: 12, percent: 37.5 },
                    { range: '¥200-300', count: 7, percent: 21.9 },
                    { range: '¥300+', count: 5, percent: 15.6 },
                  ].map((item) => (
                    <div key={item.range} className="flex items-center justify-between">
                      <div className="flex items-center gap-2 flex-1">
                        <span className="text-[10px] font-bold text-black w-20">{item.range}</span>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#CCFF00] rounded-full transition-all"
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-[10px] font-black text-black ml-2">{item.count}个</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 供货方式分析 */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-[12px] font-black text-black mb-3">供货方式统计</h3>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { name: '囤货', count: 18, color: 'from-blue-500 to-cyan-500' },
                    { name: '代发', count: 12, color: 'from-purple-500 to-pink-500' },
                    { name: 'CPS', count: 2, color: 'from-green-500 to-emerald-500' },
                  ].map((method) => (
                    <div
                      key={method.name}
                      className={`bg-gradient-to-br ${method.color} rounded-xl p-3 text-center`}
                    >
                      <p className="text-[9px] text-white/80 mb-1">{method.name}</p>
                      <p className="text-[20px] font-black text-white">{method.count}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 底部占位 */}
              <div className="h-4"></div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
