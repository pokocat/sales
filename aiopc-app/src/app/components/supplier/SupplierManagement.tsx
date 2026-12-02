import { useState } from 'react';
import {
  Building2,
  Plus,
  Search,
  Filter,
  MapPin,
  Phone,
  Mail,
  Star,
  Package,
  TrendingUp,
  Globe,
  ChevronRight,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  BarChart3,
  Users,
  DollarSign,
} from 'lucide-react';

type SupplierType = 'domestic' | 'overseas' | 'manufacturer' | 'distributor';
type SupplierStatus = 'active' | 'pending' | 'suspended';

interface Supplier {
  id: string;
  name: string;
  type: SupplierType;
  status: SupplierStatus;
  country: string;
  city: string;
  contact: string;
  phone: string;
  email: string;
  rating: number;
  productsCount: number;
  monthlyVolume: number;
  categories: string[];
  cooperationYears: number;
  certification: string[];
}

interface SupplierManagementProps {
  onNavigateToReview?: () => void;
}

export function SupplierManagement({ onNavigateToReview }: SupplierManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<SupplierType | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // 模拟供应商数据
  const suppliers: Supplier[] = [
    {
      id: '1',
      name: '优品国际贸易有限公司',
      type: 'overseas',
      status: 'active',
      country: '美国',
      city: '洛杉矶',
      contact: '张经理',
      phone: '+1 323-555-0123',
      email: 'zhang@youpin.com',
      rating: 4.8,
      productsCount: 156,
      monthlyVolume: 285000,
      categories: ['营养补充剂', '保健品', '个护'],
      cooperationYears: 3,
      certification: ['FDA认证', 'GMP认证', '海关备案'],
    },
    {
      id: '2',
      name: '健康知识学院',
      type: 'distributor',
      status: 'active',
      country: '中国',
      city: '上海',
      contact: '李老师',
      phone: '021-88888888',
      email: 'li@health.com',
      rating: 4.9,
      productsCount: 89,
      monthlyVolume: 0,
      categories: ['知识付费', '在线课程'],
      cooperationYears: 2,
      certification: ['ISO认证', '教育资质'],
    },
    {
      id: '3',
      name: '良品药业供应链',
      type: 'manufacturer',
      status: 'active',
      country: '中国',
      city: '广州',
      contact: '王总',
      phone: '020-12345678',
      email: 'wang@medicine.com',
      rating: 4.7,
      productsCount: 234,
      monthlyVolume: 520000,
      categories: ['处方药', 'OTC', '保健品'],
      cooperationYears: 5,
      certification: ['药品经营许可证', 'GSP认证', 'GMP认证'],
    },
    {
      id: '4',
      name: '跨境优选供应商',
      type: 'overseas',
      status: 'active',
      country: '日本',
      city: '东京',
      contact: '田中先生',
      phone: '+81 3-1234-5678',
      email: 'tanaka@jp-supplier.com',
      rating: 4.6,
      productsCount: 178,
      monthlyVolume: 345000,
      categories: ['美妆', '母婴', '食品'],
      cooperationYears: 4,
      certification: ['原产地证明', '质检报告', '海关备案'],
    },
  ];

  const typeOptions = [
    { value: 'all' as const, label: '全部类型', icon: Building2 },
    { value: 'domestic' as const, label: '国内供应商', icon: MapPin },
    { value: 'overseas' as const, label: '海外供应商', icon: Globe },
    { value: 'manufacturer' as const, label: '生产厂家', icon: Package },
    { value: 'distributor' as const, label: '经销商', icon: TrendingUp },
  ];

  const getStatusInfo = (status: SupplierStatus) => {
    switch (status) {
      case 'active':
        return { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50', text: '合作中' };
      case 'pending':
        return { icon: AlertCircle, color: 'text-orange-500', bg: 'bg-orange-50', text: '待审核' };
      case 'suspended':
        return { icon: XCircle, color: 'text-red-500', bg: 'bg-red-50', text: '已暂停' };
    }
  };

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.contact.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || supplier.type === selectedType;
    return matchesSearch && matchesType;
  });

  // 添加待审核供应商数据（模拟）
  const pendingSuppliers = 5; // 待审核数量

  // 统计数据
  const stats = {
    total: suppliers.length,
    active: suppliers.filter(s => s.status === 'active').length,
    pending: pendingSuppliers,
    totalVolume: suppliers.reduce((sum, s) => sum + s.monthlyVolume, 0),
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">供应商管理</h1>
        <p className="text-gray-600">管理和维护供应商信息，优化供应链合作</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs mb-0.5">供应商总数</p>
              <p className="text-2xl font-semibold text-blue-600">{stats.total}</p>
            </div>
            <Building2 className="w-8 h-8 text-blue-500 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs mb-0.5">合作中</p>
              <p className="text-2xl font-semibold text-green-600">{stats.active}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500 opacity-20" />
          </div>
        </div>

        <button
          onClick={onNavigateToReview}
          className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-purple-500 hover:shadow-md transition-all text-left group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs mb-0.5">待审核</p>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-semibold text-purple-600">{stats.pending}</p>
                <ChevronRight className="w-4 h-4 text-purple-500 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            <AlertCircle className="w-8 h-8 text-purple-500 opacity-20" />
          </div>
        </button>

        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs mb-0.5">月度交易总额</p>
              <p className="text-2xl font-semibold text-orange-600">¥{(stats.totalVolume / 10000).toFixed(0)}万</p>
            </div>
            <DollarSign className="w-8 h-8 text-orange-500 opacity-20" />
          </div>
        </div>
      </div>

      {/* 操作栏 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* 搜索框 */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="✨ AI智能搜索供应商名称、联系人..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
            />
          </div>

          {/* 类型筛选 */}
          <div className="flex gap-2 overflow-x-auto">
            {typeOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  onClick={() => setSelectedType(option.value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                    selectedType === option.value
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{option.label}</span>
                </button>
              );
            })}
          </div>

          {/* 添加按钮 */}
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>添加供应商</span>
          </button>
        </div>
      </div>

      {/* 供应商列表 */}
      <div className="space-y-4">
        {filteredSuppliers.map((supplier) => {
          const statusInfo = getStatusInfo(supplier.status);
          const StatusIcon = statusInfo.icon;

          return (
            <div
              key={supplier.id}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-6">
                {/* 供应商信息 */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      {/* 图标 */}
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-8 h-8 text-white" />
                      </div>

                      {/* 基本信息 */}
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold">{supplier.name}</h3>
                          <span className={`px-3 py-1 ${statusInfo.bg} ${statusInfo.color} rounded-full text-xs font-medium flex items-center gap-1`}>
                            <StatusIcon className="w-3 h-3" />
                            {statusInfo.text}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{supplier.country} · {supplier.city}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Phone className="w-4 h-4" />
                            <span>{supplier.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Mail className="w-4 h-4" />
                            <span>{supplier.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Star className="w-4 h-4 fill-current text-yellow-500" />
                            <span>{supplier.rating}分</span>
                          </div>
                        </div>

                        {/* 经营类目 */}
                        <div className="flex items-center gap-2 mt-3">
                          <span className="text-sm text-gray-500">经营类目:</span>
                          <div className="flex gap-2">
                            {supplier.categories.map((cat, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs"
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* 认证信息 */}
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-sm text-gray-500">资质认证:</span>
                          <div className="flex gap-2">
                            {supplier.certification.slice(0, 3).map((cert, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-green-50 text-green-600 rounded text-xs flex items-center gap-1"
                              >
                                <CheckCircle className="w-3 h-3" />
                                {cert}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 统计数据 */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                    <div className="text-center">
                      <p className="text-2xl font-semibold text-blue-600">{supplier.productsCount}</p>
                      <p className="text-sm text-gray-500 mt-1">供应产品数</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-semibold text-green-600">
                        {supplier.monthlyVolume > 0 ? `¥${(supplier.monthlyVolume / 10000).toFixed(0)}万` : '--'}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">月度交易额</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-semibold text-purple-600">{supplier.cooperationYears}</p>
                      <p className="text-sm text-gray-500 mt-1">合作年限</p>
                    </div>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex flex-col gap-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <BarChart3 className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 空状态 */}
      {filteredSuppliers.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">暂无符合条件的供应商</p>
          <p className="text-sm text-gray-400">尝试调整搜索条件或添加新的供应商</p>
        </div>
      )}
    </div>
  );
}