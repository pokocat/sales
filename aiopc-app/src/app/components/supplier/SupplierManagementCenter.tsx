import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Building2,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  Package,
  UserPlus,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Award,
  Briefcase,
  Target,
  ArrowRight,
  FileText,
  ChevronRight,
  Sparkles,
  BadgeCheck,
  UserCheck
} from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  businessLicense: string;
  category: string;
  status: 'pending_recommender' | 'pending_manager' | 'pending_company' | 'approved' | 'rejected';
  joinDate: string;
  recommender: {
    id: string;
    name: string;
    role: 'salesman' | 'manager';
    level: string;
  };
  manager?: {
    id: string;
    name: string;
  };
  productCount: number;
  totalSales: number;
  commission: number;
  auditHistory: AuditRecord[];
  companyInfo: {
    registeredCapital: string;
    foundedYear: string;
    employeeCount: string;
    mainProducts: string;
  };
}

interface AuditRecord {
  id: string;
  auditor: string;
  role: string;
  action: 'approved' | 'rejected' | 'returned';
  comment: string;
  timestamp: string;
}

export function SupplierManagementCenter() {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [showAuditModal, setShowAuditModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // 模拟供应商数据
  const suppliers: Supplier[] = [
    {
      id: 'SUP-001',
      name: '深圳智温科技有限公司',
      contactPerson: '张明',
      phone: '138-0000-1234',
      email: 'zhangming@zhiwen.com',
      address: '广东省深圳市南山区科技园',
      businessLicense: '91440300XXXXXXXX',
      category: '智能家居',
      status: 'pending_recommender',
      joinDate: '2024-12-10',
      recommender: {
        id: 'SALES-001',
        name: '李晓华',
        role: 'salesman',
        level: '一级业务员'
      },
      productCount: 0,
      totalSales: 0,
      commission: 0,
      auditHistory: [],
      companyInfo: {
        registeredCapital: '500万',
        foundedYear: '2020',
        employeeCount: '50-100人',
        mainProducts: '智能保温杯、智能水壶、智能餐具'
      }
    },
    {
      id: 'SUP-002',
      name: '广州优品供应链有限公司',
      contactPerson: '王芳',
      phone: '139-0000-5678',
      email: 'wangfang@youpin.com',
      address: '广东省广州市天河区珠江新城',
      businessLicense: '91440100XXXXXXXX',
      category: '日用百货',
      status: 'pending_manager',
      joinDate: '2024-12-08',
      recommender: {
        id: 'SALES-002',
        name: '赵强',
        role: 'salesman',
        level: '二级业务员'
      },
      manager: {
        id: 'MGR-001',
        name: '刘经理'
      },
      productCount: 0,
      totalSales: 0,
      commission: 0,
      auditHistory: [
        {
          id: 'AUD-001',
          auditor: '赵强',
          role: '推荐业务员',
          action: 'approved',
          comment: '供应商资质齐全，产品线丰富，建议通过',
          timestamp: '2024-12-09 10:30:00'
        }
      ],
      companyInfo: {
        registeredCapital: '1000万',
        foundedYear: '2018',
        employeeCount: '100-200人',
        mainProducts: '日用品、厨房用品、清洁用品'
      }
    },
    {
      id: 'SUP-003',
      name: '东莞精品制造有限公司',
      contactPerson: '陈杰',
      phone: '137-0000-9876',
      email: 'chenjie@jingpin.com',
      address: '广东省东莞市长安镇工业园',
      businessLicense: '91441900XXXXXXXX',
      category: '电子产品',
      status: 'pending_company',
      joinDate: '2024-12-05',
      recommender: {
        id: 'SALES-003',
        name: '孙丽',
        role: 'salesman',
        level: '一级业务员'
      },
      manager: {
        id: 'MGR-002',
        name: '周经理'
      },
      productCount: 0,
      totalSales: 0,
      commission: 0,
      auditHistory: [
        {
          id: 'AUD-002',
          auditor: '孙丽',
          role: '推荐业务员',
          action: 'approved',
          comment: '工厂实力强，质量可靠',
          timestamp: '2024-12-06 14:20:00'
        },
        {
          id: 'AUD-003',
          auditor: '周经理',
          role: '业务经理',
          action: 'approved',
          comment: '已实地考察，生产能力强，同意推荐',
          timestamp: '2024-12-07 16:45:00'
        }
      ],
      companyInfo: {
        registeredCapital: '2000万',
        foundedYear: '2015',
        employeeCount: '200-500人',
        mainProducts: '智能穿戴、数码配件、电子产品'
      }
    },
    {
      id: 'SUP-004',
      name: '杭州品质生活科技公司',
      contactPerson: '林涛',
      phone: '136-0000-3456',
      email: 'lintao@pzsh.com',
      address: '浙江省杭州市滨江区高新园区',
      businessLicense: '91330100XXXXXXXX',
      category: '生活电器',
      status: 'approved',
      joinDate: '2024-11-20',
      recommender: {
        id: 'SALES-001',
        name: '李晓华',
        role: 'salesman',
        level: '一级业务员'
      },
      manager: {
        id: 'MGR-001',
        name: '刘经理'
      },
      productCount: 25,
      totalSales: 158600,
      commission: 15860,
      auditHistory: [
        {
          id: 'AUD-004',
          auditor: '李晓华',
          role: '推荐业务员',
          action: 'approved',
          comment: '优质供应商，产品质量好',
          timestamp: '2024-11-21 09:15:00'
        },
        {
          id: 'AUD-005',
          auditor: '刘经理',
          role: '业务经理',
          action: 'approved',
          comment: '资质审核通过',
          timestamp: '2024-11-22 11:30:00'
        },
        {
          id: 'AUD-006',
          auditor: '张总',
          role: '公司负责人',
          action: 'approved',
          comment: '同意合作，欢迎入驻',
          timestamp: '2024-11-23 15:00:00'
        }
      ],
      companyInfo: {
        registeredCapital: '1500万',
        foundedYear: '2019',
        employeeCount: '100-200人',
        mainProducts: '小家电、厨房电器、个护电器'
      }
    },
    {
      id: 'SUP-005',
      name: '义乌小商品批发中心',
      contactPerson: '黄敏',
      phone: '135-0000-7890',
      email: 'huangmin@yiwu.com',
      address: '浙江省义乌市国际商贸城',
      businessLicense: '91330782XXXXXXXX',
      category: '日用百货',
      status: 'rejected',
      joinDate: '2024-12-01',
      recommender: {
        id: 'SALES-004',
        name: '吴磊',
        role: 'salesman',
        level: '二级业务员'
      },
      productCount: 0,
      totalSales: 0,
      commission: 0,
      auditHistory: [
        {
          id: 'AUD-007',
          auditor: '吴磊',
          role: '推荐业务员',
          action: 'approved',
          comment: '货源丰富，价格有优势',
          timestamp: '2024-12-02 10:00:00'
        },
        {
          id: 'AUD-008',
          auditor: '刘经理',
          role: '业务经理',
          action: 'rejected',
          comment: '产品质量参差不齐，品牌授权不全，暂不通过',
          timestamp: '2024-12-03 14:30:00'
        }
      ],
      companyInfo: {
        registeredCapital: '300万',
        foundedYear: '2021',
        employeeCount: '20-50人',
        mainProducts: '小商品、饰品、玩具'
      }
    }
  ];

  const getStatusBadge = (status: Supplier['status']) => {
    switch (status) {
      case 'pending_recommender':
        return {
          label: '待推荐人审核',
          color: 'bg-yellow-100 text-yellow-700 border-yellow-300',
          icon: Clock
        };
      case 'pending_manager':
        return {
          label: '待经理审核',
          color: 'bg-blue-100 text-blue-700 border-blue-300',
          icon: UserCheck
        };
      case 'pending_company':
        return {
          label: '待公司审核',
          color: 'bg-purple-100 text-purple-700 border-purple-300',
          icon: BadgeCheck
        };
      case 'approved':
        return {
          label: '已通过',
          color: 'bg-green-100 text-green-700 border-green-300',
          icon: CheckCircle
        };
      case 'rejected':
        return {
          label: '已拒绝',
          color: 'bg-red-100 text-red-700 border-red-300',
          icon: XCircle
        };
    }
  };

  const getFilteredSuppliers = () => {
    let filtered = suppliers;

    // 标签页筛选
    if (activeTab !== 'all') {
      if (activeTab === 'pending') {
        filtered = filtered.filter(s => s.status.includes('pending'));
      } else {
        filtered = filtered.filter(s => s.status === activeTab);
      }
    }

    // 状态筛选
    if (filterStatus !== 'all') {
      filtered = filtered.filter(s => s.status === filterStatus);
    }

    // 搜索筛选
    if (searchQuery) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredSuppliers = getFilteredSuppliers();

  // 统计数据
  const stats = {
    total: suppliers.length,
    pending: suppliers.filter(s => s.status.includes('pending')).length,
    approved: suppliers.filter(s => s.status === 'approved').length,
    rejected: suppliers.filter(s => s.status === 'rejected').length,
    totalSales: suppliers.reduce((sum, s) => sum + s.totalSales, 0),
    totalCommission: suppliers.reduce((sum, s) => sum + s.commission, 0)
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 页面头部 */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <Building2 className="w-8 h-8 text-blue-600" />
                供应商管理中心
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                多级审核流程 · 业务员推荐 · 收益分配管理
              </p>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center gap-2 shadow-lg">
              <UserPlus className="w-4 h-4" />
              邀请供应商入驻
            </button>
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-6 gap-4">
            <motion.div
              whileHover={{ y: -2 }}
              className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">总供应商</span>
                <Building2 className="w-4 h-4 text-gray-400" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-xs text-gray-500 mt-1">家合作企业</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-yellow-700">待审核</span>
                <Clock className="w-4 h-4 text-yellow-600" />
              </div>
              <p className="text-2xl font-bold text-yellow-900">{stats.pending}</p>
              <p className="text-xs text-yellow-600 mt-1">需要处理</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-green-700">已通过</span>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-green-900">{stats.approved}</p>
              <p className="text-xs text-green-600 mt-1">可供货</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-4 border border-red-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-red-700">已拒绝</span>
                <XCircle className="w-4 h-4 text-red-600" />
              </div>
              <p className="text-2xl font-bold text-red-900">{stats.rejected}</p>
              <p className="text-xs text-red-600 mt-1">不符合要求</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-blue-700">总销售额</span>
                <TrendingUp className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-blue-900">¥{(stats.totalSales / 10000).toFixed(1)}万</p>
              <p className="text-xs text-blue-600 mt-1">累计业绩</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-purple-700">总佣金</span>
                <DollarSign className="w-4 h-4 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-purple-900">¥{(stats.totalCommission / 10000).toFixed(1)}万</p>
              <p className="text-xs text-purple-600 mt-1">业务员收益</p>
            </motion.div>
          </div>
        </div>

        {/* 标签页和筛选 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-4">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex gap-2">
              {[
                { key: 'all', label: '全部', count: stats.total },
                { key: 'pending', label: '待审核', count: stats.pending },
                { key: 'approved', label: '已通过', count: stats.approved },
                { key: 'rejected', label: '已拒绝', count: stats.rejected }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.key
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {tab.label}
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.key
                      ? 'bg-white/20'
                      : 'bg-gray-200'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索供应商..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">全部状态</option>
                <option value="pending_recommender">待推荐人审核</option>
                <option value="pending_manager">待经理审核</option>
                <option value="pending_company">待公司审核</option>
                <option value="approved">已通过</option>
                <option value="rejected">已拒绝</option>
              </select>
            </div>
          </div>

          {/* 供应商列表 */}
          <div className="divide-y divide-gray-200">
            {filteredSuppliers.map((supplier) => {
              const statusBadge = getStatusBadge(supplier.status);
              const StatusIcon = statusBadge.icon;

              return (
                <motion.div
                  key={supplier.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {/* 供应商Logo */}
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>

                    {/* 基本信息 */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">{supplier.name}</h3>
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                          {supplier.id}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${statusBadge.color} flex items-center gap-1`}>
                          <StatusIcon className="w-3 h-3" />
                          {statusBadge.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-600">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {supplier.contactPerson}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {supplier.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {supplier.address}
                        </span>
                        <span className="flex items-center gap-1">
                          <Package className="w-3 h-3" />
                          {supplier.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                        <span className="flex items-center gap-1">
                          <UserPlus className="w-3 h-3" />
                          推荐人: {supplier.recommender.name} ({supplier.recommender.level})
                        </span>
                        {supplier.manager && (
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3 h-3" />
                            经理: {supplier.manager.name}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          入驻: {supplier.joinDate}
                        </span>
                      </div>
                    </div>

                    {/* 业绩数据 */}
                    {supplier.status === 'approved' && (
                      <div className="flex gap-6 px-6 border-l border-r border-gray-200">
                        <div className="text-center">
                          <p className="text-xs text-gray-600 mb-1">产品数</p>
                          <p className="text-lg font-bold text-gray-900">{supplier.productCount}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-gray-600 mb-1">销售额</p>
                          <p className="text-lg font-bold text-blue-600">¥{(supplier.totalSales / 10000).toFixed(1)}万</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-gray-600 mb-1">佣金</p>
                          <p className="text-lg font-bold text-green-600">¥{supplier.commission.toLocaleString()}</p>
                        </div>
                      </div>
                    )}

                    {/* 操作按钮 */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedSupplier(supplier)}
                        className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        查看详情
                      </button>
                      {supplier.status.includes('pending') && (
                        <button
                          onClick={() => {
                            setSelectedSupplier(supplier);
                            setShowAuditModal(true);
                          }}
                          className="px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all text-sm font-medium flex items-center gap-1 shadow-md"
                        >
                          <CheckCircle className="w-4 h-4" />
                          审核
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 审核进度条 */}
                  {supplier.status !== 'rejected' && supplier.status !== 'approved' && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-medium text-gray-700">审核进度</span>
                            <span className="text-xs text-gray-500">
                              {supplier.status === 'pending_recommender' ? '1/3' : supplier.status === 'pending_manager' ? '2/3' : '3/3'}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {['推荐人', '经理', '公司'].map((step, index) => {
                              const stepStatus = 
                                (supplier.status === 'pending_recommender' && index === 0) ? 'active' :
                                (supplier.status === 'pending_manager' && index === 1) ? 'active' :
                                (supplier.status === 'pending_company' && index === 2) ? 'active' :
                                (supplier.status === 'pending_manager' && index === 0) ? 'completed' :
                                (supplier.status === 'pending_company' && index < 2) ? 'completed' :
                                'pending';

                              return (
                                <div key={step} className="flex-1 flex items-center">
                                  <div className="flex items-center gap-2 flex-1">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                                      stepStatus === 'completed' ? 'bg-green-500 text-white' :
                                      stepStatus === 'active' ? 'bg-blue-500 text-white animate-pulse' :
                                      'bg-gray-200 text-gray-500'
                                    }`}>
                                      {stepStatus === 'completed' ? <CheckCircle className="w-4 h-4" /> : index + 1}
                                    </div>
                                    <span className={`text-xs font-medium ${
                                      stepStatus === 'active' ? 'text-blue-600' :
                                      stepStatus === 'completed' ? 'text-green-600' :
                                      'text-gray-400'
                                    }`}>
                                      {step}
                                    </span>
                                  </div>
                                  {index < 2 && (
                                    <ChevronRight className={`w-4 h-4 mx-2 ${
                                      stepStatus === 'completed' ? 'text-green-500' : 'text-gray-300'
                                    }`} />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {filteredSuppliers.length === 0 && (
            <div className="p-12 text-center">
              <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">暂无符合条件的供应商</p>
            </div>
          )}
        </div>
      </div>

      {/* 供应商详情抽屉 */}
      {selectedSupplier && !showAuditModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-end"
          onClick={() => setSelectedSupplier(null)}
        >
          <motion.div
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            className="bg-white w-full max-w-2xl h-full overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">供应商详情</h2>
                <button
                  onClick={() => setSelectedSupplier(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* 基本信息 */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  基本信息
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">公司名称</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">供应商编号</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.id}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">联系人</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.contactPerson}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">联系电话</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.phone}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-600 mb-1">邮箱地址</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.email}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-600 mb-1">公司地址</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.address}</p>
                  </div>
                </div>
              </div>

              {/* 公司信息 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  公司信息
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">营业执照</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.businessLicense}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">注册资金</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.companyInfo.registeredCapital}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">成立年份</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.companyInfo.foundedYear}年</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">员工规模</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.companyInfo.employeeCount}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-600 mb-1">主营产品</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.companyInfo.mainProducts}</p>
                  </div>
                </div>
              </div>

              {/* 推荐信息 */}
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  推荐信息
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">推荐业务员</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.recommender.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">业务员级别</p>
                    <p className="font-medium text-gray-900">{selectedSupplier.recommender.level}</p>
                  </div>
                  {selectedSupplier.manager && (
                    <>
                      <div>
                        <p className="text-gray-600 mb-1">上级经理</p>
                        <p className="font-medium text-gray-900">{selectedSupplier.manager.name}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 mb-1">入驻日期</p>
                        <p className="font-medium text-gray-900">{selectedSupplier.joinDate}</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* 审核历史 */}
              {selectedSupplier.auditHistory.length > 0 && (
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-gray-600" />
                    审核历史
                  </h3>
                  <div className="space-y-4">
                    {selectedSupplier.auditHistory.map((record) => (
                      <div key={record.id} className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          record.action === 'approved' ? 'bg-green-100' :
                          record.action === 'rejected' ? 'bg-red-100' :
                          'bg-yellow-100'
                        }`}>
                          {record.action === 'approved' ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : record.action === 'rejected' ? (
                            <XCircle className="w-5 h-5 text-red-600" />
                          ) : (
                            <AlertTriangle className="w-5 h-5 text-yellow-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-medium text-gray-900">{record.auditor}</p>
                            <span className="text-xs text-gray-500">{record.timestamp}</span>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">{record.role}</p>
                          <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                            {record.comment}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
