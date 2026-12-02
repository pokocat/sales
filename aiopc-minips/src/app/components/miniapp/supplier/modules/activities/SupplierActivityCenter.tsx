// 供应商活动申报中心 - 赛博朋克黄绿黑风格
import { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { 
  Calendar,
  Gift,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Tag,
  Target,
  Zap,
  Package
} from 'lucide-react';
import { useSupplier } from '../../SupplierContext';

interface Activity {
  id: string;
  name: string;
  type: '限时折扣' | '满减优惠' | '秒杀' | '拼团';
  status: 'upcoming' | 'ongoing' | 'ended';
  startDate: string;
  endDate: string;
  description: string;
  participantCount: number;
  salesTarget: number;
  currentSales: number;
  image: string;
}

interface Application {
  id: string;
  activityName: string;
  productName: string;
  productImage: string;
  discount: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedAt: string;
  reviewedAt?: string;
  reason?: string;
  expectedSales: number;
  actualSales?: number;
}

export function SupplierActivityCenter() {
  const { dashboardData } = useSupplier();
  const [currentTab, setCurrentTab] = useState<'activities' | 'applications' | 'performance'>('activities');
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  // Mock data - 活动列表
  const [activities] = useState<Activity[]>([
    {
      id: 'A001',
      name: '618年中大促',
      type: '满减优惠',
      status: 'ongoing',
      startDate: '2026-06-01',
      endDate: '2026-06-18',
      description: '满200减30，满500减100',
      participantCount: 156,
      salesTarget: 1000000,
      currentSales: 678000,
      image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=400',
    },
    {
      id: 'A002',
      name: '夏日清凉季',
      type: '限时折扣',
      status: 'upcoming',
      startDate: '2026-07-01',
      endDate: '2026-07-15',
      description: '指定品类8折起',
      participantCount: 89,
      salesTarget: 500000,
      currentSales: 0,
      image: 'https://images.unsplash.com/photo-1523294587484-bae6cc870010?w=400',
    },
    {
      id: 'A003',
      name: '限时秒杀',
      type: '秒杀',
      status: 'ongoing',
      startDate: '2026-05-10',
      endDate: '2026-05-20',
      description: '每日10点开抢',
      participantCount: 234,
      salesTarget: 200000,
      currentSales: 156000,
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
    },
  ]);

  // Mock data - 我的申报
  const [applications] = useState<Application[]>([
    {
      id: 'AP001',
      activityName: '618年中大促',
      productName: '智能温控保温杯',
      productImage: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
      discount: '满200减30',
      status: 'approved',
      appliedAt: '2026-05-20 10:30',
      reviewedAt: '2026-05-21 14:20',
      expectedSales: 50000,
      actualSales: 32000,
    },
    {
      id: 'AP002',
      activityName: '限时秒杀',
      productName: '无线蓝牙耳机',
      productImage: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
      discount: '秒杀价¥199',
      status: 'pending',
      appliedAt: '2026-05-25 16:45',
      expectedSales: 30000,
    },
    {
      id: 'AP003',
      activityName: '夏日清凉季',
      productName: '有机花茶礼盒',
      productImage: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
      discount: '8折优惠',
      status: 'rejected',
      appliedAt: '2026-05-18 09:15',
      reviewedAt: '2026-05-19 11:30',
      reason: '商品品类不符合活动要求',
    },
  ]);

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'ongoing':
        return { label: '进行中', color: 'text-green-600', bg: 'bg-green-100', icon: Zap };
      case 'upcoming':
        return { label: '即将开始', color: 'text-blue-600', bg: 'bg-blue-100', icon: Clock };
      case 'ended':
        return { label: '已结束', color: 'text-gray-600', bg: 'bg-gray-100', icon: CheckCircle };
      default:
        return { label: '未知', color: 'text-gray-600', bg: 'bg-gray-100', icon: AlertCircle };
    }
  };

  const getApplicationStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: '待审核', color: 'text-orange-600', bg: 'bg-orange-100', icon: Clock };
      case 'approved':
        return { label: '已通过', color: 'text-green-600', bg: 'bg-green-100', icon: CheckCircle };
      case 'rejected':
        return { label: '已驳回', color: 'text-red-600', bg: 'bg-red-100', icon: XCircle };
      default:
        return { label: '未知', color: 'text-gray-600', bg: 'bg-gray-100', icon: AlertCircle };
    }
  };

  const handleApply = (activity: Activity) => {
    setSelectedActivity(activity);
    setShowApplyForm(true);
  };

  const submitApplication = () => {
    toast.success('申报提交成功，等待审核');
    setShowApplyForm(false);
    setSelectedActivity(null);
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-xl p-3">
            <span className="text-[9px] font-medium text-green-700 block mb-1">进行中</span>
            <span className="text-[18px] font-black text-green-700">
              {activities.filter(a => a.status === 'ongoing').length}
            </span>
          </div>
          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-400/30 rounded-xl p-3">
            <span className="text-[9px] font-medium text-blue-700 block mb-1">即将开始</span>
            <span className="text-[18px] font-black text-blue-700">
              {activities.filter(a => a.status === 'upcoming').length}
            </span>
          </div>
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-3">
            <span className="text-[9px] font-medium text-purple-700 block mb-1">我的申报</span>
            <span className="text-[18px] font-black text-purple-700">{applications.length}</span>
          </div>
        </div>

        {/* Tab切换 */}
        <div className="bg-white rounded-xl p-1 shadow-sm flex">
          {[
            { id: 'activities', label: '活动列表' },
            { id: 'applications', label: '我的申报' },
            { id: 'performance', label: '效果分析' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as any)}
              className={`flex-1 py-2 rounded-lg text-[11px] font-black transition-all ${
                currentTab === tab.id
                  ? 'bg-black text-[#CCFF00] shadow-sm'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 活动列表 */}
        {currentTab === 'activities' && (
          <div className="space-y-2">
            {activities.map((activity, index) => {
              const statusInfo = getStatusInfo(activity.status);
              const StatusIcon = statusInfo.icon;
              const progress = (activity.currentSales / activity.salesTarget) * 100;

              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm"
                >
                  {/* 活动图片 */}
                  <div className="relative h-32">
                    <img
                      src={activity.image}
                      alt={activity.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <span className={`px-2 py-1 ${statusInfo.bg} ${statusInfo.color} text-[8px] font-bold rounded-full flex items-center gap-1`}>
                        <StatusIcon className="w-3 h-3" />
                        {statusInfo.label}
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                      <h3 className="text-[14px] font-black text-white">{activity.name}</h3>
                    </div>
                  </div>

                  {/* 活动信息 */}
                  <div className="p-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-[8px] font-bold rounded">
                        {activity.type}
                      </span>
                      <span className="text-[9px] text-gray-500">
                        {activity.participantCount}个商家参与
                      </span>
                    </div>

                    <p className="text-[10px] text-gray-600">{activity.description}</p>

                    <div className="flex items-center gap-2 text-[9px] text-gray-500">
                      <Calendar className="w-3 h-3" />
                      <span>{activity.startDate} ~ {activity.endDate}</span>
                    </div>

                    {/* 进度条 */}
                    {activity.status === 'ongoing' && (
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[9px] text-gray-500">销售目标</span>
                          <span className="text-[9px] font-bold text-black">
                            {(progress).toFixed(1)}%
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-[9px] text-gray-500">
                            已完成 ¥{(activity.currentSales / 1000).toFixed(1)}k
                          </span>
                          <span className="text-[9px] text-gray-500">
                            目标 ¥{(activity.salesTarget / 1000).toFixed(1)}k
                          </span>
                        </div>
                      </div>
                    )}

                    {/* 操作按钮 */}
                    <button
                      onClick={() => handleApply(activity)}
                      disabled={activity.status === 'ended'}
                      className={`w-full py-2 rounded-lg text-[10px] font-black transition-all flex items-center justify-center gap-1 ${
                        activity.status === 'ended'
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-black text-[#CCFF00] hover:shadow-md'
                      }`}
                    >
                      <Plus className="w-3 h-3" />
                      {activity.status === 'ended' ? '活动已结束' : '申请参与'}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* 我的申报 */}
        {currentTab === 'applications' && (
          <div className="space-y-2">
            {applications.map((app, index) => {
              const statusInfo = getApplicationStatusInfo(app.status);
              const StatusIcon = statusInfo.icon;

              return (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl p-3 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-purple-600" />
                      <span className="text-[11px] font-bold text-black">{app.activityName}</span>
                    </div>
                    <span className={`px-2 py-0.5 ${statusInfo.bg} ${statusInfo.color} text-[8px] font-bold rounded flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {statusInfo.label}
                    </span>
                  </div>

                  <div className="flex items-start gap-3 mb-2">
                    <img
                      src={app.productImage}
                      alt={app.productName}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-bold text-black truncate mb-1">
                        {app.productName}
                      </h4>
                      <div className="space-y-0.5 text-[9px] text-gray-500">
                        <p>优惠: <span className="font-bold text-orange-600">{app.discount}</span></p>
                        <p>预期销售: <span className="font-bold text-black">¥{app.expectedSales.toLocaleString()}</span></p>
                        {app.actualSales !== undefined && (
                          <p>实际销售: <span className="font-bold text-green-600">¥{app.actualSales.toLocaleString()}</span></p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-[9px] text-gray-500 space-y-0.5">
                    <p>申请时间: {app.appliedAt}</p>
                    {app.reviewedAt && <p>审核时间: {app.reviewedAt}</p>}
                    {app.reason && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-2 mt-2">
                        <p className="text-red-600 font-bold">驳回原因: {app.reason}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* 效果分析 */}
        {currentTab === 'performance' && (
          <div className="space-y-4">
            {/* 总体数据 */}
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-4">
              <h3 className="text-[12px] font-black text-purple-900 mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                活动总体效果
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <p className="text-[9px] text-purple-700 mb-1">总销售额</p>
                  <p className="text-[16px] font-black text-purple-900">¥62k</p>
                </div>
                <div>
                  <p className="text-[9px] text-purple-700 mb-1">总订单数</p>
                  <p className="text-[16px] font-black text-purple-900">234</p>
                </div>
                <div>
                  <p className="text-[9px] text-purple-700 mb-1">ROI</p>
                  <p className="text-[16px] font-black text-green-600">3.2</p>
                </div>
              </div>
            </div>

            {/* 各活动效果 */}
            <div className="space-y-2">
              <h3 className="text-[13px] font-black text-black">各活动效果对比</h3>
              {[
                { name: '618年中大促', sales: 32000, orders: 156, roi: 3.8 },
                { name: '限时秒杀', sales: 18000, orders: 78, roi: 2.5 },
              ].map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl p-3 shadow-sm"
                >
                  <h4 className="text-[11px] font-bold text-black mb-2">{item.name}</h4>
                  <div className="grid grid-cols-3 gap-2 text-[10px]">
                    <div>
                      <p className="text-gray-500">销售额</p>
                      <p className="font-black text-black">¥{(item.sales / 1000).toFixed(1)}k</p>
                    </div>
                    <div>
                      <p className="text-gray-500">订单数</p>
                      <p className="font-black text-black">{item.orders}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">ROI</p>
                      <p className="font-black text-green-600">{item.roi}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* 底部占位 */}
        <div className="h-4"></div>
      </div>

      {/* 申报表单弹窗 */}
      {showApplyForm && selectedActivity && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end" onClick={() => setShowApplyForm(false)}>
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-white rounded-t-[30px] p-4 max-h-[80vh] overflow-y-auto"
          >
            <div className="space-y-4">
              {/* 标题 */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <h3 className="text-[14px] font-black text-black">申请参与活动</h3>
                <button
                  onClick={() => setShowApplyForm(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
                >
                  ✕
                </button>
              </div>

              {/* 活动信息 */}
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-3">
                <h4 className="text-[11px] font-black text-purple-900 mb-1">{selectedActivity.name}</h4>
                <p className="text-[9px] text-purple-700">{selectedActivity.description}</p>
              </div>

              {/* 表单 */}
              <div className="space-y-3">
                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">选择商品</label>
                  <select className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all">
                    <option>智能温控保温杯</option>
                    <option>无线蓝牙耳机</option>
                    <option>有机花茶礼盒</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">活动价格</label>
                  <input
                    type="number"
                    placeholder="请输入活动价格"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">预期销售额</label>
                  <input
                    type="number"
                    placeholder="请输入预期销售额"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">活动说明（可选）</label>
                  <textarea
                    rows={3}
                    placeholder="请简要说明参与活动的计划和预期效果"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all resize-none"
                  />
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-2">
                <button
                  onClick={() => setShowApplyForm(false)}
                  className="flex-1 py-2.5 bg-white text-black border border-gray-200 rounded-lg text-[11px] font-bold hover:bg-gray-50 transition-all"
                >
                  取消
                </button>
                <button
                  onClick={submitApplication}
                  className="flex-1 py-2.5 bg-black text-[#CCFF00] rounded-lg text-[11px] font-black hover:shadow-md transition-all"
                >
                  提交申请
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
