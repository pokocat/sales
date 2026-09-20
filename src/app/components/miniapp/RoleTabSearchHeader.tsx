import { motion } from 'motion/react';
import { Sparkles, ArrowUpDown, Filter } from 'lucide-react';

interface RoleTabSearchHeaderProps {
  roleFilter: 'company' | 'agent';
  onRoleChange: (role: 'company' | 'agent') => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: 'ai' | 'profit' | 'sales' | 'price';
  onSortChange: (value: string) => void;
  isBatchMode: boolean;
  onBatchToggle: () => void;
  showFilters: boolean;
  onFilterToggle: () => void;
  placeholder?: string;
  batchLabel?: string;
  layoutId?: string;
}

export function RoleTabSearchHeader({
  roleFilter,
  onRoleChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  isBatchMode,
  onBatchToggle,
  showFilters,
  onFilterToggle,
  placeholder = "搜索...",
  batchLabel = "批量",
  layoutId = "activeRoleTabDefault"
}: RoleTabSearchHeaderProps) {
  return (
    <>
      {/* Tab角色切换器 */}
      <div className="mb-4 flex justify-center">
        <div className="bg-black/10 backdrop-blur-sm rounded-full p-1 inline-flex border border-black/20">
          {[
            { id: 'company' as const, name: '🏢 公司角色', gradient: 'from-orange-500 to-red-500' },
            { id: 'agent' as const, name: '👤 渠道商角色', gradient: 'from-blue-500 to-cyan-500' }
          ].map((role) => {
            const isActive = roleFilter === role.id;
            return (
              <motion.button
                key={role.id}
                onClick={() => onRoleChange(role.id)}
                whileTap={{ scale: 0.95 }}
                className={`relative px-5 py-2 rounded-full font-black text-xs uppercase tracking-wider transition-all ${
                  isActive
                    ? 'text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)]'
                    : 'text-black/40 hover:text-black/60'
                }`}
              >
                {/* 背景渐变（激活态）*/}
                {isActive && (
                  <motion.div
                    layoutId={layoutId}
                    className={`absolute inset-0 bg-gradient-to-r ${role.gradient} rounded-full`}
                    transition={{ type: 'spring', duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{role.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white/90 backdrop-blur-md rounded-full h-11 flex items-center px-4 shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-white/60 ring-1 ring-black/5">
        <Sparkles className="w-4 h-4 text-black mr-2 shrink-0 animate-pulse" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder} 
          className="flex-1 text-xs bg-transparent border-none outline-none placeholder:text-gray-400 font-bold text-black" 
        />
        <div className="w-px h-4 bg-gray-200 mx-2"></div>
        <div className="flex items-center relative mr-1">
          <ArrowUpDown className="w-3 h-3 text-black absolute left-0 pointer-events-none opacity-60" />
          <select 
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="appearance-none bg-transparent text-[10px] font-bold text-gray-700 pl-4 py-1 focus:outline-none cursor-pointer hover:text-black transition-colors"
          >
            <option value="ai" className="text-black">AI推荐</option>
            <option value="profit" className="text-black">利润优先</option>
            <option value="sales" className="text-black">销量优先</option>
            <option value="price" className="text-black">价格最低</option>
          </select>
        </div>
        <div className="w-px h-4 bg-gray-200 mr-2"></div>
        <button 
          onClick={onBatchToggle}
          className={`h-7 px-3 rounded-lg text-[10px] font-black tracking-wide transition-all mr-2 flex items-center justify-center whitespace-nowrap ${isBatchMode ? 'bg-black text-[#CCFF00] shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}`}
        >
          {isBatchMode ? '完成' : batchLabel}
        </button>
        <div className="w-px h-4 bg-gray-200 mr-2"></div>
        <button 
          onClick={onFilterToggle} 
          className={`p-1.5 rounded-full transition-all duration-300 ease-out active:scale-95 ${showFilters ? 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white rotate-90 scale-105' : 'bg-black text-[#CCFF00] shadow-lg'}`}
        >
          <Filter className="w-3.5 h-3.5" />
        </button>
      </div>
    </>
  );
}