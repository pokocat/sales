import { motion } from "motion/react";
import { Crown, Building2, Server, Store, ChevronDown, Check } from "lucide-react";
import { useState } from "react";

export interface UserIdentity {
  type: 'super-eco' | 'eco' | 'saas' | 'platform';
  name: string;
  icon: any;
  color: string;
  gradient: string;
  level: string;
}

interface MultiIdentityBadgeProps {
  identities: UserIdentity[];
}

export function MultiIdentityBadge({ identities }: MultiIdentityBadgeProps) {
  const [showAll, setShowAll] = useState(false);

  const identityConfig: Record<string, { icon: any; color: string; gradient: string; name: string }> = {
    'super-eco': {
      icon: Crown,
      color: 'yellow',
      gradient: 'from-yellow-500 to-orange-500',
      name: '超级生态'
    },
    'eco': {
      icon: Building2,
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500',
      name: '生态角色'
    },
    'saas': {
      icon: Server,
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      name: 'SAAS系统'
    },
    'platform': {
      icon: Store,
      color: 'teal',
      gradient: 'from-teal-500 to-green-500',
      name: '平台终端'
    }
  };

  return (
    <div className="relative">
      {/* Main Badge */}
      <button
        onClick={() => setShowAll(!showAll)}
        className="group relative w-full"
      >
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white shadow-lg hover:shadow-xl transition-all">
          <div className="flex -space-x-2">
            {identities.slice(0, 3).map((identity, index) => {
              const config = identityConfig[identity.type];
              const Icon = config.icon;
              return (
                <div
                  key={identity.type}
                  className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/50 flex items-center justify-center"
                  style={{ zIndex: identities.length - index }}
                >
                  <Icon className="w-3 h-3" />
                </div>
              );
            })}
          </div>
          
          <div className="flex-1 text-left">
            <div className="text-xs font-semibold opacity-90">多身份模式</div>
            <div className="text-sm font-bold">{identities.length} 个身份</div>
          </div>

          <ChevronDown className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {/* Dropdown */}
      {showAll && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 mt-2 z-50"
        >
          <div className="bg-white/95 backdrop-blur-lg rounded-xl border border-gray-200 shadow-2xl overflow-hidden">
            <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
              <p className="text-xs font-semibold text-gray-700">您的身份权限</p>
            </div>

            <div className="p-2 space-y-1">
              {identities.map((identity) => {
                const config = identityConfig[identity.type];
                const Icon = config.icon;
                return (
                  <div
                    key={identity.type}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${config.gradient} flex items-center justify-center shadow-md`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{config.name}</p>
                      <p className="text-xs text-gray-600">{identity.level}</p>
                    </div>

                    <Check className={`w-4 h-4 text-${config.color}-600`} />
                  </div>
                );
              })}
            </div>

            <div className="p-3 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-gray-600 text-center">
                ✨ 所有功能已自动聚合，无需切换身份
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
