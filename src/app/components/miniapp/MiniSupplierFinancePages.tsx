import { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { TrendingUp, Clock, Wallet, Download, DollarSign, FileText, AlertCircle } from 'lucide-react';
import { DetailDrawer, StatusBadge } from './MiniDetailDrawer';
import { supplierFinanceData } from './supplierFinanceData';

// 销售业绩页面
export function MiniSupplierSalesData() {
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [showReportDrawer, setShowReportDrawer] = useState(false);
  const currentData = supplierFinanceData.salesData[dateRange];

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-black text-black">销售业绩</h1>
            <button
              onClick={() => setShowReportDrawer(true)}
              className="px-3 py-1.5 bg-black/10 backdrop-blur-md text-black text-[11px] font-bold rounded-lg hover:bg-black hover:text-[#CCFF00] transition-colors flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              导出
            </button>
          </div>

          <div className="flex gap-2 mb-4">
            {(['7d', '30d', '90d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-4 py-2 rounded-lg text-[11px] font-bold transition-colors ${
                  dateRange === range ? 'bg-black text-[#CCFF00]' : 'bg-white/40 text-black hover:bg-white/60'
                }`}
              >
                {range === '7d' ? '近7天' : range === '30d' ? '近30天' : '近90天'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col px-4 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">GMV</span>
              <span className="text-[20px] font-black font-mono leading-none text-black">¥{(currentData.gmv / 1000).toFixed(1)}k</span>
            </div>
            <div className="flex flex-col px-4 py-3 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">订单数</span>
              <span className="text-[20px] font-black font-mono leading-none text-black">{currentData.orders}</span>
            </div>
            <div className="flex flex-col px-4 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">客单价</span>
              <span className="text-[20px] font-black font-mono leading-none text-black">¥{currentData.avgOrderValue}</span>
            </div>
            <div className="flex flex-col px-4 py-3 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">利润</span>
              <span className="text-[20px] font-black font-mono leading-none text-black">¥{(currentData.profit / 1000).toFixed(1)}k</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="text-[12px] font-bold text-black mb-3">财务概览</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-[10px] text-gray-600">可用余额</span>
              <span className="text-[13px] font-black text-black font-mono">¥{supplierFinanceData.balance.available.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-[10px] text-gray-600">待结算</span>
              <span className="text-[13px] font-black text-blue-600 font-mono">¥{supplierFinanceData.balance.pending.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-[10px] text-gray-600">本月GMV</span>
              <span className="text-[13px] font-black text-green-600 font-mono">¥{supplierFinanceData.currentMonth.gmv.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      <DetailDrawer isOpen={showReportDrawer} onClose={() => setShowReportDrawer(false)} title="销售报表">
        <div className="space-y-3">
          <div className="rounded-xl bg-[#F5F7F9] p-3">
            <div className="text-[10px] font-bold text-gray-500">当前周期</div>
            <div className="mt-1 text-[16px] font-black text-black">{dateRange === '7d' ? '近7天' : dateRange === '30d' ? '近30天' : '近90天'}销售业绩</div>
          </div>
          {[
            ['GMV', `¥${currentData.gmv.toLocaleString()}`],
            ['订单数', `${currentData.orders} 单`],
            ['客单价', `¥${currentData.avgOrderValue}`],
            ['利润', `¥${currentData.profit.toLocaleString()}`],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-3">
              <span className="text-[11px] font-bold text-gray-500">{label}</span>
              <span className="text-[14px] font-black text-black">{value}</span>
            </div>
          ))}
          <button onClick={() => toast.success('报表已生成，可在下载中心查看')} className="h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">
            生成并下载报表
          </button>
        </div>
      </DetailDrawer>
    </div>
  );
}

// 待结算页面
export function MiniSupplierPendingSettlement({ onNavigate }: { onNavigate?: (page: string) => void } = {}) {
  const [selectedPeriod, setSelectedPeriod] = useState<any>(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h1 className="text-xl font-black text-black mb-4">待结算</h1>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col px-4 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">待结算金额</span>
              <span className="text-[20px] font-black font-mono leading-none text-black">¥{(supplierFinanceData.balance.pending / 1000).toFixed(1)}k</span>
            </div>
            <div className="flex flex-col px-4 py-3 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">待结算周期</span>
              <span className="text-[20px] font-black font-mono leading-none text-black">{supplierFinanceData.pendingSettlements.length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-3">
          {supplierFinanceData.pendingSettlements.map((period, index) => (
            <motion.div
              key={period.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => {
                setSelectedPeriod(period);
                setShowDetailDrawer(true);
              }}
              className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-[12px] font-bold text-black">{period.period}</h4>
                <StatusBadge status={period.status} variant="warning" />
              </div>
              <div className="bg-[#F5F7F9] rounded-lg p-3 mb-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-[9px] text-gray-500 mb-0.5">结算金额</p>
                    <p className="text-[14px] font-black text-black font-mono">¥{period.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-500 mb-0.5">订单数</p>
                    <p className="text-[14px] font-black text-black font-mono">{period.orders}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[9px] text-gray-500">
                <span>结算日期: {period.settlementDate}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPeriod(period);
                    setShowDetailDrawer(true);
                  }}
                  className="text-blue-600 font-bold hover:underline"
                >
                  查看对账单
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <DetailDrawer isOpen={showDetailDrawer} onClose={() => setShowDetailDrawer(false)} title="周期详情">
        {selectedPeriod && (
          <div className="space-y-3">
            <div className="bg-[#F5F7F9] rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-600">结算周期</span>
                <span className="text-[11px] font-bold text-black">{selectedPeriod.period}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-600">结算金额</span>
                <span className="text-[14px] font-black text-black font-mono">¥{selectedPeriod.amount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-600">订单数</span>
                <span className="text-[11px] font-bold text-black">{selectedPeriod.orders} 笔</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-600">客单价</span>
                <span className="text-[11px] font-bold text-black">¥{selectedPeriod.avgOrderValue}</span>
              </div>
            </div>
            <button
              onClick={() => onNavigate?.('withdrawal_apply')}
              className="w-full py-3 bg-black text-[#CCFF00] rounded-lg text-[12px] font-bold hover:bg-gray-900 transition-colors"
            >
              去提现
            </button>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}

// 收益明细页面
export function MiniSupplierRevenueDetail() {
  const [selectedDetail, setSelectedDetail] = useState<any>(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const [showVoucherDrawer, setShowVoucherDrawer] = useState(false);

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h1 className="text-xl font-black text-black mb-4">收益明细</h1>
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col px-3 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[10px] font-bold mb-1 text-gray-600">可用余额</span>
              <span className="text-[18px] font-black font-mono leading-none text-black">¥{(supplierFinanceData.balance.available / 1000).toFixed(1)}k</span>
            </div>
            <div className="flex flex-col px-3 py-3 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[10px] font-bold mb-1 text-gray-600">待结算</span>
              <span className="text-[18px] font-black font-mono leading-none text-black">¥{(supplierFinanceData.balance.pending / 1000).toFixed(1)}k</span>
            </div>
            <div className="flex flex-col px-3 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[10px] font-bold mb-1 text-gray-600">冻结</span>
              <span className="text-[18px] font-black font-mono leading-none text-black">¥{(supplierFinanceData.balance.frozen / 1000).toFixed(1)}k</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-2">
          {supplierFinanceData.revenueDetails.map((detail, index) => (
            <motion.div
              key={detail.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => {
                setSelectedDetail(detail);
                setShowDetailDrawer(true);
              }}
              className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 text-[9px] font-bold rounded ${
                    detail.type === '商品销售' ? 'bg-green-50 text-green-700' :
                    detail.type === '提现' ? 'bg-blue-50 text-blue-700' :
                    detail.type === '退款' ? 'bg-red-50 text-red-700' :
                    'bg-purple-50 text-purple-700'
                  }`}>
                    {detail.type}
                  </span>
                  <StatusBadge status={detail.status} variant={detail.status === '已入账' ? 'success' : 'info'} showDot={false} />
                </div>
                <span className={`text-[14px] font-black font-mono ${detail.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {detail.amount > 0 ? '+' : ''}¥{Math.abs(detail.amount).toLocaleString()}
                </span>
              </div>
              {detail.productName && (
                <p className="text-[10px] text-gray-700 mb-1">{detail.productName}</p>
              )}
              <div className="flex items-center justify-between text-[9px] text-gray-400">
                <span>{detail.createdAt}</span>
                <span>余额 ¥{detail.balanceAfter.toLocaleString()}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <DetailDrawer isOpen={showDetailDrawer} onClose={() => setShowDetailDrawer(false)} title="流水详情">
        {selectedDetail && (
          <div className="space-y-3">
            <div className="bg-[#F5F7F9] rounded-xl p-3">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] text-gray-600">交易类型</span>
                <span className="px-2 py-1 bg-green-50 text-green-700 text-[9px] font-bold rounded">{selectedDetail.type}</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] text-gray-600">交易金额</span>
                <span className={`text-[16px] font-black font-mono ${selectedDetail.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedDetail.amount > 0 ? '+' : ''}¥{Math.abs(selectedDetail.amount).toLocaleString()}
                </span>
              </div>
              {selectedDetail.orderNo && (
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-gray-600">订单号</span>
                  <span className="text-[10px] font-bold text-black">{selectedDetail.orderNo}</span>
                </div>
              )}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-600">交易时间</span>
                <span className="text-[10px] text-gray-700">{selectedDetail.createdAt}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                <span className="text-[10px] text-gray-600">操作后余额</span>
                <span className="text-[12px] font-bold text-black">¥{selectedDetail.balanceAfter.toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={() => setShowVoucherDrawer(true)}
              className="w-full py-2.5 bg-gray-100 text-gray-700 rounded-lg text-[11px] font-bold hover:bg-gray-200 transition-colors"
            >
              下载凭证
            </button>
          </div>
        )}
      </DetailDrawer>

      <DetailDrawer isOpen={showVoucherDrawer} onClose={() => setShowVoucherDrawer(false)} title="交易凭证">
        {selectedDetail && (
          <div className="space-y-3">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="mb-3 text-center">
                <div className="text-[11px] font-bold text-gray-400">OPC 供应商财务凭证</div>
                <div className="mt-1 text-[18px] font-black text-black">
                  {selectedDetail.amount > 0 ? '+' : '-'}¥{Math.abs(selectedDetail.amount).toLocaleString()}
                </div>
              </div>
              <div className="space-y-2 text-[10px]">
                <div className="flex justify-between"><span className="text-gray-500">流水类型</span><span className="font-bold text-black">{selectedDetail.type}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">流水时间</span><span className="font-bold text-black">{selectedDetail.createdAt}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">处理状态</span><span className="font-bold text-green-600">{selectedDetail.status}</span></div>
              </div>
            </div>
            <button onClick={() => toast.success('凭证已保存')} className="h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">保存凭证</button>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}

// 提现申请页面
export function MiniSupplierWithdrawalApply() {
  const [amount, setAmount] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('');
  const { available, pending, frozen } = supplierFinanceData.balance;
  const { minAmount, maxAmount, accounts } = supplierFinanceData.withdrawalConfig;

  const handleWithdraw = () => {
    const withdrawAmount = Number(amount);
    if (!withdrawAmount) {
      toast.error('请输入提现金额');
      return;
    }
    if (withdrawAmount < minAmount) {
      toast.error(`最低提现金额为¥${minAmount}`);
      return;
    }
    if (withdrawAmount > maxAmount) {
      toast.error(`单笔最高提现金额为¥${maxAmount.toLocaleString()}`);
      return;
    }
    if (withdrawAmount > available) {
      toast.error('可用余额不足');
      return;
    }
    if (!selectedAccount) {
      toast.error('请选择提现账户');
      return;
    }
    toast.success('提现申请已提交');
    setAmount('');
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h1 className="text-xl font-black text-black mb-4">提现申请</h1>
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col px-3 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[10px] font-bold mb-1 text-gray-600">可用</span>
              <span className="text-[18px] font-black font-mono leading-none text-black">¥{(available / 1000).toFixed(1)}k</span>
            </div>
            <div className="flex flex-col px-3 py-3 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[10px] font-bold mb-1 text-gray-600">待结算</span>
              <span className="text-[18px] font-black font-mono leading-none text-black">¥{(pending / 1000).toFixed(1)}k</span>
            </div>
            <div className="flex flex-col px-3 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[10px] font-bold mb-1 text-gray-600">冻结</span>
              <span className="text-[18px] font-black font-mono leading-none text-black">¥{(frozen / 1000).toFixed(1)}k</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-4">
          {/* 提现金额 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="text-[12px] font-bold text-black mb-3">提现金额</h3>
            <div className="relative mb-3">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[20px] font-black text-gray-400">¥</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-3 bg-[#F5F7F9] rounded-lg text-[20px] font-black text-black outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setAmount(String(available))}
                className="px-3 py-1.5 bg-[#F5F7F9] text-gray-700 rounded-lg text-[10px] font-bold hover:bg-gray-200 transition-colors"
              >
                全部提现
              </button>
              <span className="text-[9px] text-gray-400">
                可提现余额 ¥{available.toLocaleString()}
              </span>
            </div>
            <div className="mt-2 text-[9px] text-gray-400">
              单笔限额: ¥{minAmount} ~ ¥{maxAmount.toLocaleString()}
            </div>
          </div>

          {/* 提现账户 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="text-[12px] font-bold text-black mb-3">提现账户</h3>
            <div className="space-y-2">
              {accounts.map((account) => (
                <button
                  key={account.id}
                  onClick={() => setSelectedAccount(account.id)}
                  className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                    selectedAccount === account.id
                      ? 'border-black bg-[#CCFF00]/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-black">{account.bank}</span>
                    {selectedAccount === account.id && (
                      <span className="w-4 h-4 bg-black rounded-full flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-[#CCFF00]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                        </svg>
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-gray-600">{account.accountNo}</p>
                  <p className="text-[9px] text-gray-400 mt-0.5">{account.accountName}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 提现说明 */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
            <h4 className="text-[10px] font-bold text-blue-900 mb-1.5">提现说明</h4>
            <ul className="text-[9px] text-blue-700 space-y-0.5 list-disc list-inside">
              <li>工作日提现，预计1-2个工作日到账</li>
              <li>周末及节假日提现，预计2-3个工作日到账</li>
              <li>提现免手续费</li>
            </ul>
          </div>

          {/* 提交按钮 */}
          <button
            onClick={handleWithdraw}
            className="w-full py-3.5 bg-black text-[#CCFF00] rounded-xl text-[13px] font-black hover:bg-gray-900 transition-colors active:scale-[0.98]"
          >
            提交申请
          </button>

          {/* 提现历史 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="text-[12px] font-bold text-black mb-3">提现历史</h3>
            <div className="space-y-2">
              {supplierFinanceData.withdrawalHistory.map((record) => (
                <div key={record.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="text-[11px] font-bold text-black mb-0.5">¥{record.amount.toLocaleString()}</p>
                    <p className="text-[9px] text-gray-400">{record.appliedAt}</p>
                  </div>
                  <StatusBadge status={record.status} variant="success" showDot={false} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
