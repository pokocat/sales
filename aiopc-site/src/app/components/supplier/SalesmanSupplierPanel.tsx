import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Users,
  TrendingUp,
  DollarSign,
  Award,
  Target,
  CheckCircle,
  Clock,
  XCircle,
  Building2,
  Package,
  Calendar,
  ArrowRight,
  Sparkles,
  Gift,
  Star
} from 'lucide-react';

interface RecommendedSupplier {
  id: string;
  name: string;
  status: 'pending_recommender' | 'pending_manager' | 'pending_company' | 'approved' | 'rejected';
  joinDate: string;
  productCount: number;
  totalSales: number;
  commission: number;
  monthlyCommission: number;
}

export function SalesmanSupplierPanel() {
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month' | 'all'>('month');

  // 模拟业务员推荐的供应商数据
  const recommendedSuppliers: RecommendedSupplier[] = [
    {
      id: 'SUP-001',
      name: '深圳智温科技有限公司',
      status: 'approved',
      joinDate: '2024-11-20',
      productCount: 25,
      totalSales: 158600,
      commission: 15860,
      monthlyCommission: 8500
    },
    {
      id: 'SUP-005',
      name: '广州时尚生活用品公司',
      status: 'approved',
      joinDate: '2024-10-15',
      productCount: 42,
      totalSales: 286500,
      commission: 28650,
      monthlyCommission: 12300
    },
    {
      id: 'SUP-008',
      name: '杭州品质电器有限公司',
      status: 'approved',
      joinDate: '2024-09-10',
      productCount: 38,
      totalSales: 425800,
      commission: 42580,
      monthlyCommission: 15600
    },
    {
      id: 'SUP-012',
      name: '东莞创新科技公司',
      status: 'pending_manager',
      joinDate: '2024-12-08',
      productCount: 0,
      totalSales: 0,
      commission: 0,
      monthlyCommission: 0
    },
    {
      id: 'SUP-015',
      name: '上海优品制造',
      status: 'pending_recommender',
      joinDate: '2024-12-10',
      productCount: 0,
      totalSales: 0,
      commission: 0,
      monthlyCommission: 0
    }
  ];

  // 统计数据
  const stats = {
    totalSuppliers: recommendedSuppliers.length,
    approvedSuppliers: recommendedSuppliers.filter(s => s.status === 'approved').length,
    pendingSuppliers: recommendedSuppliers.filter(s => s.status.includes('pending')).length,
    totalSales: recommendedSuppliers.reduce((sum, s) => sum + s.totalSales, 0),
    totalCommission: recommendedSuppliers.reduce((sum, s) => sum + s.commission, 0),
    monthlyCommission: recommendedSuppliers.reduce((sum, s) => sum + s.monthlyCommission, 0)
  };

  // 等级进度
  const currentLevel = 2;
  const nextLevelRequirement = 10;
  const levelProgress = (stats.approvedSuppliers / nextLevelRequirement) * 100;

  const getStatusBadge = (status: RecommendedSupplier['status']) => {
    switch (status) {
      case 'approved':
        return { label: '已通过', color: 'bg-green-100 text-green-700 border-green-300', icon: CheckCircle };
      case 'pending_recommender':
        return { label: '待我审核', color: 'bg-yellow-100 text-yellow-700 border-yellow-300', icon: Clock };
      case 'pending_manager':
        return { label: '经理审核中', color: 'bg-blue-100 text-blue-700 border-blue-300', icon: Clock };
      case 'pending_company':
        return { label: '公司审核中', color: 'bg-purple-100 text-purple-700 border-purple-300', icon: Clock };
      case 'rejected':
        return { label: '已拒绝', color: 'bg-red-100 text-red-700 border-red-300', icon: XCircle };
    }
  };

  return (
    <div className="space-y-6">
      {/* 业务员等级卡片 */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-6 h-6" />
              <h2 className="text-2xl font-bold">业务员等级</h2>
            </div>
            <p className="text-white/90 text-sm">推荐优质供应商，获取丰厚佣金</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Star className="w-5 h-5 text-yellow-300" />
              <span className="font-bold text-lg">Lv.{currentLevel}</span>
            </div>
            <p className="text-xs text-white/80 mt-1">一级业务员</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-sm mb-1">累计推荐</p>
            <p className="text-3xl font-bold">{stats.totalSuppliers}</p>
            <p className="text-xs text-white/70 mt-1">家供应商</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-sm mb-1">已通过</p>
            <p className="text-3xl font-bold text-green-300">{stats.approvedSuppliers}</p>
            <p className="text-xs text-white/70 mt-1">正在产生收益</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-sm mb-1">审核中</p>
            <p className="text-3xl font-bold text-yellow-300">{stats.pendingSuppliers}</p>
            <p className="text-xs text-white/70 mt-1">等待审批</p>
          </div>
        </div>

        {/* 升级进度 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">距离下一级别</span>
            <span className="text-sm">
              {stats.approvedSuppliers}/{nextLevelRequirement}
            </span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${levelProgress}%` }}
              transition={{ duration: 1 }}
              className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full"
            />
          </div>
          <p className="text-xs text-white/80 mt-2">
            再推荐 {nextLevelRequirement - stats.approvedSuppliers} 家供应商通过审核，升级为二级业务员
          </p>
        </div>
      </div>

      {/* 收益统计 */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8" />
            <div className="text-right">
              <p className="text-sm text-white/80">累计销售额</p>
              <p className="text-2xl font-bold mt-1">¥{(stats.totalSales / 10000).toFixed(1)}万</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <ArrowRight className="w-4 h-4" />
            <span>供应商总业绩</span>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-8 h-8" />
            <div className="text-right">
              <p className="text-sm text-white/80">累计佣金</p>
              <p className="text-2xl font-bold mt-1">¥{(stats.totalCommission / 10000).toFixed(1)}万</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <Gift className="w-4 h-4" />
            <span>已结算收益</span>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8" />
            <div className="text-right">
              <p className="text-sm text-white/80">本月佣金</p>
              <p className="text-2xl font-bold mt-1">¥{(stats.monthlyCommission / 10000).toFixed(1)}万</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <Sparkles className="w-4 h-4" />
            <span>持续增长中</span>
          </div>
        </motion.div>
      </div>

      {/* 我推荐的供应商列表 */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                我推荐的供应商
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                管理您推荐的所有供应商，跟踪审核进度和收益情况
              </p>
            </div>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="today">今日</option>
              <option value="week">本周</option>
              <option value="month">本月</option>
              <option value="all">全部</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {recommendedSuppliers.map((supplier) => {
            const statusBadge = getStatusBadge(supplier.status);
            const StatusIcon = statusBadge.icon;

            return (
              <motion.div
                key={supplier.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  {/* Logo */}
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <Building2 className="w-7 h-7 text-white" />
                  </div>

                  {/* 基本信息 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-gray-900 truncate">{supplier.name}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full border ${statusBadge.color} flex items-center gap-1`}>
                        <StatusIcon className="w-3 h-3" />
                        {statusBadge.label}
                      </span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {supplier.id}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        推荐时间: {supplier.joinDate}
                      </span>
                      {supplier.status === 'approved' && (
                        <>
                          <span className="flex items-center gap-1">
                            <Package className="w-4 h-4" />
                            {supplier.productCount} 个产品
                          </span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            销售额: ¥{(supplier.totalSales / 10000).toFixed(1)}万
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* 收益数据 */}
                  {supplier.status === 'approved' && (
                    <div className="flex gap-6 px-6 border-l border-r border-gray-200">
                      <div className="text-center">
                        <p className="text-xs text-gray-600 mb-1">累计佣金</p>
                        <p className="text-lg font-bold text-green-600">
                          ¥{supplier.commission.toLocaleString()}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-600 mb-1">本月佣金</p>
                        <p className="text-lg font-bold text-blue-600">
                          ¥{supplier.monthlyCommission.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* 操作按钮 */}
                  <div>
                    {supplier.status === 'pending_recommender' ? (
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all text-sm font-medium shadow-md flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        立即审核
                      </button>
                    ) : supplier.status.includes('pending') ? (
                      <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium cursor-default flex items-center gap-2">
                        <Clock className="w-4 h-4 animate-pulse" />
                        审核中
                      </button>
                    ) : (
                      <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        查看产品
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {recommendedSuppliers.length === 0 && (
          <div className="p-12 text-center">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">还没有推荐供应商</p>
            <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              立即邀请供应商
            </button>
          </div>
        )}
      </div>

      {/* 佣金规则说明 */}
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
        <div className="flex items-start gap-3">
          <Gift className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-orange-900 mb-2">佣金规则</h4>
            <ul className="space-y-1.5 text-sm text-orange-800">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-orange-600" />
                供应商产生的订单，业务员获得订单金额的 <strong>10%</strong> 作为佣金
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-orange-600" />
                佣金按月结算，每月5号发放上月佣金
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-orange-600" />
                供应商合作期间，持续享受佣金收益
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-orange-600" />
                推荐10家以上通过审核的供应商，升级为二级业务员，佣金比例提升至 <strong>12%</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
