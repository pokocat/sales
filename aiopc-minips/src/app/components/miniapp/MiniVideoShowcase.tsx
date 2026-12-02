// 视频号橱窗 - 商品管理/视频管理/数据分析
import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Video,
  ShoppingBag,
  BarChart3,
  Play,
  Eye,
  Heart,
  Share2,
  TrendingUp,
  Package,
  Sparkles,
  ArrowUpDown,
  Filter,
  Clock,
  DollarSign,
  Users,
  Plus,
  Link2,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

interface MiniVideoShowcaseProps {
  onBack: () => void;
}

export function MiniVideoShowcase({ onBack }: MiniVideoShowcaseProps) {
  const [activeTab, setActiveTab] = React.useState<"products" | "videos" | "analytics">("products");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<"sales" | "views" | "new" | "price">("sales");
  const [showFilters, setShowFilters] = React.useState(false);
  const [analyticsRange, setAnalyticsRange] = React.useState<'7d' | '30d'>('7d');

  // 模拟橱窗商品数据
  const showcaseProducts = [
    {
      id: "p1",
      name: "爆款智能手表 - 运动健康监测",
      price: 299,
      sales: 1580,
      stock: 856,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
      linkedVideos: 3,
      views: 125000,
      status: "active",
    },
    {
      id: "p2",
      name: "无线蓝牙耳机 - 降噪音质王者",
      price: 199,
      sales: 2340,
      stock: 1200,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
      linkedVideos: 5,
      views: 268000,
      status: "active",
    },
    {
      id: "p3",
      name: "便携充电宝 - 20000mAh超大容量",
      price: 89,
      sales: 3200,
      stock: 450,
      image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400",
      linkedVideos: 2,
      views: 98000,
      status: "active",
    },
  ];

  // 模拟视频数据
  const videos = [
    {
      id: "v1",
      title: "智能手表测评 - 运动达人必备神器",
      cover: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400",
      views: 125000,
      likes: 8500,
      comments: 560,
      shares: 320,
      duration: "02:35",
      products: 1,
      revenue: 15800,
      publishDate: "2024-04-10",
    },
    {
      id: "v2",
      title: "蓝牙耳机对比测试 - 音质降噪双王者",
      cover: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
      views: 268000,
      likes: 15600,
      comments: 980,
      shares: 780,
      duration: "03:48",
      products: 2,
      revenue: 28900,
      publishDate: "2024-04-08",
    },
  ];

  const totalSales = showcaseProducts.reduce((sum, p) => sum + p.sales, 0);
  const totalViews = showcaseProducts.reduce((sum, p) => sum + p.views, 0);

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col relative">
      {/* Fixed Header with Tab Navigation */}
      <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30 px-[16px] pt-[16px] pb-8">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* Tab Navigation */}
          <div className="flex-1 flex bg-black/10 p-1 rounded-[14px] relative">
            <button
              onClick={() => setActiveTab("products")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "products"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <ShoppingBag className="w-3 h-3" />
              商品管理
            </button>
            <button
              onClick={() => setActiveTab("videos")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "videos"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <Video className="w-3 h-3" />
              视频管理
              {videos.length > 0 && (
                <span className="ml-1 text-[9px] bg-black/20 px-1.5 rounded-full">
                  {videos.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "analytics"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <BarChart3 className="w-3 h-3" />
              数据分析
            </button>
          </div>

          {/* 统计卡片 */}
          {activeTab === "products" && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">在售商品</div>
                <div className="text-base font-black text-black">{showcaseProducts.length}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">总销量</div>
                <div className="text-base font-black text-black">{totalSales.toLocaleString()}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">总曝光</div>
                <div className="text-base font-black text-orange-600">
                  {(totalViews / 10000).toFixed(1)}万
                </div>
              </div>
            </div>
          )}

          {activeTab === "videos" && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">视频总数</div>
                <div className="text-base font-black text-black">{videos.length}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">总播放</div>
                <div className="text-base font-black text-blue-600">
                  {(videos.reduce((s, v) => s + v.views, 0) / 10000).toFixed(1)}万
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">总收益</div>
                <div className="text-base font-black text-green-600">
                  ¥{videos.reduce((s, v) => s + v.revenue, 0).toLocaleString()}
                </div>
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">今日曝光</div>
                <div className="text-base font-black text-black">8.9万</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">转化率</div>
                <div className="text-base font-black text-green-600">12.5%</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">今日GMV</div>
                <div className="text-base font-black text-orange-600">¥15.6K</div>
              </div>
            </div>
          )}

          {/* Search & Filter Bar */}
          <div className="bg-black/10 p-2 rounded-[14px] flex items-center gap-2">
            <div className="flex-1 bg-white rounded-[8px] h-7 flex items-center shadow-sm px-[12px]">
              <Sparkles className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={activeTab === "videos" ? "搜索视频..." : "搜索商品..."}
                className="flex-1 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
              />
            </div>

            <div className="relative bg-white rounded-[8px] h-7 w-7 flex items-center justify-center shadow-sm">
              <ArrowUpDown className="w-2.5 h-2.5 text-gray-600 pointer-events-none absolute" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-transparent w-full h-full opacity-0 cursor-pointer focus:outline-none text-[10px]"
              >
                <option value="sales">销量优先</option>
                <option value="views">播放优先</option>
                <option value="new">最新发布</option>
                <option value="price">价格最低</option>
              </select>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`h-7 w-7 rounded-[8px] transition-all flex items-center justify-center shadow-sm ${
                showFilters ? "bg-white text-gray-700" : "bg-black text-[#CCFF00] hover:bg-gray-800"
              }`}
            >
              <Filter className="w-2.5 h-2.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === "products" && (
            <motion.div
              key="products"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-4 py-4 space-y-3"
            >
              <button
                onClick={() => toast.success("添加商品功能开发中")}
                className="w-full py-3 bg-black text-[#CCFF00] rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition-all"
              >
                <Plus className="w-4 h-4" />
                添加橱窗商品
              </button>

              {showcaseProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
                >
                  <div className="flex gap-3 p-3">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-gray-900 line-clamp-2 mb-2">{product.name}</h3>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <div className="bg-[#CCFF00]/20 border border-[#CCFF00]/30 rounded px-1.5 py-0.5">
                          <span className="text-[9px] font-bold text-black">¥{product.price}</span>
                        </div>
                        <div className="text-[10px] text-gray-500">销量 {product.sales}</div>
                        <div className="text-[10px] text-gray-500">库存 {product.stock}</div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-[10px] text-blue-600">
                          <Link2 className="w-3 h-3" />
                          关联 {product.linkedVideos} 个视频
                        </div>
                        <button
                          onClick={() => toast.success("编辑商品")}
                          className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-lg text-[9px] font-bold hover:bg-gray-200 transition-all"
                        >
                          编辑
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 px-3 py-2 border-t border-gray-100">
                    <div className="flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-gray-600">
                          <Eye className="w-3 h-3" />
                          {(product.views / 10000).toFixed(1)}万
                        </div>
                        <div className="flex items-center gap-1 text-green-600">
                          <TrendingUp className="w-3 h-3" />
                          转化 8.5%
                        </div>
                      </div>
                      <span className="text-gray-500">橱窗中</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "videos" && (
            <motion.div
              key="videos"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-4 py-4 space-y-3"
            >
              <button
                onClick={() => toast.success("创建视频功能开发中")}
                className="w-full py-3 bg-black text-[#CCFF00] rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition-all"
              >
                <Plus className="w-4 h-4" />
                创建带货视频
              </button>

              {videos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
                >
                  <div className="flex gap-3 p-3">
                    <div className="w-32 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0 relative">
                      <img src={video.cover} alt={video.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <Play className="w-10 h-10 text-white" />
                      </div>
                      <div className="absolute bottom-1 right-1 bg-black/80 text-white px-1.5 py-0.5 rounded text-[8px] font-bold">
                        {video.duration}
                      </div>
                      <div className="absolute top-1 left-1 bg-[#CCFF00] text-black px-1.5 py-0.5 rounded text-[8px] font-black">
                        {video.products} 商品
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-gray-900 line-clamp-2 mb-2 leading-tight">
                        {video.title}
                      </h3>
                      
                      <div className="grid grid-cols-3 gap-1 mb-2">
                        <div className="bg-gray-50 rounded px-1.5 py-1">
                          <div className="text-[8px] text-gray-500">播放</div>
                          <div className="text-[10px] font-bold text-black">
                            {(video.views / 10000).toFixed(1)}万
                          </div>
                        </div>
                        <div className="bg-gray-50 rounded px-1.5 py-1">
                          <div className="text-[8px] text-gray-500">点赞</div>
                          <div className="text-[10px] font-bold text-red-600">
                            {(video.likes / 1000).toFixed(1)}K
                          </div>
                        </div>
                        <div className="bg-gray-50 rounded px-1.5 py-1">
                          <div className="text-[8px] text-gray-500">收益</div>
                          <div className="text-[10px] font-bold text-green-600">
                            ¥{(video.revenue / 1000).toFixed(1)}K
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-gray-500">{video.publishDate}</span>
                        <button
                          onClick={() => toast.success("查看详情")}
                          className="px-2 py-1 bg-black text-[#CCFF00] rounded text-[9px] font-black"
                        >
                          详情
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "analytics" && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-4 py-4 space-y-4"
            >
              {/* 数据趋势 */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-black text-gray-900">流量趋势</h3>
                  <div className="flex gap-2">
                    <button onClick={() => setAnalyticsRange('7d')} className={`px-2 py-1 rounded-lg text-[9px] font-black ${analyticsRange === '7d' ? 'bg-black text-[#CCFF00]' : 'bg-gray-100 text-gray-600'}`}>
                      7天
                    </button>
                    <button onClick={() => setAnalyticsRange('30d')} className={`px-2 py-1 rounded-lg text-[9px] font-bold ${analyticsRange === '30d' ? 'bg-black text-[#CCFF00]' : 'bg-gray-100 text-gray-600'}`}>
                      30天
                    </button>
                  </div>
                </div>
                <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-12 h-12 text-gray-300" />
                </div>
              </div>

              {/* 核心指标 */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-black text-gray-900 mb-3">核心指标</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-600">平均播放时长</span>
                    <span className="text-sm font-black text-black">1:45</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-600">完播率</span>
                    <span className="text-sm font-black text-blue-600">68%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-600">点击转化率</span>
                    <span className="text-sm font-black text-green-600">12.5%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-600">人均GMV</span>
                    <span className="text-sm font-black text-orange-600">¥156</span>
                  </div>
                </div>
              </div>

              {/* 热门视频 */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-black text-gray-900 mb-3">热门视频 TOP3</h3>
                <div className="space-y-2">
                  {videos.slice(0, 2).map((video, i) => (
                    <div key={video.id} className="flex items-center gap-2 py-2 border-b border-gray-100 last:border-0">
                      <div className="w-6 h-6 bg-[#CCFF00] rounded-full flex items-center justify-center text-[10px] font-black">
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-bold text-gray-900 line-clamp-1">{video.title}</div>
                        <div className="text-[9px] text-gray-500">{(video.views / 10000).toFixed(1)}万播放</div>
                      </div>
                      <div className="text-[11px] font-black text-green-600">
                        ¥{(video.revenue / 1000).toFixed(1)}K
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
