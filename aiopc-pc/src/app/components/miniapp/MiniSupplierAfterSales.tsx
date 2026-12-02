import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { AlertCircle, MessageCircle, CheckCircle, X as XIcon } from 'lucide-react';
import { StatusBadge, DetailDrawer } from './MiniDetailDrawer';

interface AfterSalesCase {
  id: string;
  orderNo: string;
  product: {
    name: string;
    image: string;
  };
  buyer: string;
  type: '退货退款' | '仅退款' | '换货' | '维修';
  reason: string;
  amount: number;
  evidence: string[];
  status: '待处理' | '协商中' | '已退款' | '已完结';
  urgency: '紧急' | '普通';
  createdAt: string;
}

export default function MiniSupplierAfterSales() {
  const [currentTab, setCurrentTab] = useState<'pending' | 'negotiating' | 'refunded' | 'completed'>('pending');
  const [selectedCase, setSelectedCase] = useState<AfterSalesCase | null>(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);

  const [cases, setCases] = useState<AfterSalesCase[]>([
    {
      id: 'AS001',
      orderNo: '202604280001',
      product: {
        name: '智能温控保温杯',
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200',
      },
      buyer: '张三',
      type: '退货退款',
      reason: '商品与描述不符',
      amount: 199,
      evidence: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400'],
      status: '待处理',
      urgency: '紧急',
      createdAt: '2026-04-28 10:30',
    },
    {
      id: 'AS002',
      orderNo: '202604270015',
      product: {
        name: '无线蓝牙耳机',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200',
      },
      buyer: '李四',
      type: '仅退款',
      reason: '质量问题',
      amount: 299,
      evidence: [],
      status: '协商中',
      urgency: '普通',
      createdAt: '2026-04-27 15:20',
    },
  ]);

  const filteredCases = cases.filter((c) => {
    if (currentTab === 'pending') return c.status === '待处理';
    if (currentTab === 'negotiating') return c.status === '协商中';
    if (currentTab === 'refunded') return c.status === '已退款';
    if (currentTab === 'completed') return c.status === '已完结';
    return true;
  });

  const kpi = {
    pending: cases.filter((c) => c.status === '待处理').length,
    negotiating: cases.filter((c) => c.status === '协商中').length,
    refunded: cases.filter((c) => c.status === '已退款').length,
    completed: cases.filter((c) => c.status === '已完结').length,
  };

  const updateCaseStatus = (caseId: string, status: AfterSalesCase['status']) => {
    setCases((items) => items.map((item) => item.id === caseId ? { ...item, status } : item));
    setSelectedCase((item) => item?.id === caseId ? { ...item, status } : item);
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {/* Header - 黄绿色赛博朋克风格 */}
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10">
          <h1 className="text-xl font-black text-black mb-4">售后处理</h1>

          {/* KPI卡片 */}
          <div className="grid grid-cols-4 gap-2">
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">待处理</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.pending}</span>
            </div>
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">协商中</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.negotiating}</span>
            </div>
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">已退款</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.refunded}</span>
            </div>
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">已完结</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.completed}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab栏 */}
      <div className="px-4 pt-4 pb-3 flex-shrink-0">
        <div className="relative z-10 flex bg-black/10 p-1 rounded-[14px]">
          {[
            { id: 'pending', label: '待处理', count: kpi.pending },
            { id: 'negotiating', label: '协商中', count: kpi.negotiating },
            { id: 'refunded', label: '已退款', count: kpi.refunded },
            { id: 'completed', label: '已完结', count: kpi.completed },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as any)}
              className={`flex-1 py-2 rounded-[10px] text-[10px] font-black transition-all ${
                currentTab === tab.id ? 'bg-black text-[#CCFF00] shadow-sm' : 'text-black/40 hover:text-black/60'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="space-y-3">
          {filteredCases.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#CCFF00]/70 transition-all cursor-pointer"
              onClick={() => {
                setSelectedCase(item);
                setShowDetailDrawer(true);
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[8px] font-bold rounded">{item.type}</span>
                  {item.urgency === '紧急' && <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[8px] font-bold rounded">紧急</span>}
                </div>
                <span className="text-[9px] text-gray-400">{item.createdAt}</span>
              </div>
              <div className="flex items-start gap-3 mb-2">
                <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-lg object-cover border border-gray-200" />
                <div className="flex-1">
                  <h4 className="text-[11px] font-bold text-black truncate mb-0.5">{item.product.name}</h4>
                  <p className="text-[9px] text-gray-500">订单号: {item.orderNo}</p>
                  <p className="text-[10px] text-gray-600 mt-1">退款: <span className="font-bold text-black">¥{item.amount}</span></p>
                </div>
              </div>
              <p className="text-[10px] text-gray-600 mb-2">原因: {item.reason}</p>
              {item.evidence.length > 0 && (
                <div className="flex gap-1.5 mb-2">
                  {item.evidence.map((img, idx) => (
                    <img key={idx} src={img} alt="凭证" className="w-12 h-12 rounded object-cover border border-gray-200" />
                  ))}
                </div>
              )}
              {currentTab === 'pending' && (
                <div className="flex gap-2">
                  <button onClick={(e) => { e.stopPropagation(); updateCaseStatus(item.id, '已完结'); toast.success('已驳回并归档'); }} className="flex-1 py-1.5 bg-red-50 text-red-600 rounded-lg text-[10px] font-bold hover:bg-red-100 transition-all">驳回</button>
                  <button onClick={(e) => { e.stopPropagation(); updateCaseStatus(item.id, '协商中'); toast.success('已进入协商'); }} className="flex-1 py-1.5 bg-yellow-50 text-yellow-700 rounded-lg text-[10px] font-bold hover:bg-yellow-100 transition-all">协商</button>
                  <button onClick={(e) => { e.stopPropagation(); updateCaseStatus(item.id, '已退款'); toast.success('已同意退款'); }} className="flex-1 py-1.5 bg-black text-[#CCFF00] rounded-lg text-[10px] font-bold hover:bg-gray-900 transition-all">同意</button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <DetailDrawer isOpen={showDetailDrawer} onClose={() => setShowDetailDrawer(false)} title="售后详情">
        {selectedCase && (
          <div className="space-y-3 bg-[#0a0f0d] p-4 rounded-xl">
            <div className="bg-black/60 border border-[#CCFF00]/20 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-[#CCFF00]/60">申请类型</span>
                <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 border border-blue-500/40 text-[9px] font-bold rounded">{selectedCase.type}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-[#CCFF00]/60">退款金额</span>
                <span className="text-[13px] font-black text-[#CCFF00] font-mono">¥{selectedCase.amount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#CCFF00]/60">申请时间</span>
                <span className="text-[10px] text-[#CCFF00]/80">{selectedCase.createdAt}</span>
              </div>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
