import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  BarChart3,
  Sparkles,
  Network,
  Smartphone,
  Building2,
  Box,
  Wand2,
  Layers,
  Settings,
} from 'lucide-react';
import { AccountSwitcher, type Account, type AccountRole } from './ecosystem/AccountSwitcher';

type ViewType = 
  | 'dashboard' 
  | 'dealers' 
  | 'products' 
  | 'orders' 
  | 'statistics' 
  | 'ai-workspace' 
  | 'ecosystem-management'
  | 'miniapp-preview'
  | 'product-hub'
  | 'ai-product-optimizer'
  | 'supply-chain-hub'
  | 'system-settings';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  currentAccount: Account;
  onAccountChange: (account: Account) => void;
}

export function Sidebar({ currentView, onViewChange, currentAccount, onAccountChange }: SidebarProps) {
  // 根据角色过滤可见菜单
  const getVisibleMenus = (role: AccountRole) => {
    const allMenuItems = [
      { id: 'dashboard' as ViewType, label: '仪表盘', icon: LayoutDashboard, roles: ['super-admin', 'ecosystem-admin', 'platform-admin'] },
      { id: 'dealers' as ViewType, label: '经销商管理', icon: Users, roles: ['super-admin', 'ecosystem-admin'] },
      { id: 'products' as ViewType, label: '产品管理', icon: Package, roles: ['super-admin', 'ecosystem-admin', 'platform-admin'] },
      { id: 'orders' as ViewType, label: '订单管理', icon: ShoppingCart, roles: ['super-admin', 'ecosystem-admin', 'platform-admin'] },
      { id: 'statistics' as ViewType, label: '数据统计', icon: BarChart3, roles: ['super-admin', 'ecosystem-admin', 'platform-admin'] },
      { id: 'ai-workspace' as ViewType, label: 'AI工作台', icon: Sparkles, roles: ['super-admin', 'ecosystem-admin'] },
    ];

    return allMenuItems.filter(item => item.roles.includes(role));
  };

  const getVisibleSupplyChain = (role: AccountRole) => {
    const allItems = [
      { 
        id: 'supply-chain-hub' as ViewType, 
        label: 'AI供应链中心', 
        icon: Layers,
        badge: 'NEW',
        description: 'AI智能上货·8大维度',
        roles: ['super-admin', 'ecosystem-admin']
      },
      { 
        id: 'product-hub' as ViewType, 
        label: '产品中心', 
        icon: Box,
        description: '多类型产品管理',
        roles: ['super-admin', 'ecosystem-admin', 'platform-admin']
      },
      { 
        id: 'ai-product-optimizer' as ViewType, 
        label: 'AI产品优化', 
        icon: Wand2,
        badge: 'HOT',
        description: '8大AI优化功能',
        roles: ['super-admin', 'ecosystem-admin']
      },
    ];

    return allItems.filter(item => item.roles.includes(role));
  };

  const menuItems = getVisibleMenus(currentAccount.role);
  const supplierProductItems = getVisibleSupplyChain(currentAccount.role);

  const ecosystemItem = {
    id: 'ecosystem-management' as ViewType,
    label: currentAccount.role === 'super-admin' ? '生态&渠道管理' : currentAccount.role === 'ecosystem-admin' ? '我的系统' : '我的平台',
    icon: Network,
    description: currentAccount.role === 'super-admin' ? 'SAAS生态+渠道体系' : currentAccount.role === 'ecosystem-admin' ? '系统管理' : '查看数据',
  };

  const miniappItem = {
    id: 'miniapp-preview' as ViewType,
    label: '小程序预览',
    icon: Smartphone,
    description: 'BOSS养成移动端',
    roles: ['super-admin', 'ecosystem-admin'],
  };

  const settingsItem = {
    id: 'system-settings' as ViewType,
    label: '系统设置',
    icon: Settings,
    description: '系统配置和参数',
    roles: ['super-admin', 'ecosystem-admin', 'platform-admin'],
  };

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      {/* Logo区域 */}
      <div className="p-6 border-b border-gray-800">
        <h2 className="text-white text-xl">DMS Pro</h2>
        <p className="text-gray-400 text-sm mt-1">
          {currentAccount.role === 'super-admin' && '超级管理员'}
          {currentAccount.role === 'ecosystem-admin' && '生态主'}
          {currentAccount.role === 'platform-admin' && '平台主'}
        </p>
      </div>

      {/* 主导航 */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <div className="mb-6">
          <p className="text-xs text-gray-500 px-4 mb-2">核心功能</p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* 供应链管理 */}
        {supplierProductItems.length > 0 && (
          <div className="mb-6">
            <p className="text-xs text-gray-500 px-4 mb-2">供应链管理</p>
            {supplierProductItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors relative ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className={`px-1.5 py-0.5 text-white text-xs rounded ${
                          item.badge === 'NEW' ? 'bg-orange-500' : 'bg-red-500'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-xs text-gray-400 mt-0.5">{item.description}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* 高级功能 */}
        <div>
          <p className="text-xs text-gray-500 px-4 mb-2">高级功能</p>
          
          {/* 生态&渠道管理 */}
          <button
            onClick={() => onViewChange(ecosystemItem.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors relative ${
              currentView === ecosystemItem.id
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <ecosystemItem.icon className="w-5 h-5 flex-shrink-0" />
            <div className="flex-1 text-left">
              <div className="flex items-center gap-2">
                <span>{ecosystemItem.label}</span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">{ecosystemItem.description}</p>
            </div>
          </button>

          {/* 小程序预览 - 仅超级管理员和生态主可见 */}
          {miniappItem.roles.includes(currentAccount.role) && (
            <button
              onClick={() => onViewChange(miniappItem.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors relative ${
                currentView === miniappItem.id
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <miniappItem.icon className="w-5 h-5 flex-shrink-0" />
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <span>{miniappItem.label}</span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">{miniappItem.description}</p>
              </div>
            </button>
          )}

          {/* 系统设置 - 所有角色可见 */}
          {settingsItem.roles.includes(currentAccount.role) && (
            <button
              onClick={() => onViewChange(settingsItem.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors relative ${
                currentView === settingsItem.id
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <settingsItem.icon className="w-5 h-5 flex-shrink-0" />
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <span>{settingsItem.label}</span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">{settingsItem.description}</p>
              </div>
            </button>
          )}
        </div>
      </nav>

      {/* 底部账号切换 */}
      <div className="p-4 border-t border-gray-800">
        <AccountSwitcher 
          currentAccount={currentAccount}
          onAccountChange={onAccountChange}
        />
      </div>
    </aside>
  );
}