// 小店管理 - 商品上架/订单管理/店铺设置
import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Store,
  Package,
  Settings,
  Upload,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  Sparkles,
  ArrowUpDown,
  Filter,
  Plus,
  Image as ImageIcon,
  DollarSign,
  Users,
  BarChart3,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

interface MiniShopManagementProps {
  onBack: () => void;
}

export function MiniShopManagement({ onBack }: MiniShopManagementProps) {
  const [activeTab, setActiveTab] = React.useState<"products" | "orders" | "settings">("products");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<"sales" | "stock" | "new" | "price">("sales");
  const [showFilters, setShowFilters] = React.useState(false);

  // 模拟店铺商品数据
  const shopProducts = [
    {
      id: "sp1",
      name: "智能手表 - 运动健康监测",
      price: 299,
      stock: 856,
      sales: 1580,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
      status: "active",
      views: 12500,
      rating: 4.9,
    },
    {
      id: "sp2",
      name: "无线蓝牙耳机 - 降噪音质王者",
      price: 199,
      stock: 1200,
      sales: 2340,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
      status: "active",
      views: 26800,
      rating: 4.8,
    },
    {
      id: "sp3",
      name: "便携充电宝 - 20000mAh超大容量",
      price: 89,
      stock: 35,
      sales: 3200,
      image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400",
      status: "lowstock",
      views: 9800,
      rating: 4.7,
    },
  ];

  // 模拟订单数据
  const shopOrders = [
    {
      id: "so1",
      orderNo: "DD20240412001",
      buyer: "张三",
      product: "智能手表 - 运动健康监测",
      quantity: 2,
      amount: 598,
      status: "pending",
      createTime: "2024-04-12 14:30",
    },
    {
      id: "so2",
      orderNo: "DD20240412002",
      buyer: "李四",
      product: "无线蓝牙耳机",
      quantity: 1,
      amount: 199,
      status: "shipped",
      createTime: "2024-04-12 10:15",
      trackingNo: "SF1234567890",
    },
    {
      id: "so3",
      orderNo: "DD20240411003",
      buyer: "王五",
      product: "便携充电宝",
      quantity: 3,
      amount: 267,
      status: "completed",
      createTime: "2024-04-11 16:45",
    },
  ];

  const getStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
      pending: "待发货",
      shipped: "已发货",
      completed: "已完成",
      cancelled: "已取消",
    };
    return statusMap[status] || status;
  };

  const getStatusColor = (status: string) => {
    const colorMap: Record<string, string> = {
      pending: "bg-orange-50 text-orange-600 border-orange-200",
      shipped: "bg-blue-50 text-blue-600 border-blue-200",
      completed: "bg-green-50 text-green-600 border-green-200",
      cancelled: "bg-gray-50 text-gray-600 border-gray-200",
    };
    return colorMap[status] || "bg-gray-50 text-gray-600 border-gray-200";
  };

  const activeProducts = shopProducts.filter((p) => p.status === "active").length;
  const lowStockProducts = shopProducts.filter((p) => p.stock < 100).length;
  const pendingOrders = shopOrders.filter((o) => o.status === "pending").length;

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
              <Package className="w-3 h-3" />
              商品上架
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "orders"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <Truck className="w-3 h-3" />
              订单管理
              {pendingOrders > 0 && (
                <span className="ml-1 text-[9px] bg-black/20 px-1.5 rounded-full">{pendingOrders}</span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "settings"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <Settings className="w-3 h-3" />
              店铺设置
            </button>
          </div>

          {/* 统计卡片 */}
          {activeTab === "products" && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">在售商品</div>
                <div className="text-base font-black text-black">{activeProducts}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">总销量</div>
                <div className="text-base font-black text-black">
                  {shopProducts.reduce((s, p) => s + p.sales, 0).toLocaleString()}
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">低库存</div>
                <div className="text-base font-black text-orange-600">{lowStockProducts}</div>
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">待发货</div>
                <div className="text-base font-black text-orange-600">{pendingOrders}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">已发货</div>
                <div className="text-base font-black text-blue-600">
                  {shopOrders.filter((o) => o.status === "shipped").length}
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">已完成</div>
                <div className="text-base font-black text-green-600">
                  {shopOrders.filter((o) => o.status === "completed").length}
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">店铺评分</div>
                <div className="text-base font-black text-black">4.8 ⭐</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">关注人数</div>
                <div className="text-base font-black text-black">8,560</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">访问量</div>
                <div className="text-base font-black text-blue-600">12.5万</div>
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
                placeholder={activeTab === "orders" ? "搜索订单..." : "搜索商品..."}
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
                <option value="stock">库存优先</option>
                <option value="new">最新上架</option>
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
                onClick={() => toast.success("上架新商品功能开发中")}
                className="w-full py-3 bg-black text-[#CCFF00] rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition-all"
              >
                <Plus className="w-4 h-4" />
                上架新商品
              </button>

              {shopProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
                >
                  <div className="flex gap-3 p-3">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden shrink-0 relative">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      {product.stock < 100 && (
                        <div className="absolute top-0 right-0 bg-orange-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-bl">
                          ⚠️低库存
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-gray-900 line-clamp-2 mb-2">{product.name}</h3>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <div className="bg-[#CCFF00]/20 border border-[#CCFF00]/30 rounded px-1.5 py-0.5">
                          <span className="text-[9px] font-bold text-black">¥{product.price}</span>
                        </div>
                        <div className="text-[10px] text-gray-500">库存 {product.stock}</div>
                        <div className="text-[10px] text-green-600">销量 {product.sales}</div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toast.success("编辑商品")}
                          className="flex-1 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-[9px] font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-1"
                        >
                          <Edit className="w-3 h-3" />
                          编辑
                        </button>
                        <button
                          onClick={() => toast.success("下架商品")}
                          className="flex-1 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-lg text-[9px] font-bold hover:bg-red-100 transition-all flex items-center justify-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          下架
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 px-3 py-2 border-t border-gray-100">
                    <div className="flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-gray-600">
                          <Eye className="w-3 h-3" />
                          {product.views.toLocaleString()}
                        </div>
                        <div className="flex items-center gap-1 text-orange-600">
                          ⭐ {product.rating}
                        </div>
                      </div>
                      <span className="text-green-600 font-bold">在售中</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "orders" && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-4 py-4 space-y-3"
            >
              {shopOrders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
                >
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-[11px] font-bold text-gray-900">{order.orderNo}</div>
                      <div className={`px-2 py-1 rounded-lg text-[9px] font-bold border ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-2 mb-2">
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-gray-500">商品:</span>
                        <span className="font-bold text-gray-900">{order.product}</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-gray-500">买家:</span>
                        <span className="font-bold text-gray-900">{order.buyer}</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-gray-500">数量 × {order.quantity}</span>
                        <span className="font-black text-black">¥{order.amount}</span>
                      </div>
                    </div>

                    {order.trackingNo && (
                      <div className="flex items-center gap-2 mb-2 bg-blue-50 border border-blue-200 rounded-lg p-2">
                        <Truck className="w-3 h-3 text-blue-600" />
                        <span className="text-[10px] text-blue-600 font-bold">物流单号: {order.trackingNo}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-gray-500">{order.createTime}</span>
                      {order.status === "pending" && (
                        <button
                          onClick={() => toast.success("发货成功")}
                          className="px-3 py-1 bg-black text-[#CCFF00] rounded-lg text-[9px] font-black hover:bg-gray-800 transition-all"
                        >
                          立即发货
                        </button>
                      )}
                      {order.status === "shipped" && (
                        <button
                          onClick={() => toast.success("查看物流")}
                          className="px-3 py-1 bg-blue-50 text-blue-600 border border-blue-200 rounded-lg text-[9px] font-bold"
                        >
                          查看物流
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-4 py-4 space-y-3"
            >
              {/* 店铺信息 */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-black text-gray-900 mb-3">店铺信息</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] text-gray-500 mb-1 block">店铺名称</label>
                    <input
                      type="text"
                      defaultValue="优品小店"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 mb-1 block">店铺简介</label>
                    <textarea
                      defaultValue="专注优质商品，为您提供最佳购物体验"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] h-20 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* 店铺Logo */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-black text-gray-900 mb-3">店铺Logo</h3>
                <div className="flex items-center gap-3">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Store className="w-10 h-10 text-gray-400" />
                  </div>
                  <button
                    onClick={() => toast.success("上传Logo功能开发中")}
                    className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-[10px] font-black hover:bg-gray-800 transition-all flex items-center gap-2"
                  >
                    <Upload className="w-3 h-3" />
                    上传Logo
                  </button>
                </div>
              </div>

              {/* 运费设置 */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-black text-gray-900 mb-3">运费设置</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-[11px] text-gray-600">包邮门槛</span>
                    <input
                      type="number"
                      defaultValue="99"
                      className="w-20 px-2 py-1 bg-gray-50 border border-gray-200 rounded-lg text-[11px] font-bold text-right"
                    />
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-[11px] text-gray-600">默认运费</span>
                    <input
                      type="number"
                      defaultValue="10"
                      className="w-20 px-2 py-1 bg-gray-50 border border-gray-200 rounded-lg text-[11px] font-bold text-right"
                    />
                  </div>
                </div>
              </div>

              {/* 保存按钮 */}
              <button
                onClick={() => toast.success("设置已保存")}
                className="w-full py-3 bg-black text-[#CCFF00] rounded-xl font-black text-sm hover:bg-gray-800 transition-all"
              >
                保存设置
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
