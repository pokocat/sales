import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Filter,
  Download,
  Calendar,
  ChevronRight,
  TrendingUp,
  CreditCard,
  DollarSign,
  PieChart,
  Activity,
  User,
  Users,
  Zap,
  Award,
  Crown,
  Star
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function MiniCommissionDetail({ onBack }: { onBack?: () => void }) {
  const [activeTab, setActiveTab] = useState<'all' | 'income' | 'withdraw' | 'team'>('all');
  const [timeRange, setTimeRange] = useState('本月');

  // Mock Transactions
  const transactions = [
    {
      id: 1,
      type: 'income',
      category: 'direct', // direct, team, dividend
      title: '直推奖励 - 购买大健康套餐',
      source: '用户 138****8888',
      amount: 1280.00,
      time: '10:24',
      date: '今天',
      status: 'completed'
    },
    {
      id: 2,
      type: 'income',
      category: 'team',
      title: '团队级差 - 代理商进货',
      source: '张经理 (团队)',
      amount: 450.50,
      time: '09:15',
      date: '今天',
      status: 'completed'
    },
    {
      id: 3,
      type: 'withdraw',
      category: 'withdraw',
      title: '提现至微信零钱',
      source: '余额提现',
      amount: -5000.00,
      time: '昨天',
      date: '昨天',
      status: 'processing'
    },
    {
      id: 4,
      type: 'income',
      category: 'dividend',
      title: '季度加权分红',
      source: '平台全网业绩',
      amount: 12500.00,
      time: '昨天',
      date: '昨天',
      status: 'completed'
    },
    {
      id: 5,
      type: 'income',
      category: 'direct',
      title: '直推奖励 - 购买轻医美卡',
      source: '用户 159****1234',
      amount: 680.00,
      time: '14:30',
      date: '1月28日',
      status: 'completed'
    }
  ];

  // Mock Team Members
  const teamMembers = [
    { 
      id: 101, 
      name: 'Sarah (张经理)', 
      level: '招商经理', 
      contribution: 5200.00, 
      sales: 52000.00, 
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', 
      teamCount: 12,
      levelColor: 'bg-cyan-50 text-cyan-600'
    },
    { 
      id: 102, 
      name: 'Mike (王总监)', 
      level: '选品总监', 
      contribution: 12500.00, 
      sales: 150000.00, 
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop', 
      teamCount: 45,
      levelColor: 'bg-yellow-50 text-yellow-600'
    },
    { 
      id: 103, 
      name: 'Amy (李专员)', 
      level: '招商专员', 
      contribution: 850.00, 
      sales: 8500.00, 
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop', 
      teamCount: 3,
      levelColor: 'bg-blue-50 text-blue-600'
    },
    { 
      id: 104, 
      name: 'David (合伙人)', 
      level: '平台总裁', 
      contribution: 25800.00, 
      sales: 320000.00, 
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', 
      teamCount: 128,
      levelColor: 'bg-red-50 text-red-600'
    },
  ];

  const filteredTransactions = transactions.filter(t => {
    if (activeTab === 'all') return true;
    if (activeTab === 'team') return false; // Handle separately
    return t.type === activeTab;
  });

  return (
    <div className="flex flex-col h-full bg-[#F5F7FA] relative font-sans">
      {/* Header Area */}
      <div className="bg-black pt-6 pb-6 px-5 relative overflow-hidden rounded-b-[30px] z-10 shadow-xl">
        {/* Background Effects */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#CCFF00] rounded-full blur-[80px] opacity-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-600 rounded-full blur-[60px] opacity-10 pointer-events-none"></div>

        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="flex items-center gap-3">
             {onBack && (
               <button onClick={onBack} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors text-white">
                 <ArrowLeft className="w-4 h-4" />
               </button>
             )}
             <h1 className="text-lg font-bold text-white">佣金明细</h1>
          </div>
          <button className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors text-white">
            <Filter className="w-4 h-4" />
          </button>
        </div>

        {/* Total Assets Card */}
        <div className="relative z-10">
           <div className="text-gray-400 text-xs font-bold mb-1 ml-1 flex items-center gap-1">
             <Wallet className="w-3.5 h-3.5" />
             总资产 (元)
           </div>
           <div className="flex items-baseline gap-1 mb-6">
             <span className="text-4xl font-black text-white font-mono tracking-tight">88,294.50</span>
           </div>

           <div className="grid grid-cols-2 gap-3">
             <div className="bg-[#CCFF00] rounded-2xl p-4 text-black relative overflow-hidden group active:scale-95 transition-transform cursor-pointer shadow-lg shadow-[#CCFF00]/10">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-black/10 flex items-center justify-center">
                       <ArrowDownLeft className="w-3.5 h-3.5 text-black" />
                    </div>
                    <span className="text-xs font-bold opacity-70">可提现余额</span>
                  </div>
                  <div className="text-xl font-black font-mono">12,450.00</div>
                </div>
                <div className="absolute -right-2 -bottom-2 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                   <Wallet className="w-16 h-16" />
                </div>
             </div>

             <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-white border border-white/10 relative overflow-hidden group active:scale-95 transition-transform cursor-pointer">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                       <Activity className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-xs font-bold opacity-70">待结算佣金</span>
                  </div>
                  <div className="text-xl font-black font-mono">3,844.50</div>
                </div>
             </div>
           </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="px-5 py-4 flex items-center gap-3">
         <button className="flex-1 bg-black text-[#CCFF00] h-11 rounded-full font-bold text-sm shadow-lg shadow-black/10 hover:shadow-black/20 active:scale-95 transition-all flex items-center justify-center gap-2">
            <CreditCard className="w-4 h-4" />
            立即提现
         </button>
         <button className="w-11 h-11 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-sm text-gray-900 active:scale-95 transition-all">
            <TrendingUp className="w-5 h-5" />
         </button>
      </div>

      {/* Transactions List */}
      <div className="flex-1 bg-white rounded-t-[30px] border-t border-gray-100 overflow-hidden flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
         {/* Tabs */}
         <div className="px-6 pt-5 pb-2 flex items-center justify-between border-b border-gray-50">
            <div className="flex gap-4 overflow-x-auto no-scrollbar">
               {[
                 { id: 'all', label: '全部' },
                 { id: 'income', label: '收入' },
                 { id: 'withdraw', label: '提现' },
                 { id: 'team', label: '团队贡献' }
               ].map(tab => (
                 <button 
                   key={tab.id}
                   onClick={() => setActiveTab(tab.id as any)}
                   className={`text-sm font-bold relative pb-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'text-black' : 'text-gray-400'}`}
                 >
                   {tab.label}
                   {activeTab === tab.id && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#CCFF00]" />}
                 </button>
               ))}
            </div>
            
            <button className="flex items-center gap-1 text-[10px] font-bold bg-gray-50 px-2 py-1 rounded-md text-gray-500 shrink-0 ml-2">
               {timeRange} <Calendar className="w-3 h-3" />
            </button>
         </div>

         {/* Content */}
         <div className="flex-1 overflow-y-auto px-5 py-2 space-y-4 no-scrollbar">
            {activeTab === 'team' ? (
              // Team View
              <AnimatePresence mode="popLayout">
                 {teamMembers.map((member, idx) => (
                    <motion.div 
                      key={member.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-3 group hover:border-black/10 transition-colors"
                    >
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden border border-gray-100">
                                <ImageWithFallback src={member.avatar} className="w-full h-full object-cover" />
                             </div>
                             <div>
                                <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                                   {member.name}
                                   <span className={`text-[9px] px-1.5 py-0.5 rounded border border-transparent ${member.levelColor} bg-opacity-50 font-medium`}>
                                      {member.level}
                                   </span>
                                </h4>
                                <div className="text-[10px] text-gray-400 flex items-center gap-2 mt-0.5">
                                   <span className="flex items-center gap-1"><Users className="w-3 h-3" /> 团队 {member.teamCount} 人</span>
                                </div>
                             </div>
                          </div>
                          <div className="text-right">
                             <div className="text-[10px] text-gray-400 font-bold mb-0.5">为我贡献</div>
                             <div className="text-sm font-black text-[#00BFA5] font-mono">+{member.contribution.toFixed(2)}</div>
                          </div>
                       </div>
                       
                       <div className="w-full h-px bg-gray-50"></div>
                       
                       <div className="flex justify-between items-center text-[10px]">
                          <div className="flex gap-4">
                             <div className="flex flex-col gap-0.5">
                                <span className="text-gray-400">个人业绩</span>
                                <span className="font-bold text-gray-900 font-mono">¥{member.sales.toLocaleString()}</span>
                             </div>
                             <div className="flex flex-col gap-0.5">
                                <span className="text-gray-400">本月活跃</span>
                                <span className="font-bold text-gray-900">28 天</span>
                             </div>
                          </div>
                          <button className="bg-black text-[#CCFF00] px-3 py-1.5 rounded-full font-bold flex items-center gap-1 group-hover:scale-105 transition-transform active:scale-95">
                             <Zap className="w-3 h-3" />
                             查看详情
                          </button>
                       </div>
                    </motion.div>
                 ))}
                 
                 <div className="py-6 text-center text-gray-300 text-[10px] font-bold">
                    共 {teamMembers.length} 位核心成员
                 </div>
              </AnimatePresence>
            ) : (
              // Transaction List View
              <>
                {filteredTransactions.map((t, idx) => (
                   <motion.div 
                     key={t.id}
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: idx * 0.05 }}
                     className="flex items-center justify-between py-2 group cursor-pointer hover:bg-gray-50 rounded-lg px-2 -mx-2 transition-colors"
                   >
                      <div className="flex items-center gap-3">
                         <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                            t.type === 'withdraw' ? 'bg-gray-50 border-gray-100 text-gray-400' : 
                            t.category === 'direct' ? 'bg-blue-50 border-blue-100 text-blue-500' :
                            t.category === 'dividend' ? 'bg-purple-50 border-purple-100 text-purple-500' :
                            'bg-orange-50 border-orange-100 text-orange-500'
                         }`}>
                            {t.type === 'withdraw' ? <ArrowUpRight className="w-5 h-5" /> : 
                             t.category === 'direct' ? <User className="w-5 h-5" /> :
                             t.category === 'dividend' ? <PieChart className="w-5 h-5" /> :
                             <Users className="w-5 h-5" />}
                         </div>
                         <div>
                            <div className="text-xs font-bold text-gray-900 mb-0.5">{t.title}</div>
                            <div className="text-[10px] text-gray-400 flex items-center gap-1.5">
                               <span>{t.date} {t.time}</span>
                               <span className="w-0.5 h-0.5 rounded-full bg-gray-300"></span>
                               <span>{t.source}</span>
                            </div>
                         </div>
                      </div>
                      <div className="text-right">
                         <div className={`text-sm font-black font-mono ${t.type === 'income' ? 'text-[#00BFA5]' : 'text-gray-900'}`}>
                            {t.type === 'income' ? '+' : ''}{t.amount.toFixed(2)}
                         </div>
                         <div className="text-[9px] font-bold text-gray-400 mt-0.5">
                            {t.status === 'processing' ? '处理中...' : '交易成功'}
                         </div>
                      </div>
                   </motion.div>
                ))}
                
                {filteredTransactions.length === 0 && (
                  <div className="py-10 text-center text-gray-300 text-xs font-bold">
                     暂无相关记录
                  </div>
                )}
              </>
            )}
         </div>
      </div>
    </div>
  );
}