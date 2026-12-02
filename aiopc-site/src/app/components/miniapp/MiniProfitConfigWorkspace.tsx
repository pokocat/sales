import { useState } from 'react';
import { motion } from 'motion/react';
import {
  GripVertical,
  Plus,
  X,
  Check,
  Copy,
  Trash2,
  Search,
  LayoutGrid,
  List,
  Save,
  ChevronDown,
  ChevronRight,
  Percent,
  DollarSign,
  TrendingUp,
  Users,
  Gift,
  Zap
} from 'lucide-react';

interface MiniProfitConfigWorkspaceProps {
  levels: any[];
  roleFilter: 'company' | 'agent';
  onBack: () => void;
  onUpdateLevels: (levels: any[]) => void;
}

export function MiniProfitConfigWorkspace({ levels, roleFilter, onBack, onUpdateLevels }: MiniProfitConfigWorkspaceProps) {
  const [selectedMethods, setSelectedMethods] = useState<Set<string>>(new Set());
  const [levelAssignments, setLevelAssignments] = useState<{ [key: string]: any[] }>({});
  const [draggedMethod, setDraggedMethod] = useState<string | null>(null);
  const [hoveredLevel, setHoveredLevel] = useState<string | null>(null);

  // 根据角色过滤身份列表
  const filteredLevels = levels.filter(level => level.roleCategory === roleFilter);

  const profitMethods = [
    { id: 'fixed_rate', name: '固定分润', icon: Percent, description: '固定比例分成', color: 'from-blue-500 to-cyan-500' },
    { id: 'tier_difference', name: '层级差价', icon: DollarSign, description: '赚取差价', color: 'from-green-500 to-emerald-500' },
    { id: 'ladder_rate', name: '阶梯分润', icon: TrendingUp, description: '业绩阶梯', color: 'from-purple-500 to-pink-500' },
    { id: 'direct_reward', name: '直推奖励', icon: Gift, description: '邀请奖励', color: 'from-yellow-500 to-orange-500' },
    { id: 'peer_reward', name: '平级奖励', icon: Users, description: '同级激励', color: 'from-cyan-500 to-blue-500' },
    { id: 'fission_bonus', name: '裂变奖', icon: Zap, description: '快速裂变', color: 'from-red-500 to-pink-500' }
  ];

  const handleMethodDragStart = (methodId: string) => {
    setDraggedMethod(methodId);
  };

  const handleMethodDragEnd = () => {
    setDraggedMethod(null);
    setHoveredLevel(null);
  };

  const handleLevelDragOver = (e: React.DragEvent, levelId: string) => {
    e.preventDefault();
    setHoveredLevel(levelId);
  };

  const handleLevelDrop = (e: React.DragEvent, levelId: string) => {
    e.preventDefault();
    if (draggedMethod) {
      const newAssignments = { ...levelAssignments };
      if (!newAssignments[levelId]) {
        newAssignments[levelId] = [];
      }
      if (!newAssignments[levelId].some(m => m.method === draggedMethod)) {
        newAssignments[levelId].push({ method: draggedMethod, config: {} });
        setLevelAssignments(newAssignments);
      }
    }
    setHoveredLevel(null);
    setDraggedMethod(null);
  };

  const handleRemoveMethod = (levelId: string, methodId: string) => {
    const newAssignments = { ...levelAssignments };
    newAssignments[levelId] = newAssignments[levelId].filter(m => m.method !== methodId);
    setLevelAssignments(newAssignments);
  };

  const handleSave = () => {
    const updatedLevels = levels.map(level => {
      const assignment = levelAssignments[level.id];
      if (assignment) {
        return { ...level, profitMethods: assignment };
      }
      return level;
    });
    onUpdateLevels(updatedLevels);
    onBack();
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* 工具栏 */}
      <div className="bg-black border-b border-[#CCFF00]/20 p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-black text-white mb-1">卡片工作台</h2>
            <p className="text-xs text-[#CCFF00]/60 uppercase tracking-wider">Drag & Drop Config</p>
          </div>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 bg-[#CCFF00] text-black px-4 py-2 rounded-xl font-black text-xs hover:shadow-[0_0_20px_rgba(204,255,0,0.5)] transition-all"
          >
            <Save className="w-3.5 h-3.5" />
            保存
          </button>
        </div>

        {/* 搜索 */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
          <input
            type="text"
            placeholder="搜索分润方式..."
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#CCFF00] transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* 分润方式库 */}
        <div className="bg-[#0a0a0a] rounded-2xl border border-[#2a2a2a] p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 bg-[#CCFF00] rounded-full" />
              <span className="text-sm font-black text-white">分润方式库</span>
            </div>
            <span className="text-xs text-gray-500">{profitMethods.length} 个</span>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {profitMethods.map((method) => {
              const usageCount = Object.values(levelAssignments).filter(
                methods => methods.some(m => m.method === method.id)
              ).length;
              const Icon = method.icon;

              return (
                <motion.div
                  key={method.id}
                  draggable
                  onDragStart={() => handleMethodDragStart(method.id)}
                  onDragEnd={handleMethodDragEnd}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative group rounded-xl border p-3 cursor-grab active:cursor-grabbing transition-all ${
                    draggedMethod === method.id 
                      ? 'opacity-50 border-[#CCFF00] bg-[#1a1a1a]' 
                      : 'bg-[#1a1a1a] border-[#2a2a2a] hover:border-[#CCFF00]/40'
                  }`}
                >
                  {/* 背景渐变 */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-10 transition-opacity rounded-xl`} />
                  
                  {usageCount > 0 && (
                    <div className="absolute top-2 right-2 bg-[#CCFF00] text-black text-[9px] font-black px-1.5 py-0.5 rounded-full">
                      {usageCount}
                    </div>
                  )}
                  
                  <div className="relative flex items-start gap-2">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${method.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-black text-white mb-0.5 truncate">
                        {method.name}
                      </div>
                      <div className="text-[10px] text-gray-500 line-clamp-2">
                        {method.description}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 身份看板 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <div className="w-1 h-4 bg-[#CCFF00] rounded-full" />
            <span className="text-sm font-black text-gray-900">身份看板</span>
            <span className="text-xs text-gray-500">
              {Object.keys(levelAssignments).length}/{filteredLevels.length} 已配置
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {filteredLevels.map((level) => {
              const assignedMethods = levelAssignments[level.id] || [];
              const isHovered = hoveredLevel === level.id;

              return (
                <motion.div
                  key={level.id}
                  layout
                  onDragOver={(e) => handleLevelDragOver(e, level.id)}
                  onDrop={(e) => handleLevelDrop(e, level.id)}
                  className={`relative rounded-2xl border overflow-hidden transition-all ${
                    isHovered
                      ? 'border-[#CCFF00] bg-[#CCFF00]/5 shadow-[0_0_20px_rgba(204,255,0,0.3)]'
                      : assignedMethods.length > 0
                      ? 'border-[#2a2a2a] bg-[#0a0a0a]'
                      : 'border-dashed border-[#2a2a2a] bg-[#0a0a0a]/50'
                  }`}
                >
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-[#CCFF00]/10 flex items-center justify-center z-10 pointer-events-none"
                    >
                      <div className="text-center">
                        <Plus className="w-8 h-8 text-[#CCFF00] mx-auto mb-1" />
                        <p className="text-xs font-bold text-[#CCFF00]">释放添加</p>
                      </div>
                    </motion.div>
                  )}

                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        level.roleCategory === 'company'
                          ? 'bg-gradient-to-br from-orange-500 to-red-500'
                          : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                      }`}>
                        <span className="text-xl">
                          {level.roleCategory === 'company' ? '🏢' : '👤'}
                        </span>
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-black text-white">{level.name}</span>
                        <div className="text-[10px] text-gray-500">
                          {assignedMethods.length > 0 
                            ? `${assignedMethods.length} 个分润方式` 
                            : '拖拽方式到这里'
                          }
                        </div>
                      </div>
                    </div>

                    {assignedMethods.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {assignedMethods.map((assigned, idx) => {
                          const method = profitMethods.find(m => m.id === assigned.method);
                          const Icon = method?.icon;
                          return method ? (
                            <div
                              key={idx}
                              className="flex items-center gap-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full px-2 py-1 group"
                            >
                              {Icon && <Icon className="w-3 h-3 text-[#CCFF00]" />}
                              <span className="text-[10px] font-bold text-white">{method.name}</span>
                              <button
                                onClick={() => handleRemoveMethod(level.id, method.id)}
                                className="w-4 h-4 rounded-full hover:bg-red-500 hover:text-white text-gray-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
