import { motion } from 'motion/react';
import { Wand2, LayoutGrid, MessageSquare } from 'lucide-react';

export type ConfigScheme = 'wizard' | 'workspace' | 'ai-assistant';

interface SchemeSelectorProps {
  activeScheme: ConfigScheme;
  onSchemeChange: (scheme: ConfigScheme) => void;
}

export function SchemeSelector({ activeScheme, onSchemeChange }: SchemeSelectorProps) {
  const schemes = [
    {
      id: 'wizard' as ConfigScheme,
      name: '向导模式',
      icon: Wand2,
      description: '三步完成配置',
      tag: '新手推荐',
      color: 'from-[#CCFF00] to-[#99FF00]'
    },
    {
      id: 'workspace' as ConfigScheme,
      name: '工作台',
      icon: LayoutGrid,
      description: '拖拽式配置',
      tag: '高效批量',
      color: 'from-[#00FFCC] to-[#00CC99]'
    },
    {
      id: 'ai-assistant' as ConfigScheme,
      name: 'AI助手',
      icon: MessageSquare,
      description: '对话式配置',
      tag: '智能推荐',
      color: 'from-[#FF0066] to-[#CC0055]'
    }
  ];

  return (
    <div className="bg-[#0a0a0a] border-b border-[#1a1a1a] sticky top-0 z-50">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-6 bg-gradient-to-b from-[#CCFF00] to-transparent rounded-full" />
          <h2 className="text-sm font-black text-white">配置方案</h2>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {schemes.map((scheme) => {
            const Icon = scheme.icon;
            const isActive = activeScheme === scheme.id;
            
            return (
              <motion.button
                key={scheme.id}
                onClick={() => onSchemeChange(scheme.id)}
                whileTap={{ scale: 0.95 }}
                className={`relative overflow-hidden rounded-xl border-2 transition-all ${
                  isActive
                    ? 'border-[#CCFF00] bg-[#1a1a1a]'
                    : 'border-[#2a2a2a] bg-[#0a0a0a] hover:border-[#3a3a3a]'
                }`}
              >
                {/* 渐变背景 */}
                {isActive && (
                  <motion.div
                    layoutId="active-scheme"
                    className={`absolute inset-0 bg-gradient-to-br ${scheme.color} opacity-5`}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                {/* 标签 */}
                {scheme.tag && (
                  <div className={`absolute top-1 right-1 text-[8px] font-black px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-[#CCFF00] text-black'
                      : 'bg-[#2a2a2a] text-gray-500'
                  }`}>
                    {scheme.tag}
                  </div>
                )}
                
                <div className="relative p-3 pt-4">
                  <Icon className={`w-6 h-6 mx-auto mb-1.5 transition-colors ${
                    isActive ? 'text-[#CCFF00]' : 'text-gray-600'
                  }`} />
                  <div className={`text-[11px] font-black mb-0.5 transition-colors ${
                    isActive ? 'text-white' : 'text-gray-500'
                  }`}>
                    {scheme.name}
                  </div>
                  <div className={`text-[9px] transition-colors ${
                    isActive ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {scheme.description}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
