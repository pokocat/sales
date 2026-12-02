import { useState } from 'react';
import { Users, FileCheck } from 'lucide-react';
import { SupplierManagement } from '../supplier/SupplierManagement';
import { SupplierReviewFlow } from '../supplier/SupplierReviewFlow';

export function SupplierHub() {
  const [activeTab, setActiveTab] = useState<'list' | 'review'>('list');

  return (
    <div className="p-6">
      {/* 子标签切换 */}
      <div className="flex gap-2 mb-6 bg-gray-100 rounded-lg p-1 w-fit">
        <button
          onClick={() => setActiveTab('list')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm ${
            activeTab === 'list'
              ? 'bg-white text-indigo-600 shadow-sm font-semibold'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Users className="w-4 h-4" />
          供应商列表
        </button>
        <button
          onClick={() => setActiveTab('review')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm ${
            activeTab === 'review'
              ? 'bg-white text-orange-600 shadow-sm font-semibold'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          待审核供应商
          <span className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded-full">
            8
          </span>
        </button>
      </div>

      {/* 内容区域 */}
      {activeTab === 'list' ? (
        <SupplierManagement onNavigateToReview={() => setActiveTab('review')} />
      ) : (
        <SupplierReviewFlow />
      )}
    </div>
  );
}
