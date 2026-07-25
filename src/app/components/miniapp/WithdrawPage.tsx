import { useState } from 'react';
import {
  ArrowLeft,
  DollarSign,
  CreditCard,
  Smartphone,
  Building2,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  History,
} from 'lucide-react';

interface WithdrawPageProps {
  onBack: () => void;
}

// 提现方式
type WithdrawMethod = 'wechat' | 'alipay' | 'bank';

// 提现记录
interface WithdrawRecord {
  id: string;
  amount: number;
  method: string;
  status: 'pending' | 'success' | 'failed';
  time: string;
  fee: number;
}

export function WithdrawPage({ onBack }: WithdrawPageProps) {
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<WithdrawMethod>('wechat');
  const [showHistory, setShowHistory] = useState(false);

  // 可提现金额
  const availableAmount = 45670.80;
  const minAmount = 100;
  const maxAmount = 50000;
  const dailyLimit = 3;
  const todayWithdrawn = 1;

  // 提现记录
  const withdrawHistory: WithdrawRecord[] = [
    {
      id: '1',
      amount: 5000,
      method: '微信',
      status: 'success',
      time: '2025-11-24 14:30',
      fee: 0,
    },
    {
      id: '2',
      amount: 3200,
      method: '支付宝',
      status: 'success',
      time: '2025-11-22 10:15',
      fee: 0,
    },
    {
      id: '3',
      amount: 8000,
      method: '银行卡',
      status: 'pending',
      time: '2025-11-20 16:45',
      fee: 0,
    },
  ];

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  const handleWithdraw = () => {
    const withdrawAmount = parseFloat(amount);
    
    if (!amount || isNaN(withdrawAmount)) {
      alert('请输入提现金额');
      return;
    }
    
    if (withdrawAmount < minAmount) {
      alert(`最低提现金额为¥${minAmount}`);
      return;
    }
    
    if (withdrawAmount > maxAmount) {
      alert(`单笔最高提现金额为¥${maxAmount}`);
      return;
    }
    
    if (withdrawAmount > availableAmount) {
      alert('提现金额超过可用余额');
      return;
    }
    
    if (todayWithdrawn >= dailyLimit) {
      alert(`今日提现次数已达上限（${dailyLimit}次）`);
      return;
    }
    
    // 确认提现
    if (confirm(`确认提现¥${withdrawAmount}到${getMethodName(selectedMethod)}？`)) {
      alert('提现申请已提交，预计1-3个工作日到账');
      onBack();
    }
  };

  const getMethodName = (method: WithdrawMethod) => {
    switch (method) {
      case 'wechat':
        return '微信';
      case 'alipay':
        return '支付宝';
      case 'bank':
        return '银行卡';
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'success':
        return { icon: CheckCircle, color: 'text-green-500', text: '已到账' };
      case 'pending':
        return { icon: Clock, color: 'text-orange-500', text: '处理中' };
      case 'failed':
        return { icon: AlertCircle, color: 'text-red-500', text: '失败' };
      default:
        return { icon: Clock, color: 'text-gray-500', text: '未知' };
    }
  };

  if (showHistory) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="bg-gradient-to-br from-green-600 to-emerald-600 px-4 pt-12 pb-6">
          <button
            onClick={() => setShowHistory(false)}
            className="flex items-center gap-2 text-white mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            返回
          </button>
          <h1 className="text-white text-2xl">提现记录</h1>
        </div>

        <div className="px-4 -mt-4">
          <div className="bg-white rounded-2xl shadow-sm p-4">
            {withdrawHistory.length > 0 ? (
              <div className="space-y-4">
                {withdrawHistory.map((record) => {
                  const statusInfo = getStatusInfo(record.status);
                  const StatusIcon = statusInfo.icon;
                  
                  return (
                    <div
                      key={record.id}
                      className="p-4 border border-gray-200 rounded-xl"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <StatusIcon className={`w-5 h-5 ${statusInfo.color}`} />
                          <span className={`text-sm ${statusInfo.color}`}>
                            {statusInfo.text}
                          </span>
                        </div>
                        <span className="text-lg font-medium">
                          -¥{record.amount.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{record.method}</span>
                        <span>{record.time}</span>
                      </div>
                      {record.fee > 0 && (
                        <div className="mt-2 text-xs text-gray-500">
                          手续费: ¥{record.fee.toFixed(2)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-gray-500">
                <History className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>暂无提现记录</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-br from-green-600 to-emerald-600 px-4 pt-12 pb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          返回
        </button>
        <h1 className="text-white text-2xl mb-4">立即提现</h1>
        
        {/* 可提现金额 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
          <p className="text-white/80 text-sm mb-2">可提现金额</p>
          <p className="text-white text-4xl mb-1">
            ¥{availableAmount.toFixed(2)}
          </p>
          <div className="flex items-center gap-2 text-white/80 text-xs">
            <TrendingUp className="w-4 h-4" />
            <span>今日还可提现 {dailyLimit - todayWithdrawn} 次</span>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4">
        {/* 提现金额 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
          <h3 className="font-medium mb-4">提现金额</h3>
          
          {/* 输入框 */}
          <div className="relative mb-4">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl">
              ¥
            </div>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="请输入提现金额"
              className="w-full pl-12 pr-4 py-4 text-2xl border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none"
            />
          </div>

          {/* 快捷金额 */}
          <div className="grid grid-cols-4 gap-2">
            {[100, 500, 1000, 5000].map((value) => (
              <button
                key={value}
                onClick={() => handleQuickAmount(value)}
                className="py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition-colors"
              >
                {value}
              </button>
            ))}
          </div>

          {/* 全部提现 */}
          <button
            onClick={() => setAmount(availableAmount.toString())}
            className="w-full mt-3 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg text-sm"
          >
            全部提现
          </button>
        </div>

        {/* 提现方式 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
          <h3 className="font-medium mb-4">提现方式</h3>
          <div className="space-y-3">
            <button
              onClick={() => setSelectedMethod('wechat')}
              className={`w-full p-4 border-2 rounded-xl flex items-center gap-3 transition-all ${
                selectedMethod === 'wechat'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200'
              }`}
            >
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">微信钱包</p>
                <p className="text-xs text-gray-500">实时到账，无手续费</p>
              </div>
              {selectedMethod === 'wechat' && (
                <CheckCircle className="w-6 h-6 text-green-500" />
              )}
            </button>

            <button
              onClick={() => setSelectedMethod('alipay')}
              className={`w-full p-4 border-2 rounded-xl flex items-center gap-3 transition-all ${
                selectedMethod === 'alipay'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200'
              }`}
            >
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">支付宝</p>
                <p className="text-xs text-gray-500">2小时内到账，无手续费</p>
              </div>
              {selectedMethod === 'alipay' && (
                <CheckCircle className="w-6 h-6 text-blue-500" />
              )}
            </button>

            <button
              onClick={() => setSelectedMethod('bank')}
              className={`w-full p-4 border-2 rounded-xl flex items-center gap-3 transition-all ${
                selectedMethod === 'bank'
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200'
              }`}
            >
              <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">银行卡</p>
                <p className="text-xs text-gray-500">1-3个工作日，无手续费</p>
              </div>
              {selectedMethod === 'bank' && (
                <CheckCircle className="w-6 h-6 text-indigo-500" />
              )}
            </button>
          </div>
        </div>

        {/* 提现说明 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-5 h-5 text-orange-500" />
            <h3 className="font-medium">提现说明</h3>
          </div>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-orange-500">•</span>
              <span>单笔最低提现金额为¥{minAmount}，最高¥{maxAmount.toLocaleString()}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500">•</span>
              <span>每日最多提现{dailyLimit}次，今日已提现{todayWithdrawn}次</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500">•</span>
              <span>提现到微信和支付宝无手续费</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500">•</span>
              <span>提现到银行卡1-3个工作日到账</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500">•</span>
              <span>节假日期间到账时间可能延迟</span>
            </li>
          </ul>
        </div>

        {/* 提现记录入口 */}
        <button
          onClick={() => setShowHistory(true)}
          className="w-full mb-4 p-4 bg-white rounded-2xl shadow-sm flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <History className="w-5 h-5 text-gray-600" />
            <span className="font-medium">查看提现记录</span>
          </div>
          <ArrowLeft className="w-5 h-5 text-gray-400 rotate-180" />
        </button>

        {/* 提交按钮 */}
        <button
          onClick={handleWithdraw}
          className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-medium text-lg shadow-lg"
        >
          确认提现
        </button>
      </div>
    </div>
  );
}
