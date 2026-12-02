import React from 'react';
import { Layers, Globe, DollarSign, Brain, ShieldCheck, Package, Store, Building2 } from 'lucide-react';

interface ProductTypeSelectionProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function ProductTypeSelection({ formData, setFormData }: ProductTypeSelectionProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 shrink-0 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
       <div className="flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4 text-black" />
          <span className="font-bold text-gray-900 text-sm">商品类型</span>
       </div>
       <div className="flex flex-wrap gap-3">
          {[
            { id: 'cross_border', label: '跨境电商', icon: Globe },
            { id: 'cps', label: 'CPS分销', icon: DollarSign },
            { id: 'knowledge', label: '知识付费', icon: Brain },
            { id: 'health', label: '药品保健', icon: ShieldCheck },
            { id: 'common', label: '普通商品', icon: Package },
            { id: 'local', label: '本地生活', icon: Store },
            { id: 'business', label: '企业服务', icon: Building2 },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFormData({...formData, category: item.id})}
              className={`shrink-0 flex items-center gap-2 py-2 pl-2 pr-4 rounded-lg border transition-all w-auto group ${
                formData.category === item.id 
                  ? 'bg-black border-black shadow-sm text-white' 
                  : 'bg-white border-gray-100 hover:border-black hover:bg-gray-50 text-gray-700'
              }`}
            >
               <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  formData.category === item.id ? 'bg-gray-800 text-[#CCFF00]' : 'bg-gray-50 text-gray-500 group-hover:bg-black group-hover:text-[#CCFF00] group-hover:shadow-sm'
               }`}>
                  <item.icon className="w-4 h-4" />
               </div>
               <span className={`text-xs font-bold transition-colors whitespace-nowrap ${
                 formData.category === item.id ? 'text-white' : 'text-gray-900'
               }`}>
                 {item.label}
               </span>
            </button>
          ))}
       </div>
    </div>
  );
}