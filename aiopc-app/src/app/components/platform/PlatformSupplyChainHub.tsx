import { useState, useEffect } from 'react';
import {
  Users,
  CheckCircle,
  Package,
  Target,
  Sparkles,
  TrendingUp,
  Settings,
  Upload
} from 'lucide-react';
import { UnifiedSupplierManagement } from './UnifiedSupplierManagement';
import { ProductAuditCenter } from './ProductAuditCenter';
import { PlatformProductLibrary } from './PlatformProductLibrary';
import { DualSourceSelectionCenter } from './DualSourceSelectionCenter';
import { SelfOperatedProductUpload } from './SelfOperatedProductUpload';

type PlatformSupplyView = 'dual-selection' | 'audit' | 'library' | 'suppliers' | 'self-upload';

interface PlatformSupplyChainHubProps {
  initialView?: PlatformSupplyView;
}

export function PlatformSupplyChainHub({ initialView = 'dual-selection' }: PlatformSupplyChainHubProps) {
  const [currentView, setCurrentView] = useState<PlatformSupplyView>(initialView);

  useEffect(() => {
    setCurrentView(initialView);
  }, [initialView]);

  useEffect(() => {
    const handleSwitchToSelfUpload = () => {
      setCurrentView('self-upload');
    };
    
    window.addEventListener('SWITCH_VIEW_TO_SELF_UPLOAD', handleSwitchToSelfUpload);
    return () => window.removeEventListener('SWITCH_VIEW_TO_SELF_UPLOAD', handleSwitchToSelfUpload);
  }, []);

  const views = [
    {
      id: 'dual-selection' as PlatformSupplyView,
      label: '双源选品中心',
      icon: Target,
      badge: 'AI智选',
      description: '本地供应商 + SAAS供应链',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 'audit' as PlatformSupplyView,
      label: '商品审核',
      icon: CheckCircle,
      badge: '待审',
      description: '供应商商品质检审核',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'library' as PlatformSupplyView,
      label: '供品中心',
      icon: Package,
      badge: null,
      description: '已审核通过的优质商品',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'suppliers' as PlatformSupplyView,
      label: '供应商管理',
      icon: Users,
      badge: null,
      description: '入驻审核 · 合作管理 · 收益分配',
      color: 'from-orange-500 to-amber-500'
    },
    {
      id: 'self-upload' as PlatformSupplyView,
      label: '自营上货中心',
      icon: Upload,
      badge: 'NEW',
      description: '自营商品上传 · 批量导入 · 库存管理',
      color: 'from-pink-500 to-rose-500'
    },
  ];

  const handleNavigateToCampaign = (product: {
    id: string;
    name: string;
    category: string;
    price: number;
    cost: number;
    profit: number;
    profitMargin: number;
    image: string;
  }) => {
    console.log('导航到营销计划页面，产品信息:', product);
    // TODO: 实现导航到营销计划页面的逻辑
    // 这里可以调用父组件传递的回调，或使用路由导航
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dual-selection':
        return <DualSourceSelectionCenter onNavigateToCampaign={handleNavigateToCampaign} />;
      case 'audit':
        return <ProductAuditCenter />;
      case 'library':
        return <PlatformProductLibrary />;
      case 'suppliers':
        return <UnifiedSupplierManagement />;
      case 'self-upload':
        return <SelfOperatedProductUpload />;
      default:
        return <DualSourceSelectionCenter onNavigateToCampaign={handleNavigateToCampaign} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航标签 */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-0.5">
            {views.map((view) => {
              const Icon = view.icon;
              const isActive = currentView === view.id;

              return (
                <button
                  key={view.id}
                  onClick={() => {
                    // Special handling: Open AI Upload as a top-level unified tab
                    // This dispatches an event that MainApp should listen for to create the tab
                    if (view.label.includes('AI') && view.label.includes('上货')) {
                      window.dispatchEvent(new CustomEvent('OPEN_TAB_AI_UPLOAD'));
                      return;
                    }
                    setCurrentView(view.id);
                  }}
                  className={`group flex items-center gap-2 px-4 py-2 rounded-t-lg transition-all relative min-w-[140px] ${
                    isActive
                      ? `bg-gradient-to-br ${view.color} text-white shadow-md`
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className={`p-1 rounded-md transition-all ${
                    isActive 
                      ? 'bg-white/20' 
                      : 'bg-white group-hover:bg-gradient-to-br group-hover:' + view.color + ' group-hover:text-white'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1.5 flex-1">
                    <span className="text-sm font-medium text-[12px]">{view.label}</span>
                    {view.badge && (
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-purple-100 text-purple-600'
                        }`}
                      >
                        {view.badge}
                      </span>
                    )}
                  </div>
                  
                  {/* 选品托管配置入口 */}
                  {isActive && view.id === 'dual-selection' && (
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        // 这里处理选品托管配置的点击逻辑
                        console.log('打开选品托管配置');
                      }}
                      className="p-1 hover:bg-white/20 rounded-full cursor-pointer transition-colors"
                      title="选品托管配置"
                    >
                      <Settings className="w-3.5 h-3.5" />
                    </div>
                  )}

                  {isActive && (
                    <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${view.color}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="bg-gray-50 min-h-[calc(100vh-280px)]">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
