// 供应商收益财务 - 赛博朋克黄绿黑风格改造版
import { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Wallet, 
  Download, 
  FileText,
  AlertCircle,
  CreditCard,
  ChevronRight,
  CheckCircle
} from 'lucide-react';
import { useSupplier } from '../../SupplierContext';

interface SettlementPeriod {
  id: string;
  period: string;
  startDate: string;
  endDate: string;
  gmv: number;
  profit: number;
  orders: number;
  status: 'pending' | 'settled';
}

interface WithdrawalRecord {
  id: string;
  amount: number;
  account: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  completedAt?: string;
}

export function SupplierFinanceWithdraw() {
  const { dashboardData } = useSupplier();
  const [currentTab, setCurrentTab] = useState<'settlement' | 'withdraw' | 'records'>('settlement');
  const [showWithdrawForm, setShowWithdrawForm] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');

  // Mock data - 结算周期
  const [settlementPeriods] = useState<SettlementPeriod[]>([
    {
      id: 'S001',
      period: '2026年4月第4周',
      startDate: '2026-04-22',
      endDate: '2026-04-28',
      gmv: 28960,
      profit: 12340,
      orders: 68,
      status: 'pending',
    },
    {
      id: 'S002',
      period: '2026年4月第3周',
      startDate: '2026-04-15',
      endDate: '2026-04-21',
      gmv: 32180,
      profit: 14520,
      orders: 72,
      status: 'settled',
    },
    {
      id: 'S003',
      period: '2026年4月第2周',
      startDate: '2026-04-08',
      endDate: '2026-04-14',
      gmv: 26840,
      profit: 11890,
      orders: 61,
      status: 'settled',
    },
  ]);

  // Mock data - 提现记录
  const [withdrawalRecords] = useState<WithdrawalRecord[]>([
    {
      id: 'W001',
      amount: 10000,
      account: '招商银行(****8888)',
      status: 'completed',
      createdAt: '2026-04-25 10:30',
      completedAt: '2026-04-25 14:20',
    },
    {
      id: 'W002',
      amount: 5000,
      account: '支付宝(138****8888)',
      status: 'processing',
      createdAt: '2026-04-28 09:15',
    },
    {
      id: 'W003',
      amount: 8000,
      account: '招商银行(****8888)',
      status: 'completed',
      createdAt: '2026-04-20 16:45',
      completedAt: '2026-04-21 10:30',
    },
  ]);

  const getWithdrawalStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: '待审核', color: 'text-orange-600', bg: 'bg-orange-100' };
      case 'processing':
        return { label: '处理中', color: 'text-blue-600', bg: 'bg-blue-100' };
      case 'completed':
        return { label: '已完成', color: 'text-green-600', bg: 'bg-green-100' };
      case 'failed':
        return { label: '失败', color: 'text-red-600', bg: 'bg-red-100' };
      default:
        return { label: '未知', color: 'text-gray-600', bg: 'bg-gray-100' };
    }
  };

  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      toast.error('请输入有效的提现金额');
      return;
    }
    if (parseFloat(withdrawAmount) > dashboardData.availableBalance) {
      toast.error('提现金额不能超过可用余额');
      return;
    }
    toast.success('提现申请已提交');
    setShowWithdrawForm(false);
    setWithdrawAmount('');
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
      {/* 财务概览卡片 */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-white" />
            </div>
            <span className="text-[9px] font-medium text-green-700">可提现金额</span>
          </div>
          <p className="text-[20px] font-black text-green-700">
            ¥{dashboardData.availableBalance.toLocaleString()}
          </p>
        </div>

        <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-400/30 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
              <Clock className="w-4 h-4 text-white" />
            </div>
            <span className="text-[9px] font-medium text-amber-700">待结算金额</span>
          </div>
          <p className="text-[20px] font-black text-amber-700">
            ¥{dashboardData.pendingSettlement.toLocaleString()}
          </p>
        </div>

        <div className="bg-white rounded-xl p-3 shadow-sm">
          <span className="text-[9px] font-medium text-gray-500 block mb-1">已结算</span>
          <span className="text-[16px] font-black text-black">
            ¥{(dashboardData.settledAmount / 1000).toFixed(1)}k
          </span>
        </div>

        <div className="bg-white rounded-xl p-3 shadow-sm">
          <span className="text-[9px] font-medium text-gray-500 block mb-1">提现中</span>
          <span className="text-[16px] font-black text-blue-600">
            ¥{(dashboardData.withdrawingAmount / 1000).toFixed(1)}k
          </span>
        </div>
      </div>

      {/* Tab切换 */}
      <div className="bg-white rounded-xl p-1 shadow-sm flex">
        {[
          { id: 'settlement', label: '结算明细' },
          { id: 'withdraw', label: '提现管理' },
          { id: 'records', label: '提现记录' },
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

      {/* 结算明细 */}
      {currentTab === 'settlement' && (
        <div className="space-y-2">
          {settlementPeriods.map((period, index) => (
            <motion.div
              key={period.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-3 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" />
                  <span className="text-[11px] font-bold text-black">{period.period}</span>
                </div>
                <span className={`px-2 py-0.5 text-[8px] font-bold rounded ${
                  period.status === 'settled' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {period.status === 'settled' ? '已结算' : '待结算'}
                </span>
              </div>

              <div className="text-[9px] text-gray-500 mb-2">
                {period.startDate} ~ {period.endDate}
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <p className="text-[9px] text-gray-500">GMV</p>
                  <p className="text-[12px] font-black text-black">¥{period.gmv.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[9px] text-gray-500">利润</p>
                  <p className="text-[12px] font-black text-green-600">¥{period.profit.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[9px] text-gray-500">订单</p>
                  <p className="text-[12px] font-black text-blue-600">{period.orders}笔</p>
                </div>
              </div>

              <button className="w-full mt-2 py-1.5 bg-gray-50 text-gray-700 rounded-lg text-[10px] font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-1">
                查看明细
                <ChevronRight className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* 提现管理 */}
      {currentTab === 'withdraw' && (
        <div className="space-y-4">
          {/* 提现表单 */}
          <div className="bg-white rounded-xl p-4 shadow-sm space-y-3">
            <h3 className="text-[12px] font-black text-black flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              申请提现
            </h3>

            <div>
              <label className="text-[10px] font-bold text-gray-700 mb-1 block">提现金额</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[14px] font-black text-gray-400">¥</span>
                <input
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-8 pr-20 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-[14px] font-black outline-none focus:border-black transition-all"
                />
                <button
                  onClick={() => setWithdrawAmount(dashboardData.availableBalance.toString())}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 bg-black text-[#CCFF00] rounded text-[10px] font-black hover:shadow-md transition-all"
                >
                  全部
                </button>
              </div>
              <p className="text-[9px] text-gray-500 mt-1">
                可提现金额: ¥{dashboardData.availableBalance.toLocaleString()}
              </p>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-700 mb-1 block">提现账户</label>
              <select className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all">
                <option>招商银行(****8888)</option>
                <option>支付宝(138****8888)</option>
                <option>微信(张明)</option>
              </select>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div className="text-[9px] text-blue-700">
                <p className="font-bold mb-1">提现说明</p>
                <p>1. 工作日申请，1-3个工作日到账</p>
                <p>2. 单笔最低提现金额100元</p>
                <p>3. 提现免手续费</p>
              </div>
            </div>

            <button
              onClick={handleWithdraw}
              className="w-full py-2.5 bg-black text-[#CCFF00] rounded-lg text-[12px] font-black hover:shadow-md transition-all"
            >
              确认提现
            </button>
          </div>
        </div>
      )}

      {/* 提现记录 */}
      {currentTab === 'records' && (
        <div className="space-y-2">
          {withdrawalRecords.map((record, index) => {
            const statusInfo = getWithdrawalStatusInfo(record.status);
            return (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-3 shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-[12px] font-black text-black">
                        ¥{record.amount.toLocaleString()}
                      </p>
                      <p className="text-[9px] text-gray-500">{record.account}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 ${statusInfo.bg} ${statusInfo.color} text-[8px] font-bold rounded`}>
                    {statusInfo.label}
                  </span>
                </div>

                <div className="text-[9px] text-gray-500 space-y-0.5">
                  <p>申请时间: {record.createdAt}</p>
                  {record.completedAt && (
                    <p>完成时间: {record.completedAt}</p>
                  )}
                </div>

                {record.status === 'completed' && (
                  <div className="mt-2 flex items-center gap-1 text-green-600">
                    <CheckCircle className="w-3 h-3" />
                    <span className="text-[9px] font-bold">已到账</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 底部占位 */}
      <div className="h-4"></div>
    </div>
  );
}
