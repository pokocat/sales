import { motion } from "motion/react";
import { useState } from "react";
import {
  Building2,
  Star,
  TrendingUp,
  TrendingDown,
  Package,
  ShoppingCart,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Award,
  Target,
  Zap,
  BarChart3,
  MessageSquare,
  FileText,
  Eye,
  ChevronRight,
  ThumbsUp,
  ThumbsDown,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Activity,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface Supplier {
  id: string;
  name: string;
  logo?: string;
  category: string;
  rating: number;
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  deliveryRate: number;
  qualityRate: number;
  responseTime: number;
  growthRate: number;
  cooperation: string;
  contact: {
    person: string;
    phone: string;
    email: string;
    address: string;
  };
  performance: {
    sales: { current: number; previous: number };
    orders: { current: number; previous: number };
    products: { current: number; previous: number };
  };
  badges: string[];
  status: 'excellent' | 'good' | 'normal' | 'warning';
}

export function SupplierPerformance() {
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'sales' | 'rating' | 'orders' | 'growth'>('sales');

  const suppliers: Supplier[] = [
    {
      id: '1',
      name: '深圳优品供应链',
      category: '美妆个护',
      rating: 4.9,
      totalSales: 458000,
      totalOrders: 892,
      totalProducts: 156,
      deliveryRate: 98,
      qualityRate: 97,
      responseTime: 2.5,
      growthRate: 15.2,
      cooperation: '2023-06-15',
      contact: {
        person: '李经理',
        phone: '13800138000',
        email: 'supplier@example.com',
        address: '深圳市南山区科技园',
      },
      performance: {
        sales: { current: 458000, previous: 398000 },
        orders: { current: 892, previous: 776 },
        products: { current: 156, previous: 142 },
      },
      badges: ['金牌供应商', '质量保证', '快速发货'],
      status: 'excellent',
    },
    {
      id: '2',
      name: '广州美妆集团',
      category: '美妆个护',
      rating: 4.8,
      totalSales: 385000,
      totalOrders: 756,
      totalProducts: 128,
      deliveryRate: 96,
      qualityRate: 95,
      responseTime: 3.2,
      growthRate: 12.5,
      cooperation: '2023-08-20',
      contact: {
        person: '王总',
        phone: '13900139000',
        email: 'gzmz@example.com',
        address: '广州市天河区珠江新城',
      },
      performance: {
        sales: { current: 385000, previous: 342000 },
        orders: { current: 756, previous: 672 },
        products: { current: 128, previous: 118 },
      },
      badges: ['可靠合作', '产品丰富'],
      status: 'excellent',
    },
    {
      id: '3',
      name: '北京数码科技',
      category: '数码3C',
      rating: 4.7,
      totalSales: 342000,
      totalOrders: 628,
      totalProducts: 98,
      deliveryRate: 94,
      qualityRate: 96,
      responseTime: 4.1,
      growthRate: 18.3,
      cooperation: '2023-05-10',
      contact: {
        person: '张先生',
        phone: '13700137000',
        email: 'bjsm@example.com',
        address: '北京市海淀区中关村',
      },
      performance: {
        sales: { current: 342000, previous: 289000 },
        orders: { current: 628, previous: 531 },
        products: { current: 98, previous: 85 },
      },
      badges: ['快速成长', '技术领先'],
      status: 'good',
    },
    {
      id: '4',
      name: '杭州服饰有限公司',
      category: '服装鞋包',
      rating: 4.8,
      totalSales: 298000,
      totalOrders: 584,
      totalProducts: 245,
      deliveryRate: 97,
      qualityRate: 94,
      responseTime: 2.8,
      growthRate: 9.7,
      cooperation: '2023-07-01',
      contact: {
        person: '陈经理',
        phone: '13600136000',
        email: 'hzfs@example.com',
        address: '杭州市滨江区网商路',
      },
      performance: {
        sales: { current: 298000, previous: 272000 },
        orders: { current: 584, previous: 532 },
        products: { current: 245, previous: 228 },
      },
      badges: ['品类齐全', '设计原创'],
      status: 'good',
    },
    {
      id: '5',
      name: '上海食品供应商',
      category: '食品饮料',
      rating: 4.6,
      totalSales: 256000,
      totalOrders: 512,
      totalProducts: 187,
      deliveryRate: 92,
      qualityRate: 98,
      responseTime: 5.5,
      growthRate: 11.2,
      cooperation: '2023-09-15',
      contact: {
        person: '刘总监',
        phone: '13500135000',
        email: 'shsp@example.com',
        address: '上海市浦东新区张江高科',
      },
      performance: {
        sales: { current: 256000, previous: 230000 },
        orders: { current: 512, previous: 460 },
        products: { current: 187, previous: 175 },
      },
      badges: ['有机认证', '品质保障'],
      status: 'normal',
    },
    {
      id: '6',
      name: '成都母婴用品',
      category: '母婴用品',
      rating: 4.5,
      totalSales: 189000,
      totalOrders: 423,
      totalProducts: 134,
      deliveryRate: 89,
      qualityRate: 91,
      responseTime: 6.2,
      growthRate: 5.8,
      cooperation: '2023-10-20',
      contact: {
        person: '赵女士',
        phone: '13400134000',
        email: 'cdmy@example.com',
        address: '成都市高新区天府大道',
      },
      performance: {
        sales: { current: 189000, previous: 178000 },
        orders: { current: 423, previous: 400 },
        products: { current: 134, previous: 129 },
      },
      badges: ['安全可靠'],
      status: 'warning',
    },
  ];

  const categories = ['all', '美妆个护', '数码3C', '服装鞋包', '食品饮料', '母婴用品'];
  const statuses = [
    { value: 'all', label: '全部', color: 'gray' },
    { value: 'excellent', label: '优秀', color: 'green' },
    { value: 'good', label: '良好', color: 'blue' },
    { value: 'normal', label: '正常', color: 'yellow' },
    { value: 'warning', label: '待改进', color: 'red' },
  ];

  const filteredSuppliers = suppliers
    .filter((s) => filterCategory === 'all' || s.category === filterCategory)
    .filter((s) => filterStatus === 'all' || s.status === filterStatus)
    .sort((a, b) => {
      switch (sortBy) {
        case 'sales':
          return b.totalSales - a.totalSales;
        case 'rating':
          return b.rating - a.rating;
        case 'orders':
          return b.totalOrders - a.totalOrders;
        case 'growth':
          return b.growthRate - a.growthRate;
        default:
          return 0;
      }
    });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'excellent':
        return { label: '优秀', color: 'bg-green-500', textColor: 'text-green-600', bgColor: 'bg-green-50' };
      case 'good':
        return { label: '良好', color: 'bg-blue-500', textColor: 'text-blue-600', bgColor: 'bg-blue-50' };
      case 'normal':
        return { label: '正常', color: 'bg-yellow-500', textColor: 'text-yellow-600', bgColor: 'bg-yellow-50' };
      case 'warning':
        return { label: '待改进', color: 'bg-red-500', textColor: 'text-red-600', bgColor: 'bg-red-50' };
      default:
        return { label: '未知', color: 'bg-gray-500', textColor: 'text-gray-600', bgColor: 'bg-gray-50' };
    }
  };

  const calculateChange = (current: number, previous: number) => {
    const change = ((current - previous) / previous) * 100;
    return {
      value: Math.abs(change).toFixed(1),
      isPositive: change >= 0,
    };
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* 页面标题 */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl mb-2">供应商绩效评估</h1>
            <p className="text-sm text-gray-600">全方位评估供应商表现，AI智能评分</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              <FileText className="w-4 h-4" />
              导出报告
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all text-sm">
              <Zap className="w-4 h-4" />
              AI评估建议
            </button>
          </div>
        </div>
      </div>

      {/* 筛选和排序 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-wrap items-center gap-4">
          {/* 分类筛选 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">分类:</span>
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filterCategory === cat
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat === 'all' ? '全部' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="h-6 w-px bg-gray-300" />

          {/* 状态筛选 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">状态:</span>
            <div className="flex gap-2">
              {statuses.map((status) => (
                <button
                  key={status.value}
                  onClick={() => setFilterStatus(status.value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === status.value
                      ? `bg-${status.color}-500 text-white`
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-6 w-px bg-gray-300" />

          {/* 排序 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">排序:</span>
            <div className="flex gap-2">
              {[
                { value: 'sales', label: '销售额' },
                { value: 'rating', label: '评分' },
                { value: 'orders', label: '订单数' },
                { value: 'growth', label: '增长率' },
              ].map((sort) => (
                <button
                  key={sort.value}
                  onClick={() => setSortBy(sort.value as any)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    sortBy === sort.value
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {sort.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 供应商列表 */}
      <div className="space-y-4">
        {filteredSuppliers.map((supplier, index) => {
          const statusConfig = getStatusConfig(supplier.status);
          const salesChange = calculateChange(
            supplier.performance.sales.current,
            supplier.performance.sales.previous
          );
          const ordersChange = calculateChange(
            supplier.performance.orders.current,
            supplier.performance.orders.previous
          );

          return (
            <motion.div
              key={supplier.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all"
            >
              <div className="p-6">
                {/* 供应商头部信息 */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
                      {supplier.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{supplier.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig.bgColor} ${statusConfig.textColor}`}>
                          {statusConfig.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Package className="w-4 h-4" />
                          {supplier.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          合作自 {supplier.cooperation}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          {supplier.rating} 分
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        {supplier.badges.map((badge) => (
                          <span
                            key={badge}
                            className="px-2 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-xs rounded-full font-medium"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedSupplier(supplier)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    查看详情
                  </button>
                </div>

                {/* 核心指标 */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span className="text-xs text-gray-600">总销售额</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">¥{(supplier.totalSales / 1000).toFixed(0)}K</p>
                    <div className={`flex items-center gap-1 text-xs mt-1 ${salesChange.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                      {salesChange.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      <span>{salesChange.value}%</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <ShoppingCart className="w-4 h-4 text-blue-600" />
                      <span className="text-xs text-gray-600">总订单数</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{supplier.totalOrders}</p>
                    <div className={`flex items-center gap-1 text-xs mt-1 ${ordersChange.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                      {ordersChange.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      <span>{ordersChange.value}%</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Package className="w-4 h-4 text-purple-600" />
                      <span className="text-xs text-gray-600">产品数量</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{supplier.totalProducts}</p>
                    <span className="text-xs text-gray-500">个SKU</span>
                  </div>

                  <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-orange-600" />
                      <span className="text-xs text-gray-600">增长率</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{supplier.growthRate}%</p>
                    <span className="text-xs text-gray-500">环比上月</span>
                  </div>

                  <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-4 border border-indigo-200">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-indigo-600" />
                      <span className="text-xs text-gray-600">履约率</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{supplier.deliveryRate}%</p>
                    <div className="w-full h-1 bg-gray-200 rounded-full mt-2">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${supplier.deliveryRate}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-teal-50 to-green-50 rounded-lg p-4 border border-teal-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-4 h-4 text-teal-600" />
                      <span className="text-xs text-gray-600">质量率</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{supplier.qualityRate}%</p>
                    <div className="w-full h-1 bg-gray-200 rounded-full mt-2">
                      <div
                        className="h-full bg-teal-500 rounded-full"
                        style={{ width: `${supplier.qualityRate}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg p-4 border border-pink-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-pink-600" />
                      <span className="text-xs text-gray-600">响应时间</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{supplier.responseTime}h</p>
                    <span className="text-xs text-gray-500">平均响应</span>
                  </div>

                  <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg p-4 border border-amber-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-4 h-4 text-amber-600" />
                      <span className="text-xs text-gray-600">综合评分</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{supplier.rating}</p>
                    <div className="flex items-center gap-0.5 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-3 h-3 ${
                            star <= Math.floor(supplier.rating)
                              ? 'text-yellow-500 fill-yellow-500'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* 联系信息 */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">联系人</p>
                      <p className="font-medium text-gray-900">{supplier.contact.person}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <Phone className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">电话</p>
                      <p className="font-medium text-gray-900">{supplier.contact.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                      <Mail className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">邮箱</p>
                      <p className="font-medium text-gray-900">{supplier.contact.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">地址</p>
                      <p className="font-medium text-gray-900">{supplier.contact.address}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 如果没有符合条件的供应商 */}
      {filteredSuppliers.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">没有找到符合条件的供应商</h3>
          <p className="text-gray-600">请尝试调整筛选条件</p>
        </div>
      )}
    </div>
  );
}
