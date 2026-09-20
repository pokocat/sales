import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GripVertical,
  Settings,
  Percent,
  DollarSign,
  Users,
  Plus,
  X,
  Check,
  Copy,
  Trash2,
  Eye,
  EyeOff,
  Filter,
  Search,
  LayoutGrid,
  List,
  Zap,
  Target,
  Calculator,
  Save,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

interface WorkspaceSchemeProps {
  levels: any[];
  profitMethods: any[];
  onSave: (config: any) => void;
}

export function WorkspaceScheme({ levels, profitMethods, onSave }: WorkspaceSchemeProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedMethods, setSelectedMethods] = useState<Set<string>>(new Set());
  const [levelAssignments, setLevelAssignments] = useState<{ [key: string]: any[] }>({});
  const [draggedMethod, setDraggedMethod] = useState<string | null>(null);
  const [hoveredLevel, setHoveredLevel] = useState<string | null>(null);
  const [expandedLevels, setExpandedLevels] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // 方式分类
  const methodCategories = [
    { id: 'all', name: '全部', icon: '📦', count: profitMethods.length },
    { id: 'basic', name: '基础', icon: '💰', methods: ['fixed_rate', 'tier_difference', 'ladder_rate'] },
    { id: 'incentive', name: '激励', icon: '🎁', methods: ['direct_reward', 'peer_reward', 'fission_bonus'] },
    { id: 'team', name: '团队', icon: '👥', methods: ['generation_commission', 'team_performance'] },
    { id: 'dividend', name: '分红', icon: '💎', methods: ['global_dividend', 'regional_dividend', 'equity_dividend'] }
  ];

  const filteredMethods = profitMethods.filter(method => {
    const matchesSearch = method.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         method.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || 
                           methodCategories.find(c => c.id === activeCategory)?.methods.includes(method.id);
    return matchesSearch && matchesCategory;
  });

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
      const method = profitMethods.find(m => m.id === draggedMethod);
      if (method) {
        const newAssignments = { ...levelAssignments };
        if (!newAssignments[levelId]) {
          newAssignments[levelId] = [];
        }
        // 检查是否已存在
        if (!newAssignments[levelId].some(m => m.method === draggedMethod)) {
          newAssignments[levelId].push({
            method: draggedMethod,
            config: {}
          });
          setLevelAssignments(newAssignments);
        }
      }
    }
    setHoveredLevel(null);
    setDraggedMethod(null);
  };

  const handleBatchApply = () => {
    if (selectedMethods.size === 0) return;
    
    const methodsToApply = Array.from(selectedMethods).map(methodId => ({
      method: methodId,
      config: {}
    }));
    
    const newAssignments = { ...levelAssignments };
    levels.forEach(level => {
      if (!newAssignments[level.id]) {
        newAssignments[level.id] = [];
      }
      methodsToApply.forEach(method => {
        if (!newAssignments[level.id].some(m => m.method === method.method)) {
          newAssignments[level.id].push(method);
        }
      });
    });
    
    setLevelAssignments(newAssignments);
    setSelectedMethods(new Set());
  };

  const handleRemoveMethod = (levelId: string, methodId: string) => {
    const newAssignments = { ...levelAssignments };
    newAssignments[levelId] = newAssignments[levelId].filter(m => m.method !== methodId);
    setLevelAssignments(newAssignments);
  };

  const handleCopyConfig = (fromLevelId: string, toLevelId: string) => {
    const newAssignments = { ...levelAssignments };
    newAssignments[toLevelId] = [...(newAssignments[fromLevelId] || [])];
    setLevelAssignments(newAssignments);
  };

  const toggleLevelExpand = (levelId: string) => {
    const newExpanded = new Set(expandedLevels);
    if (newExpanded.has(levelId)) {
      newExpanded.delete(levelId);
    } else {
      newExpanded.add(levelId);
    }
    setExpandedLevels(newExpanded);
  };

  const handleSave = () => {
    const finalConfig = Object.entries(levelAssignments).map(([levelId, methods]) => ({
      levelId,
      profitMethods: methods
    }));
    onSave(finalConfig);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* 顶部工具栏 */}
      <div className="bg-[#0a0a0a] border-b border-[#1a1a1a] sticky top-0 z-50">
        <div className="p-4 space-y-3">
          {/* 标题和操作 */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-white mb-1">卡片工作台</h2>
              <p className="text-xs text-gray-400">拖拽分润方式到身份卡片</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="w-9 h-9 rounded-lg bg-[#1a1a1a] text-gray-400 hover:text-[#CCFF00] flex items-center justify-center transition-all"
              >
                {viewMode === 'grid' ? <List className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 bg-[#CCFF00] text-black px-4 py-2 rounded-lg font-black text-xs hover:scale-105 transition-all"
              >
                <Save className="w-3.5 h-3.5" />
                保存
              </button>
            </div>
          </div>

          {/* 搜索和筛选 */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索分润方式..."
                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#CCFF00]"
              />
            </div>
            {selectedMethods.size > 0 && (
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={handleBatchApply}
                className="flex items-center gap-1.5 bg-gradient-to-r from-[#CCFF00] to-[#99FF00] text-black px-4 py-2.5 rounded-lg font-black text-xs hover:scale-105 transition-all shadow-lg"
              >
                <Zap className="w-3.5 h-3.5" />
                批量应用 ({selectedMethods.size})
              </motion.button>
            )}
          </div>

          {/* 分类标签 */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {methodCategories.map((category) => {
              const count = category.id === 'all' 
                ? profitMethods.length 
                : profitMethods.filter(m => category.methods?.includes(m.id)).length;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                    activeCategory === category.id
                      ? 'bg-[#CCFF00] text-black'
                      : 'bg-[#1a1a1a] text-gray-400 hover:text-white'
                  }`}
                >
                  <span>{category.icon}</span>
                  <span>{category.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    activeCategory === category.id
                      ? 'bg-black/10'
                      : 'bg-[#2a2a2a]'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-0 lg:gap-4 p-4">
        {/* 左侧：分润方式库 */}
        <div className="space-y-4 mb-4 lg:mb-0">
          <div className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] overflow-hidden sticky top-[200px]">
            <div className="p-4 border-b border-[#2a2a2a]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-[#CCFF00]" />
                  <span className="text-sm font-black text-white">分润方式库</span>
                </div>
                <span className="text-xs text-gray-400">{filteredMethods.length} 个</span>
              </div>
            </div>

            <div className="p-3 space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto">
              {filteredMethods.map((method) => {
                const isSelected = selectedMethods.has(method.id);
                const usageCount = Object.values(levelAssignments).filter(
                  methods => methods.some(m => m.method === method.id)
                ).length;

                return (
                  <motion.div
                    key={method.id}
                    draggable
                    onDragStart={() => handleMethodDragStart(method.id)}
                    onDragEnd={handleMethodDragEnd}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative group rounded-xl border-2 p-3 cursor-grab active:cursor-grabbing transition-all ${
                      isSelected
                        ? 'bg-[#CCFF00]/10 border-[#CCFF00]'
                        : 'bg-[#0a0a0a] border-[#2a2a2a] hover:border-[#3a3a3a]'
                    } ${draggedMethod === method.id ? 'opacity-50' : ''}`}
                  >
                    {/* 拖拽手柄 */}
                    <div className="absolute left-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <GripVertical className="w-4 h-4 text-gray-600" />
                    </div>

                    {/* 使用计数徽章 */}
                    {usageCount > 0 && (
                      <div className="absolute top-2 right-2 bg-[#CCFF00] text-black text-[9px] font-black px-1.5 py-0.5 rounded-full">
                        {usageCount}
                      </div>
                    )}

                    <div className="flex items-start gap-2.5 ml-3">
                      {/* 复选框 */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          const newSelected = new Set(selectedMethods);
                          if (isSelected) {
                            newSelected.delete(method.id);
                          } else {
                            newSelected.add(method.id);
                          }
                          setSelectedMethods(newSelected);
                        }}
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                          isSelected
                            ? 'bg-[#CCFF00] border-[#CCFF00]'
                            : 'border-[#2a2a2a] hover:border-[#CCFF00]'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-black" />}
                      </button>

                      {/* 方式信息 */}
                      <div className="flex items-start gap-2 flex-1">
                        <span className="text-xl flex-shrink-0">{method.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-black text-white mb-0.5 truncate">
                            {method.name}
                          </div>
                          <div className="text-[10px] text-gray-400 line-clamp-2">
                            {method.description}
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(method.complexity)].map((_, i) => (
                              <div
                                key={i}
                                className="w-1 h-1 rounded-full bg-[#CCFF00]"
                              />
                            ))}
                            <span className="text-[9px] text-gray-500 ml-1">
                              复杂度
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {filteredMethods.length === 0 && (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2">🔍</div>
                  <p className="text-xs text-gray-500">没有找到匹配的方式</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 右侧：身份看板 */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-sm font-black text-white">身份看板</span>
            </div>
            <span className="text-xs text-gray-400">
              {Object.keys(levelAssignments).length}/{levels.length} 已配置
            </span>
          </div>

          <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-3'}>
            {levels.map((level) => {
              const assignedMethods = levelAssignments[level.id] || [];
              const isHovered = hoveredLevel === level.id;
              const isExpanded = expandedLevels.has(level.id);

              return (
                <motion.div
                  key={level.id}
                  layout
                  onDragOver={(e) => handleLevelDragOver(e, level.id)}
                  onDrop={(e) => handleLevelDrop(e, level.id)}
                  className={`relative rounded-2xl border-2 overflow-hidden transition-all ${
                    isHovered
                      ? 'border-[#CCFF00] bg-[#CCFF00]/5 shadow-lg shadow-[#CCFF00]/20'
                      : assignedMethods.length > 0
                      ? 'border-[#2a2a2a] bg-[#1a1a1a]'
                      : 'border-dashed border-[#2a2a2a] bg-[#0a0a0a]'
                  }`}
                >
                  {/* 拖拽提示 */}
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

                  {/* 头部 */}
                  <div className="p-4 border-b border-[#2a2a2a]">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                        level.roleCategory === 'company'
                          ? 'bg-gradient-to-br from-orange-500 to-red-500'
                          : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                      }`}>
                        {level.roleCategory === 'company' ? '🏢' : '👤'}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-black text-white">{level.name}</span>
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                            level.roleCategory === 'company'
                              ? 'bg-orange-500/20 text-orange-400'
                              : 'bg-blue-500/20 text-blue-400'
                          }`}>
                            {level.roleCategory === 'company' ? '公司' : '渠道商'}
                          </span>
                        </div>
                        <div className="text-[10px] text-gray-400">
                          {assignedMethods.length > 0 
                            ? `${assignedMethods.length} 个分润方式` 
                            : '拖拽方式到这里'
                          }
                        </div>
                      </div>
                      {assignedMethods.length > 0 && (
                        <button
                          onClick={() => toggleLevelExpand(level.id)}
                          className="w-8 h-8 rounded-lg bg-[#0a0a0a] text-gray-400 hover:text-[#CCFF00] flex items-center justify-center transition-all"
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 方式列表 */}
                  {assignedMethods.length > 0 && (
                    <AnimatePresence>
                      {isExpanded ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-3 space-y-2">
                            {assignedMethods.map((assigned, idx) => {
                              const method = profitMethods.find(m => m.id === assigned.method);
                              if (!method) return null;

                              return (
                                <div
                                  key={idx}
                                  className="bg-[#0a0a0a] rounded-lg border border-[#2a2a2a] p-2.5 group hover:border-[#CCFF00]/30 transition-all"
                                >
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2 flex-1">
                                      <span className="text-base">{method.icon}</span>
                                      <span className="text-xs font-bold text-white truncate">
                                        {method.name}
                                      </span>
                                    </div>
                                    <button
                                      onClick={() => handleRemoveMethod(level.id, method.id)}
                                      className="w-6 h-6 rounded bg-[#1a1a1a] hover:bg-red-500 text-gray-500 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </div>

                                  {/* 快速配置 */}
                                  {method.configFields.length > 0 && (
                                    <div className="flex gap-1">
                                      {method.configFields.slice(0, 2).map((field) => (
                                        <input
                                          key={field.key}
                                          type="number"
                                          placeholder={field.label}
                                          className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded px-2 py-1 text-[10px] text-white focus:outline-none focus:border-[#CCFF00]"
                                        />
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      ) : (
                        <div className="p-3">
                          <div className="flex flex-wrap gap-1.5">
                            {assignedMethods.map((assigned, idx) => {
                              const method = profitMethods.find(m => m.id === assigned.method);
                              return method ? (
                                <span
                                  key={idx}
                                  className="flex items-center gap-1 text-[10px] font-bold bg-[#CCFF00]/20 text-[#CCFF00] px-2 py-1 rounded-full"
                                >
                                  <span>{method.icon}</span>
                                  <span>{method.name}</span>
                                </span>
                              ) : null;
                            })}
                          </div>
                        </div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* 底部操作 */}
                  {assignedMethods.length > 0 && (
                    <div className="p-3 border-t border-[#2a2a2a] flex gap-2">
                      <button
                        onClick={() => {
                          const otherLevels = levels.filter(l => l.id !== level.id);
                          if (otherLevels.length > 0) {
                            handleCopyConfig(level.id, otherLevels[0].id);
                          }
                        }}
                        className="flex-1 flex items-center justify-center gap-1.5 bg-[#0a0a0a] hover:bg-[#1a1a1a] text-gray-400 hover:text-white py-2 rounded-lg text-[10px] font-bold transition-all"
                      >
                        <Copy className="w-3 h-3" />
                        复制配置
                      </button>
                      <button
                        onClick={() => {
                          const newAssignments = { ...levelAssignments };
                          delete newAssignments[level.id];
                          setLevelAssignments(newAssignments);
                        }}
                        className="flex items-center justify-center gap-1.5 bg-[#0a0a0a] hover:bg-red-500 text-gray-400 hover:text-white px-3 py-2 rounded-lg text-[10px] font-bold transition-all"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* 空状态提示 */}
          {levels.length === 0 && (
            <div className="text-center py-12">
              <div className="text-5xl mb-3">🎯</div>
              <p className="text-sm font-bold text-gray-400 mb-1">还没有身份</p>
              <p className="text-xs text-gray-500">请先添加身份再配置分润</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
