import { useState } from 'react';
import { Clock, Package } from 'lucide-react';
import { PendingProductsCenterCard } from './PendingProductsCenterCard';
import { SupplyCenterCard } from './SupplyCenterCard';

export function ProductManagementHub() {
  const [activeTab, setActiveTab] = useState<'pending' | 'approved'>('pending');

  return (
    <div className="p-6">
      {/* 子标签切换 */}
      <div className="flex gap-2 mb-6 bg-gray-100 rounded-lg p-1 w-fit">
        <button
          onClick={() => setActiveTab('pending')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm ${
            activeTab === 'pending'
              ? 'bg-white text-orange-600 shadow-sm font-semibold'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Clock className="w-4 h-4" />
          待审核产品
          <span className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded-full">
            15
          </span>
        </button>
        <button
          onClick={() => setActiveTab('approved')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm ${
            activeTab === 'approved'
              ? 'bg-white text-green-600 shadow-sm font-semibold'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Package className="w-4 h-4" />
          已上架产品
        </button>
      </div>

      {/* 内容区域 */}
      {activeTab === 'pending' ? <PendingProductsCenterCard /> : <SupplyCenterCard />}
    </div>
  );
}
