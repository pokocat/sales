import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Filter,
  MoreHorizontal,
  Star,
  Shield,
  FileText,
  AlertCircle,
  CheckCircle,
  Building2,
  ChevronRight,
  Clock,
  ArrowUpRight,
  ArrowLeft,
  Briefcase,
  TrendingUp,
  Users,
  User,
  Phone,
  MessageSquare,
  Zap,
  Plus
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { MiniSupplierMgr } from "./MiniAppPages";

export function MiniSupplierArchiveList({ onBack, initialSupplierName }: { onBack?: () => void, initialSupplierName?: string }) {
  const [view, setView] = useState<'list' | 'detail'>(initialSupplierName ? 'detail' : 'list');
  const [selectedSupplier, setSelectedSupplier] = useState<any>(initialSupplierName ? { name: initialSupplierName } : null);
  const [activeTab, setActiveTab] = useState<'approved' | 'pending' | 'risk'>('approved');

  // Mock Suppliers Data
  const suppliers = [
    {
      id: 1,
      name: "杭州极速供应链有限公司",
      status: "approved",
      rating: 4.9,
      contractCount: 12,
      riskLevel: "low",
      category: "日用品",
      joinDate: "2023-05-12",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
      revenue: "1,240W",
      growth: "+15%",
      manager: "刘总"
    },
    {
      id: 2,
      name: "深圳数码科技批发中心",
      status: "approved",
      rating: 4.7,
      contractCount: 8,
      riskLevel: "medium",
      category: "电子产品",
      joinDate: "2023-08-20",
      logo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop",
      revenue: "850W",
      growth: "+5%",
      manager: "张经理"
    },
    {
      id: 3,
      name: "广州服饰源头工厂",
      status: "pending",
      rating: 0,
      contractCount: 0,
      riskLevel: "unknown",
      category: "服饰",
      joinDate: "2024-01-15",
      logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop",
      revenue: "-",
      growth: "-",
      manager: "王厂长"
    },
    {
      id: 4,
      name: "义乌小商品集合仓",
      status: "risk",
      rating: 3.2,
      contractCount: 5,
      riskLevel: "high",
      category: "百货",
      joinDate: "2022-11-30",
      logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
      revenue: "420W",
      growth: "-12%",
      manager: "赵总"
    }
  ];

  const filteredSuppliers = suppliers.filter(s => s.status === activeTab);

  if (view === 'detail' && selectedSupplier) {
    return (
      <div className="h-full bg-[#F5F7F9] relative z-50">
        <MiniSupplierMgr 
          onBack={() => {
            setView('list');
            setSelectedSupplier(null);
          }} 
          supplierName={selectedSupplier.name} 
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] text-gray-900 font-sans">
      {/* Header Background */}
      <div className="absolute top-0 left-0 w-full h-[200px] bg-gradient-to-b from-gray-100 to-transparent z-0 pointer-events-none"></div>

      {/* Header */}
      <div className="relative z-10 px-5 pt-6 pb-2">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
             {onBack && (
               <button onClick={onBack} className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-100 hover:bg-black hover:text-[#CCFF00] transition-colors active:scale-95">
                 <ArrowLeft className="w-4 h-4" />
               </button>
             )}
             <div>
               <h1 className="text-xl font-black text-gray-900">供应商管理</h1>
               <p className="text-[10px] text-gray-400 font-bold mt-0.5">Supplier Management System</p>
             </div>
          </div>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-full bg-black text-[#CCFF00] flex items-center justify-center shadow-lg shadow-black/10 active:scale-95 transition-transform">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stats Cards Row */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 mb-2">
           <div className="min-w-[120px] bg-black rounded-2xl p-3 text-white shadow-lg shadow-black/10 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 w-12 h-12 bg-[#CCFF00] rounded-full blur-xl opacity-20"></div>
              <div className="flex items-center gap-1.5 text-[#CCFF00] mb-1">
                 <Building2 className="w-3.5 h-3.5" />
                 <span className="text-[10px] font-bold">合作总数</span>
              </div>
              <div className="text-xl font-black font-mono">1,204</div>
           </div>
           
           <div className="min-w-[120px] bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-1.5 text-blue-600 mb-1">
                 <TrendingUp className="w-3.5 h-3.5" />
                 <span className="text-[10px] font-bold">本月新增</span>
              </div>
              <div className="text-xl font-black font-mono text-gray-900">+24</div>
           </div>

           <div className="min-w-[120px] bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-1.5 text-red-500 mb-1">
                 <AlertCircle className="w-3.5 h-3.5" />
                 <span className="text-[10px] font-bold">风险预警</span>
              </div>
              <div className="text-xl font-black font-mono text-gray-900">3</div>
           </div>
        </div>

        {/* Search Bar */}
        <div className="relative mt-2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="搜索供应商名称/ID/联系人" 
            className="w-full bg-white h-12 rounded-2xl pl-10 pr-12 text-sm font-bold text-gray-900 placeholder:text-gray-400 border border-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-gray-50 rounded-xl hover:bg-black hover:text-[#CCFF00] transition-colors">
            <Filter className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 mt-2 flex items-center gap-1 border-b border-gray-200">
         {[
           { id: 'approved', label: '已准入', count: 12 },
           { id: 'pending', label: '待审核', count: 5 },
           { id: 'risk', label: '风险预警', count: 2 }
         ].map(tab => (
           <button
             key={tab.id}
             onClick={() => setActiveTab(tab.id as any)}
             className={`px-4 py-3 text-xs font-bold relative transition-colors flex items-center gap-1.5 ${
               activeTab === tab.id ? 'text-black' : 'text-gray-400 hover:text-gray-600'
             }`}
           >
             {tab.label}
             <span className={`px-1.5 py-0.5 rounded-full text-[9px] ${
               activeTab === tab.id ? 'bg-black text-[#CCFF00]' : 'bg-gray-100 text-gray-500'
             }`}>
               {tab.count}
             </span>
             {activeTab === tab.id && (
               <motion.div 
                 layoutId="activeSupplierTabLine"
                 className="absolute bottom-0 left-2 right-2 h-[3px] bg-[#CCFF00] rounded-t-full z-10" 
               />
             )}
           </button>
         ))}
      </div>

      {/* List Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 no-scrollbar relative z-0">
        <AnimatePresence mode="popLayout">
          {filteredSuppliers.map((supplier, idx) => (
            <motion.div 
              key={supplier.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => {
                setSelectedSupplier(supplier);
                setView('detail');
              }}
              className="bg-white p-4 rounded-[20px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] active:scale-[0.98] transition-all cursor-pointer group relative overflow-hidden"
            >
              {/* Status Badge */}
              <div className={`absolute top-0 right-0 px-3 py-1.5 rounded-bl-[16px] text-[10px] font-black tracking-wide ${
                 supplier.status === 'approved' ? 'bg-[#CCFF00] text-black' : 
                 supplier.status === 'risk' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                 {supplier.status === 'approved' ? 'APPROVED' : supplier.status === 'risk' ? 'RISK' : 'PENDING'}
              </div>

              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gray-50 overflow-hidden border border-gray-100 flex-shrink-0 relative group-hover:shadow-md transition-shadow">
                  <ImageWithFallback src={supplier.logo} className="w-full h-full object-cover" />
                  {supplier.status === 'approved' && (
                     <div className="absolute bottom-0 right-0 w-5 h-5 bg-white rounded-tl-lg flex items-center justify-center">
                        <CheckCircle className="w-3.5 h-3.5 text-blue-500 fill-white" />
                     </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0 pt-0.5">
                  <h3 className="font-bold text-sm text-gray-900 mb-1.5 pr-16 truncate">
                    {supplier.name}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-2 text-[10px] text-gray-500 mb-3">
                    <span className="bg-gray-50 px-2 py-0.5 rounded-md font-bold text-gray-600 border border-gray-100">
                      {supplier.category}
                    </span>
                    <span className="flex items-center gap-0.5 text-orange-500 font-bold bg-orange-50 px-1.5 py-0.5 rounded-md">
                      <Star className="w-2.5 h-2.5 fill-current" /> {supplier.rating}
                    </span>
                    <span className="flex items-center gap-1 text-gray-400">
                       <User className="w-2.5 h-2.5" /> {supplier.manager}
                    </span>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-3 gap-2 bg-gray-50/80 rounded-xl p-2">
                     <div>
                        <div className="text-[9px] text-gray-400 mb-0.5">累计营收</div>
                        <div className="text-xs font-black text-gray-900 font-mono">{supplier.revenue}</div>
                     </div>
                     <div>
                        <div className="text-[9px] text-gray-400 mb-0.5">环比增长</div>
                        <div className={`text-xs font-black font-mono ${
                           supplier.growth.startsWith('+') ? 'text-red-500' : 'text-green-500'
                        }`}>{supplier.growth}</div>
                     </div>
                     <div>
                        <div className="text-[9px] text-gray-400 mb-0.5">生效合同</div>
                        <div className="text-xs font-black text-gray-900 font-mono">{supplier.contractCount}</div>
                     </div>
                  </div>
                </div>
              </div>
              
              {/* Footer Actions */}
              <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
                 <div className="text-[10px] text-gray-400 font-medium">
                    入驻: {supplier.joinDate}
                 </div>
                 <div className="flex gap-2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); }}
                      className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-500 transition-colors"
                    >
                       <MessageSquare className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); }}
                      className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-green-50 hover:text-green-500 transition-colors"
                    >
                       <Phone className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-7 h-7 rounded-full bg-black text-[#CCFF00] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <ChevronRight className="w-4 h-4" />
                    </button>
                 </div>
              </div>

              {supplier.status === 'risk' && (
                <div className="mt-3 flex items-center gap-2 text-[10px] text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-100 animate-pulse">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-bold">高风险：存在主要股东变更，请立即核查</span>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredSuppliers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Building2 className="w-16 h-16 mb-4 opacity-10" />
            <p className="text-xs font-bold">暂无该状态下的供应商</p>
            <button className="mt-4 px-6 py-2 bg-black text-[#CCFF00] rounded-full text-xs font-bold shadow-lg">
               邀请供应商入驻
            </button>
          </div>
        )}
      </div>
    </div>
  );
}