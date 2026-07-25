import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Users,
  Star,
  TrendingUp,
  Package,
  DollarSign,
  Phone,
  Mail,
  MapPin,
  Eye,
  UserPlus,
  CheckCircle,
  AlertCircle,
  Clock,
  MoreVertical,
  Edit,
  Trash2,
  Award,
  Search,
  Filter,
  Download,
  Sparkles
} from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  rating: number;
  productsCount: number;
  monthlyVolume: number;
  status: 'active' | 'pending' | 'inactive';
  joinDate: string;
  performanceScore: number;
  categories: string[];
  avatar: string;
}

export function PlatformSupplierManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'pending' | 'inactive'>('all');

  // 模拟供应商数据
  const suppliers: Supplier[] = [
    {
      id: 'SUP001',
      name: '优质日用品供应商',
      contactPerson: '张先生',
      phone: '138-1234-5678',
      email: 'zhang@supplier.com',
      location: '广州市',
      rating: 4.8,
      productsCount: 156,
      monthlyVolume: 450000,
      status: 'active',
      joinDate: '2024-01-15',
      performanceScore: 95,
      categories: ['日用品', '家居', '厨具'],
      avatar: '🏪'
    },
    {
      id: 'SUP002',
      name: '电子产品批发中心',
      contactPerson: '李女士',
      phone: '139-8765-4321',
      email: 'li@electronics.com',
      location: '深圳市',
      rating: 4.6,
      productsCount: 89,
      monthlyVolume: 680000,
      status: 'active',
      joinDate: '2024-02-20',
      performanceScore: 88,
      categories: ['电子产品', '数码配件'],
      avatar: '💻'
    },
    {
      id: 'SUP003',
      name: '时尚服饰工厂',
      contactPerson: '王总',
      phone: '136-5555-8888',
      email: 'wang@fashion.com',
      location: '杭州市',
      rating: 4.9,
      productsCount: 234,
      monthlyVolume: 520000,
      status: 'active',
      joinDate: '2024-01-08',
      performanceScore: 97,
      categories: ['服饰', '鞋包', '配饰'],
      avatar: '👔'
    },
    {
      id: 'SUP004',
      name: '健康食品供应链',
      contactPerson: '刘经理',
      phone: '137-6666-9999',
      email: 'liu@health.com',
      location: '上海市',
      rating: 4.3,
      productsCount: 67,
      monthlyVolume: 320000,
      status: 'pending',
      joinDate: '2024-11-28',
      performanceScore: 75,
      categories: ['食品', '保健品'],
      avatar: '🥗'
    },
  ];

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         supplier.contactPerson.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || supplier.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: Supplier['status']) => {
    const badges = {
      active: { label: '合作中', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      pending: { label: '待审核', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
      inactive: { label: '已停用', color: 'bg-gray-100 text-gray-700', icon: AlertCircle },
    };
    const badge = badges[status];
    const Icon = badge.icon;
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${badge.color}`}>
        <Icon className="w-3 h-3" />
        {badge.label}
      </span>
    );
  };

  return (
    <div className="p-6">
      {/* 头部统计 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-3 text-white"
        >
          <div className="flex items-center justify-between mb-1">
            <Users className="w-5 h-5 opacity-80" />
            <div className="text-right">
              <p className="text-xs opacity-90">合作供应商</p>
              <p className="text-xl font-bold">{suppliers.filter(s => s.status === 'active').length}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs opacity-90">
            <TrendingUp className="w-3 h-3" />
            <span>环比上月 +12%</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-3 text-white"
        >
          <div className="flex items-center justify-between mb-1">
            <Package className="w-5 h-5 opacity-80" />
            <div className="text-right">
              <p className="text-xs opacity-90">供应商品</p>
              <p className="text-xl font-bold">{suppliers.reduce((sum, s) => sum + s.productsCount, 0)}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs opacity-90">
            <TrendingUp className="w-3 h-3" />
            <span>环比上月 +8%</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-3 text-white"
        >
          <div className="flex items-center justify-between mb-1">
            <DollarSign className="w-5 h-5 opacity-80" />
            <div className="text-right">
              <p className="text-xs opacity-90">月交易额</p>
              <p className="text-xl font-bold">¥{(suppliers.reduce((sum, s) => sum + s.monthlyVolume, 0) / 10000).toFixed(0)}万</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs opacity-90">
            <TrendingUp className="w-3 h-3" />
            <span>环比上月 +25%</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-3 text-white"
        >
          <div className="flex items-center justify-between mb-1">
            <Clock className="w-5 h-5 opacity-80" />
            <div className="text-right">
              <p className="text-xs opacity-90">待审核</p>
              <p className="text-xl font-bold">{suppliers.filter(s => s.status === 'pending').length}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs opacity-90">
            <AlertCircle className="w-3 h-3" />
            <span>需要处理</span>
          </div>
        </motion.div>
      </div>

      {/* 搜索和筛选 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-wrap items-center gap-4">
          {/* AI智能搜索 */}
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-500" />
              <input
                type="text"
                placeholder="✨ AI智能搜索供应商..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-purple-400"
              />
            </div>
          </div>

          {/* 状态筛选 */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2.5 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">全部状态</option>
              <option value="active">合作中</option>
              <option value="pending">待审核</option>
              <option value="inactive">已停用</option>
            </select>
          </div>

          {/* 操作按钮 */}
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg hover:shadow-lg transition-all">
            <UserPlus className="w-5 h-5" />
            邀请供应商
          </button>

          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border-2 border-gray-200 rounded-lg hover:bg-gray-50 transition-all">
            <Download className="w-5 h-5" />
            导出数据
          </button>
        </div>
      </div>

      {/* 供应商列表 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">供应商</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">联系方式</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">经营类目</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">商品数</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">月交易额</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">绩效评分</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">状态</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-700 uppercase">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSuppliers.map((supplier, index) => (
                <motion.tr
                  key={supplier.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center text-2xl">
                        {supplier.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{supplier.name}</p>
                        <p className="text-sm text-gray-500">ID: {supplier.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Phone className="w-4 h-4 text-gray-400" />
                        {supplier.phone}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Mail className="w-4 h-4 text-gray-400" />
                        {supplier.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        {supplier.location}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {supplier.categories.map((cat, i) => (
                        <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-gray-400" />
                      <span className="font-semibold text-gray-900">{supplier.productsCount}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-500" />
                      <span className="font-semibold text-gray-900">¥{(supplier.monthlyVolume / 10000).toFixed(1)}万</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            supplier.performanceScore >= 90 ? 'bg-green-500' :
                            supplier.performanceScore >= 80 ? 'bg-blue-500' :
                            'bg-yellow-500'
                          }`}
                          style={{ width: `${supplier.performanceScore}%` }}
                        />
                      </div>
                      <span className="font-semibold text-sm text-gray-900">{supplier.performanceScore}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(supplier.status)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors group">
                        <Eye className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                      </button>
                      <button className="p-2 hover:bg-purple-50 rounded-lg transition-colors group">
                        <Edit className="w-4 h-4 text-gray-400 group-hover:text-purple-500" />
                      </button>
                      <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors group">
                        <MoreVertical className="w-4 h-4 text-gray-400 group-hover:text-gray-700" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredSuppliers.length === 0 && (
          <div className="p-12 text-center">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">暂无符合条件的供应商</p>
          </div>
        )}
      </div>
    </div>
  );
}