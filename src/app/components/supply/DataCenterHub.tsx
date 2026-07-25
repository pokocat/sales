import { useState } from 'react';
import { BarChart3, TrendingUp, Zap, Shield } from 'lucide-react';
import { SupplyChainAnalytics } from './SupplyChainAnalytics';
import { SupplierPerformance } from './SupplierPerformance';
import { SmartReplenishment } from './SmartReplenishment';
import { SupplyChainRiskWarning } from './SupplyChainRiskWarning';

export function DataCenterHub() {
  const [activeTab, setActiveTab] = useState<'analytics' | 'performance' | 'replenishment' | 'risk'>('analytics');

  return (
    <div className="p-6">
      {/* 子标签切换 */}
      <div className="flex gap-2 mb-6 bg-gray-100 rounded-lg p-1 w-fit overflow-x-auto">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm whitespace-nowrap ${
            activeTab === 'analytics'
              ? 'bg-white text-blue-600 shadow-sm font-semibold'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          供应链分析
        </button>
        <button
          onClick={() => setActiveTab('performance')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm whitespace-nowrap ${
            activeTab === 'performance'
              ? 'bg-white text-green-600 shadow-sm font-semibold'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          供应商绩效
        </button>
        <button
          onClick={() => setActiveTab('replenishment')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm whitespace-nowrap ${
            activeTab === 'replenishment'
              ? 'bg-white text-purple-600 shadow-sm font-semibold'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Zap className="w-4 h-4" />
          智能补货
        </button>
        <button
          onClick={() => setActiveTab('risk')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm whitespace-nowrap ${
            activeTab === 'risk'
              ? 'bg-white text-red-600 shadow-sm font-semibold'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Shield className="w-4 h-4" />
          风险预警
        </button>
      </div>

      {/* 内容区域 */}
      {activeTab === 'analytics' && <SupplyChainAnalytics />}
      {activeTab === 'performance' && <SupplierPerformance />}
      {activeTab === 'replenishment' && <SmartReplenishment />}
      {activeTab === 'risk' && <SupplyChainRiskWarning />}
    </div>
  );
}
