import { motion } from "motion/react";
import { useState } from "react";
import {
  Package,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  ShoppingCart,
  BarChart3,
  Calendar,
  DollarSign,
  Target,
  Brain,
  ArrowRight,
  RefreshCw,
  Download,
  Filter,
  Search,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Activity,
  TrendingDown,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ReplenishmentItem {
  id: string;
  productName: string;
  image?: string;
  currentStock: number;
  safetyStock: number;
  avgDailySales: number;
  daysRemaining: number;
  suggestedQty: number;
  urgency: 'critical' | 'high' | 'medium' | 'low';
  supplier: string;
  cost: number;
  totalCost: number;
  leadTime: number;
  roi: number;
  trend: 'rising' | 'stable' | 'falling';
  seasonality: boolean;
  aiConfidence: number;
}

export function SmartReplenishment() {
  const [filter, setFilter] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');
  const [sortBy, setSortBy] = useState<'urgency' | 'roi' | 'cost'>('urgency');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const replenishmentItems: ReplenishmentItem[] = [
    {
      id: '1',
      productName: '日本进口美白精华液 30ml',
      image: 'https://images.unsplash.com/photo-1643379850623-7eb6442cd262?w=400',
      currentStock: 45,
      safetyStock: 100,
      avgDailySales: 18,
      daysRemaining: 2.5,
      suggestedQty: 300,
      urgency: 'critical',
      supplier: '深圳优品供应链',
      cost: 120,
      totalCost: 36000,
      leadTime: 7,
      roi: 156,
      trend: 'rising',
      seasonality: false,
      aiConfidence: 95,
    },
    {
      id: '2',
      productName: '蓝牙降噪耳机 专业版',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      currentStock: 68,
      safetyStock: 120,
      avgDailySales: 15,
      daysRemaining: 4.5,
      suggestedQty: 250,
      urgency: 'high',
      supplier: '北京数码科技',
      cost: 280,
      totalCost: 70000,
      leadTime: 5,
      roi: 142,
      trend: 'rising',
      seasonality: true,
      aiConfidence: 92,
    },
    {
      id: '3',
      productName: '有机燕麦片 即食款 500g',
      image: 'https://images.unsplash.com/photo-1574856344991-aaa31b6f4ce3?w=400',
      currentStock: 180,
      safetyStock: 200,
      avgDailySales: 22,
      daysRemaining: 8.2,
      suggestedQty: 400,
      urgency: 'medium',
      supplier: '上海食品供应商',
      cost: 25,
      totalCost: 10000,
      leadTime: 3,
      roi: 118,
      trend: 'stable',
      seasonality: false,
      aiConfidence: 88,
    },
    {
      id: '4',
      productName: '时尚运动背包 防水款',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
      currentStock: 95,
      safetyStock: 80,
      avgDailySales: 8,
      daysRemaining: 11.9,
      suggestedQty: 150,
      urgency: 'low',
      supplier: '杭州服饰有限公司',
      cost: 85,
      totalCost: 12750,
      leadTime: 4,
      roi: 108,
      trend: 'falling',
      seasonality: true,
      aiConfidence: 85,
    },
    {
      id: '5',
      productName: '儿童益智积木套装',
      image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400',
      currentStock: 52,
      safetyStock: 150,
      avgDailySales: 12,
      daysRemaining: 4.3,
      suggestedQty: 280,
      urgency: 'high',
      supplier: '成都母婴用品',
      cost: 58,
      totalCost: 16240,
      leadTime: 6,
      roi: 135,
      trend: 'rising',
      seasonality: true,
      aiConfidence: 90,
    },
    {
      id: '6',
      productName: '护肤三件套礼盒装',
      image: 'https://images.unsplash.com/photo-1664849173063-8d8244ac3933?w=400',
      currentStock: 28,
      safetyStock: 80,
      avgDailySales: 9,
      daysRemaining: 3.1,
      suggestedQty: 180,
      urgency: 'critical',
      supplier: '广州美妆集团',
      cost: 280,
      totalCost: 50400,
      leadTime: 7,
      roi: 165,
      trend: 'rising',
      seasonality: true,
      aiConfidence: 96,
    },
  ];

  const getUrgencyConfig = (urgency: string) => {
    switch (urgency) {
      case 'critical':
        return {
          label: '紧急',
          color: 'bg-red-500',
          textColor: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
        };
      case 'high':
        return {
          label: '较急',
          color: 'bg-orange-500',
          textColor: 'text-orange-600',
          bgColor: 'bg-orange-50',
          borderColor: 'border-orange-200',
        };
      case 'medium':
        return {
          label: '一般',
          color: 'bg-yellow-500',
          textColor: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
        };
      case 'low':
        return {
          label: '不急',
          color: 'bg-green-500',
          textColor: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
        };
      default:
        return {
          label: '未知',
          color: 'bg-gray-500',
          textColor: 'text-gray-600',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
        };
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'rising':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'falling':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <Activity className="w-4 h-4 text-blue-600" />;
    }
  };

  const filteredItems = replenishmentItems
    .filter((item) => filter === 'all' || item.urgency === filter)
    .filter((item) =>
      searchQuery === '' || item.productName.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'urgency':
          const urgencyOrder = { critical: 0, high: 1, medium: 2, low: 3 };
          return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
        case 'roi':
          return b.roi - a.roi;
        case 'cost':
          return b.totalCost - a.totalCost;
        default:
          return 0;
      }
    });

  const totalSelectedCost = selectedItems.reduce((sum, id) => {
    const item = replenishmentItems.find((i) => i.id === id);
    return sum + (item?.totalCost || 0);
  }, 0);

  const toggleItemSelection = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const urgencyStats = {
    critical: replenishmentItems.filter((i) => i.urgency === 'critical').length,
    high: replenishmentItems.filter((i) => i.urgency === 'high').length,
    medium: replenishmentItems.filter((i) => i.urgency === 'medium').length,
    low: replenishmentItems.filter((i) => i.urgency === 'low').length,
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* 页面标题 */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl">AI智能补货建议</h1>
              <span className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-sm font-medium">
                <Brain className="w-4 h-4" />
                AI驱动
              </span>
            </div>
            <p className="text-sm text-gray-600">基于销售趋势、库存情况和AI预测的智能补货建议</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              <Download className="w-4 h-4" />
              导出计划
            </button>
            {selectedItems.length > 0 && (
              <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all text-sm">
                <CheckCircle className="w-4 h-4" />
                批量下单 ({selectedItems.length})
              </button>
            )}
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all text-sm">
              <Sparkles className="w-4 h-4" />
              AI重新分析
            </button>
          </div>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-red-500 to-pink-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <AlertTriangle className="w-10 h-10 opacity-80" />
            <span className="text-3xl font-bold">{urgencyStats.critical}</span>
          </div>
          <p className="text-sm opacity-90">紧急补货</p>
          <p className="text-xs opacity-75 mt-1">需立即处理</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-10 h-10 opacity-80" />
            <span className="text-3xl font-bold">{urgencyStats.high}</span>
          </div>
          <p className="text-sm opacity-90">较急补货</p>
          <p className="text-xs opacity-75 mt-1">近期需处理</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Package className="w-10 h-10 opacity-80" />
            <span className="text-3xl font-bold">{urgencyStats.medium}</span>
          </div>
          <p className="text-sm opacity-90">一般补货</p>
          <p className="text-xs opacity-75 mt-1">可适当安排</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <CheckCircle className="w-10 h-10 opacity-80" />
            <span className="text-3xl font-bold">{urgencyStats.low}</span>
          </div>
          <p className="text-sm opacity-90">库存充足</p>
          <p className="text-xs opacity-75 mt-1">暂不需要</p>
        </motion.div>
      </div>

      {/* 筛选和搜索 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-wrap items-center gap-4">
          {/* 搜索 */}
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="✨ AI智能搜索产品名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-2 border-purple-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
              />
            </div>
          </div>

          {/* 紧急程度筛选 */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">紧急程度:</span>
            <div className="flex gap-2">
              {[
                { value: 'all', label: '全部' },
                { value: 'critical', label: '紧急' },
                { value: 'high', label: '较急' },
                { value: 'medium', label: '一般' },
                { value: 'low', label: '不急' },
              ].map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value as any)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filter === f.value
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* 排序 */}
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">排序:</span>
            <div className="flex gap-2">
              {[
                { value: 'urgency', label: '紧急度' },
                { value: 'roi', label: 'ROI' },
                { value: 'cost', label: '成本' },
              ].map((s) => (
                <button
                  key={s.value}
                  onClick={() => setSortBy(s.value as any)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    sortBy === s.value
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 已选择提示 */}
        {selectedItems.length > 0 && (
          <div className="mt-4 flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
            <span className="text-sm text-blue-700">
              已选择 <span className="font-bold">{selectedItems.length}</span> 个产品，预计花费{' '}
              <span className="font-bold">¥{totalSelectedCost.toLocaleString()}</span>
            </span>
            <button
              onClick={() => setSelectedItems([])}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              清空选择
            </button>
          </div>
        )}
      </div>

      {/* 补货建议列表 */}
      <div className="space-y-4">
        {filteredItems.map((item, index) => {
          const urgencyConfig = getUrgencyConfig(item.urgency);
          const isExpanded = expandedItems.includes(item.id);
          const isSelected = selectedItems.includes(item.id);

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`bg-white rounded-xl shadow-sm border-2 ${
                isSelected ? 'border-blue-500 shadow-md' : urgencyConfig.borderColor
              } overflow-hidden hover:shadow-md transition-all`}
            >
              <div className="p-6">
                <div className="flex items-start gap-6">
                  {/* 选择框 */}
                  <div className="flex items-center pt-2">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleItemSelection(item.id)}
                      className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </div>

                  {/* 产品图片 */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <ImageWithFallback
                      src={item.image || ''}
                      alt={item.productName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* 主要信息 */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {item.productName}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span>供应商: {item.supplier}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            趋势: {getTrendIcon(item.trend)}
                          </span>
                          {item.seasonality && (
                            <>
                              <span>•</span>
                              <span className="flex items-center gap-1 text-orange-600">
                                <Calendar className="w-4 h-4" />
                                季节性商品
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${urgencyConfig.bgColor} ${urgencyConfig.textColor}`}>
                          {urgencyConfig.label}
                        </span>
                        <button
                          onClick={() => toggleExpand(item.id)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-gray-600" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-600" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* 核心指标 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                      <div className="bg-gray-50 rounded-lg p-3 border">
                        <p className="text-xs text-gray-500 mb-1">当前库存</p>
                        <p className={`text-lg font-bold ${item.currentStock < item.safetyStock ? 'text-red-600' : 'text-gray-900'}`}>
                          {item.currentStock}
                        </p>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-3 border">
                        <p className="text-xs text-gray-500 mb-1">安全库存</p>
                        <p className="text-lg font-bold text-gray-900">{item.safetyStock}</p>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-3 border">
                        <p className="text-xs text-gray-500 mb-1">日均销量</p>
                        <p className="text-lg font-bold text-gray-900">{item.avgDailySales}</p>
                      </div>

                      <div className={`rounded-lg p-3 border-2 ${urgencyConfig.bgColor} ${urgencyConfig.borderColor}`}>
                        <p className="text-xs text-gray-500 mb-1">可售天数</p>
                        <p className={`text-lg font-bold ${urgencyConfig.textColor}`}>
                          {item.daysRemaining.toFixed(1)}天
                        </p>
                      </div>

                      <div className="bg-blue-50 rounded-lg p-3 border-2 border-blue-200">
                        <p className="text-xs text-gray-500 mb-1">建议采购</p>
                        <p className="text-lg font-bold text-blue-600">{item.suggestedQty}</p>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-3 border">
                        <p className="text-xs text-gray-500 mb-1">采购成本</p>
                        <p className="text-lg font-bold text-gray-900">¥{item.totalCost.toLocaleString()}</p>
                      </div>

                      <div className="bg-green-50 rounded-lg p-3 border-2 border-green-200">
                        <p className="text-xs text-gray-500 mb-1">预期ROI</p>
                        <p className="text-lg font-bold text-green-600">{item.roi}%</p>
                      </div>
                    </div>

                    {/* AI置信度 */}
                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Brain className="w-4 h-4 text-purple-600" />
                        <span className="text-sm text-gray-600">AI置信度:</span>
                      </div>
                      <div className="flex-1 max-w-xs">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.aiConfidence}%` }}
                            transition={{ duration: 1, delay: index * 0.05 }}
                            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                          />
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-purple-600">{item.aiConfidence}%</span>
                    </div>

                    {/* 展开的详细信息 */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-3 gap-4"
                      >
                        <div className="space-y-2">
                          <h4 className="font-semibold text-gray-900 text-sm">库存详情</h4>
                          <div className="space-y-1 text-sm">
                            <p className="flex justify-between">
                              <span className="text-gray-600">当前库存:</span>
                              <span className="font-medium">{item.currentStock} 件</span>
                            </p>
                            <p className="flex justify-between">
                              <span className="text-gray-600">安全库存:</span>
                              <span className="font-medium">{item.safetyStock} 件</span>
                            </p>
                            <p className="flex justify-between">
                              <span className="text-gray-600">库存缺口:</span>
                              <span className="font-medium text-red-600">
                                {item.safetyStock - item.currentStock} 件
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h4 className="font-semibold text-gray-900 text-sm">销售分析</h4>
                          <div className="space-y-1 text-sm">
                            <p className="flex justify-between">
                              <span className="text-gray-600">日均销量:</span>
                              <span className="font-medium">{item.avgDailySales} 件/天</span>
                            </p>
                            <p className="flex justify-between">
                              <span className="text-gray-600">可售天数:</span>
                              <span className="font-medium">{item.daysRemaining.toFixed(1)} 天</span>
                            </p>
                            <p className="flex justify-between">
                              <span className="text-gray-600">预计断货:</span>
                              <span className="font-medium text-orange-600">
                                {new Date(Date.now() + item.daysRemaining * 24 * 60 * 60 * 1000).toLocaleDateString()}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h4 className="font-semibold text-gray-900 text-sm">采购计划</h4>
                          <div className="space-y-1 text-sm">
                            <p className="flex justify-between">
                              <span className="text-gray-600">建议数量:</span>
                              <span className="font-medium text-blue-600">{item.suggestedQty} 件</span>
                            </p>
                            <p className="flex justify-between">
                              <span className="text-gray-600">单价成本:</span>
                              <span className="font-medium">¥{item.cost}</span>
                            </p>
                            <p className="flex justify-between">
                              <span className="text-gray-600">总成本:</span>
                              <span className="font-medium">¥{item.totalCost.toLocaleString()}</span>
                            </p>
                            <p className="flex justify-between">
                              <span className="text-gray-600">交货周期:</span>
                              <span className="font-medium">{item.leadTime} 天</span>
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>

              {/* 底部操作栏 */}
              <div className={`px-6 py-3 ${urgencyConfig.bgColor} border-t ${urgencyConfig.borderColor} flex items-center justify-between`}>
                <div className="flex items-center gap-4 text-sm">
                  <span className={urgencyConfig.textColor}>
                    {item.urgency === 'critical' && '⚠️ 紧急！建议立即下单'}
                    {item.urgency === 'high' && '🔔 需要关注，建议近期下单'}
                    {item.urgency === 'medium' && 'ℹ️ 库存一般，可适当补货'}
                    {item.urgency === 'low' && '✅ 库存充足，暂无补货需求'}
                  </span>
                </div>
                <button className={`flex items-center gap-2 px-4 py-2 ${urgencyConfig.color} text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium`}>
                  立即下单
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 空状态 */}
      {filteredItems.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">没有找到补货建议</h3>
          <p className="text-gray-600">当前筛选条件下暂无需要补货的产品</p>
        </div>
      )}
    </div>
  );
}
