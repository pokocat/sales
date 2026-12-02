import { useState } from 'react';
import {
  Users,
  FileCheck,
} from 'lucide-react';
import { SupplierManagement } from './SupplierManagement';
import { SupplierReviewFlow } from './SupplierReviewFlow';

type SupplierView = 
  | 'list'
  | 'review';

export function SupplierHub() {
  const [currentView, setCurrentView] = useState<SupplierView>('list');

  const views = [
    {
      id: 'list' as SupplierView,
      label: '供应商列表',
      icon: Users,
      color: 'indigo',
      description: '查看和管理所有供应商',
    },
    {
      id: 'review' as SupplierView,
      label: '待审核列表',
      icon: FileCheck,
      color: 'green',
      description: '供应商资质审核',
    },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'list':
        return <SupplierManagement onNavigateToReview={() => setCurrentView('review')} />;
      case 'review':
        return <SupplierReviewFlow />;
      default:
        return <SupplierManagement onNavigateToReview={() => setCurrentView('review')} />;
    }
  };

  return (
    <div>
      {/* 导航标签 */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex gap-1 overflow-x-auto">
            {views.map((view) => {
              const Icon = view.icon;
              const isActive = currentView === view.id;

              return (
                <button
                  key={view.id}
                  onClick={() => setCurrentView(view.id)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{view.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="p-8">
        {renderContent()}
      </div>
    </div>
  );
}