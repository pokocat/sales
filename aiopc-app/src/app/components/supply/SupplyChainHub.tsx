import { useState } from 'react';
import {
  Package,
  Star,
  Users,
  BarChart3,
} from 'lucide-react';
import { ProductSelectionCenterCard } from './ProductSelectionCenterCard';
import { ExplosiveProductCalendar } from './ExplosiveProductCalendar';
import { ProductManagementHub } from './ProductManagementHub';
import { SupplierHub } from './SupplierHub';
import { DataCenterHub } from './DataCenterHub';

type SupplyView = 'selection' | 'products' | 'suppliers' | 'data' | 'calendar';

interface SelectedProductForCampaign {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  profit: number;
  profitMargin: number;
  image: string;
}

export function SupplyChainHub() {
  const [currentView, setCurrentView] = useState<SupplyView>('selection');
  const [selectedProduct, setSelectedProduct] = useState<SelectedProductForCampaign | null>(null);

  const views = [
    {
      id: 'selection' as SupplyView,
      label: '选品中心',
      icon: Star,
      badge: 'HOT',
    },
    {
      id: 'products' as SupplyView,
      label: '产品管理',
      icon: Package,
    },
    {
      id: 'suppliers' as SupplyView,
      label: '供应商',
      icon: Users,
    },
    {
      id: 'data' as SupplyView,
      label: '数据中心',
      icon: BarChart3,
    },
  ];

  const handleStartCampaign = (product: SelectedProductForCampaign) => {
    setSelectedProduct(product);
    setCurrentView('calendar');
  };

  const handleBackToSelection = () => {
    setCurrentView('selection');
    setSelectedProduct(null);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'suppliers':
        return <SupplierHub />;
      case 'products':
        return <ProductManagementHub />;
      case 'selection':
        return <ProductSelectionCenterCard onNavigateToCampaign={handleStartCampaign} />;
      case 'calendar':
        return selectedProduct ? (
          <ExplosiveProductCalendar 
            product={selectedProduct} 
            onBack={handleBackToSelection}
          />
        ) : (
          <ProductSelectionCenterCard onNavigateToCampaign={handleStartCampaign} />
        );
      case 'data':
        return <DataCenterHub />;
      default:
        return <SupplierHub />;
    }
  };

  return (
    <div>
      {/* 导航标签 */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl px-[24px] py-[0px] pt-[0px] pr-[24px] pb-[20px] pl-[24px] mt-[10px] mr-[0px] mb-[0px] ml-[0px] rounded-[10px]">
          <div className="flex gap-0.5">
            {views.map((view) => {
              const Icon = view.icon;
              const isActive = currentView === view.id;

              return (
                <button
                  key={view.id}
                  onClick={() => setCurrentView(view.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 border-b-2 transition-colors text-sm ${
                    isActive
                      ? 'border-purple-500 text-purple-600 bg-purple-50/50'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{view.label}</span>
                  {view.badge && (
                    <span className="px-1.5 py-0.5 bg-red-500 text-white text-[10px] rounded-full font-semibold">
                      {view.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      {renderContent()}
    </div>
  );
}