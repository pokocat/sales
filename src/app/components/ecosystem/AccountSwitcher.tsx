import { useState } from 'react';
import { ChevronDown, Check, User, Building2, Users, Crown } from 'lucide-react';

export type AccountRole = 'super-admin' | 'ecosystem-admin' | 'platform-admin';

export interface Account {
  id: string;
  name: string;
  role: AccountRole;
  company: string;
  avatar: string;
  permissions: string[];
}

interface AccountSwitcherProps {
  currentAccount: Account;
  onAccountChange: (account: Account) => void;
}

export function AccountSwitcher({ currentAccount, onAccountChange }: AccountSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  const accounts: Account[] = [
    {
      id: '1',
      name: '超级管理员',
      role: 'super-admin',
      company: '生态母平台',
      avatar: 'S',
      permissions: ['all'],
    },
    {
      id: '2',
      name: '张三',
      role: 'ecosystem-admin',
      company: '优品SAAS系统',
      avatar: 'Z',
      permissions: ['system-manage', 'agent-manage', 'data-view'],
    },
    {
      id: '3',
      name: '李四',
      role: 'platform-admin',
      company: '深圳优选渠道商',
      avatar: 'L',
      permissions: ['product-manage', 'order-manage', 'data-view'],
    },
  ];

  const getRoleInfo = (role: AccountRole) => {
    switch (role) {
      case 'super-admin':
        return { label: '超级生态主', icon: Crown, color: 'from-purple-500 to-pink-500' };
      case 'ecosystem-admin':
        return { label: '生态主', icon: Building2, color: 'from-blue-500 to-indigo-500' };
      case 'platform-admin':
        return { label: '平台主', icon: Users, color: 'from-green-500 to-emerald-500' };
    }
  };

  const currentRoleInfo = getRoleInfo(currentAccount.role);
  const RoleIcon = currentRoleInfo.icon;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 p-3 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors"
      >
        <div
          className={`w-10 h-10 rounded-lg bg-gradient-to-br ${currentRoleInfo.color} flex items-center justify-center text-white font-semibold flex-shrink-0`}
        >
          {currentAccount.avatar}
        </div>
        <div className="flex-1 text-left">
          <p className="text-sm font-medium text-white">{currentAccount.name}</p>
          <p className="text-xs text-gray-400">{currentAccount.company}</p>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute bottom-full left-0 right-0 mb-2 bg-gray-800 rounded-lg shadow-xl z-50 overflow-hidden">
            {accounts.map((account) => {
              const roleInfo = getRoleInfo(account.role);
              const Icon = roleInfo.icon;
              const isActive = account.id === currentAccount.id;

              return (
                <button
                  key={account.id}
                  onClick={() => {
                    onAccountChange(account);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-3 hover:bg-gray-750 transition-colors ${
                    isActive ? 'bg-gray-750' : ''
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${roleInfo.color} flex items-center justify-center text-white font-semibold flex-shrink-0`}
                  >
                    {account.avatar}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-white">{account.name}</p>
                      <span className="px-2 py-0.5 bg-gray-700 text-gray-300 text-xs rounded">
                        {roleInfo.label}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">{account.company}</p>
                  </div>
                  {isActive && <Check className="w-5 h-5 text-green-500" />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
