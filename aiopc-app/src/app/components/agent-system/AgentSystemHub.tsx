import { useState } from 'react';
import { ApplicationList } from './ApplicationList';
import { ApplicationDetail } from './ApplicationDetail';
import { SystemConfig } from './SystemConfig';
import { RelationshipFlow } from './RelationshipFlow';
import { SystemDashboard } from './SystemDashboard';
import { QuickGuide } from './QuickGuide';
import { BOSSGrowthFlow } from './BOSSGrowthFlow';
import { LayoutDashboard, FileText, Settings, Network, HelpCircle, ArrowLeft, Crown } from 'lucide-react';

type SubViewType = 'dashboard' | 'applications' | 'config' | 'relationships' | 'boss-growth';

interface Application {
  id: string;
  applicantName: string;
  applicantCompany: string;
  systemType: string;
  productTypes: string[];
  status: 'pending' | 'approved' | 'rejected';
  submitTime: string;
  parentSystemId?: string;
  aiScore?: number;
  aiRecommendation?: string;
}

export function AgentSystemHub() {
  const [currentView, setCurrentView] = useState<SubViewType>('dashboard');
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const handleApplicationSelect = (application: Application) => {
    setSelectedApplication(application);
  };

  const handleApplicationUpdate = (updatedApplication: Application) => {
    setSelectedApplication(updatedApplication);
  };

  const handleApproveAndConfig = (application: Application) => {
    setSelectedApplication(application);
    setCurrentView('config');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <SystemDashboard onViewApplications={() => setCurrentView('applications')} />;
      case 'applications':
        return selectedApplication ? (
          <ApplicationDetail
            application={selectedApplication}
            onBack={() => setSelectedApplication(null)}
            onUpdate={handleApplicationUpdate}
            onApproveAndConfig={handleApproveAndConfig}
          />
        ) : (
          <ApplicationList onApplicationSelect={handleApplicationSelect} />
        );
      case 'config':
        return selectedApplication ? (
          <SystemConfig
            application={selectedApplication}
            onBack={() => setCurrentView('applications')}
            onComplete={() => {
              setCurrentView('dashboard');
              setSelectedApplication(null);
            }}
          />
        ) : null;
      case 'relationships':
        return <RelationshipFlow />;
      case 'boss-growth':
        return <BOSSGrowthFlow />;
      default:
        return <SystemDashboard onViewApplications={() => setCurrentView('applications')} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* 左侧导航 */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo区域 */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Network className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-medium">渠道商系统</h2>
              <p className="text-xs text-gray-600">管理中心</p>
            </div>
          </div>
        </div>

        {/* 导航菜单 */}
        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => {
              setCurrentView('dashboard');
              setSelectedApplication(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === 'dashboard'
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>生态总览</span>
          </button>

          <button
            onClick={() => {
              setCurrentView('boss-growth');
              setSelectedApplication(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === 'boss-growth'
                ? 'bg-gradient-to-r from-yellow-50 to-orange-50 text-orange-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Crown className="w-5 h-5" />
            <span>BOSS养成计划</span>
            <span className="ml-auto px-2 py-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded text-xs">
              NEW
            </span>
          </button>

          <button
            onClick={() => {
              setCurrentView('applications');
              setSelectedApplication(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === 'applications'
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <FileText className="w-5 h-5" />
            <span>申请审核</span>
            <span className="ml-auto px-2 py-0.5 bg-red-500 text-white rounded-full text-xs">
              23
            </span>
          </button>

          <button
            onClick={() => {
              setCurrentView('relationships');
              setSelectedApplication(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === 'relationships'
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Network className="w-5 h-5" />
            <span>关系管理</span>
          </button>

          <button
            onClick={() => setCurrentView('config')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === 'config'
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
            disabled={!selectedApplication}
          >
            <Settings className="w-5 h-5" />
            <span>系统配置</span>
          </button>
        </nav>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <button
            onClick={() => setShowGuide(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <HelpCircle className="w-5 h-5 flex-shrink-0" />
            <span>快速入门</span>
          </button>
        </div>
      </div>

      {/* 主内容区 */}
      <main className="flex-1 overflow-auto bg-gray-50">
        {renderContent()}
        {showGuide && <QuickGuide onClose={() => setShowGuide(false)} />}
      </main>
    </div>
  );
}