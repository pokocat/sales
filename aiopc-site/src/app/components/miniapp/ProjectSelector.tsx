import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Check, Store, Plus } from 'lucide-react';
import { projectMarketData, getAgentApprovedProjects, type Project } from './projectData';

interface ProjectSelectorProps {
  selectedProjectId: string | null;
  onSelectProject: (projectId: string | null) => void;
  onNavigateToMarket?: () => void;
}

export function ProjectSelector({
  selectedProjectId,
  onSelectProject,
  onNavigateToMarket,
}: ProjectSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  // 获取渠道商已加入的项目
  const myProjects = getAgentApprovedProjects();
  
  // 获取当前选中的项目
  const selectedProject = selectedProjectId
    ? projectMarketData.find(p => p.id === selectedProjectId)
    : null;

  const handleSelect = (projectId: string | null) => {
    onSelectProject(projectId);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* 选择器按钮 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-11 px-3 rounded-xl bg-[#1a1a1a] border border-[#CCFF00]/20 hover:border-[#CCFF00]/40 transition-all flex items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <Store className="w-4 h-4 text-[#CCFF00] flex-shrink-0" />
          <div className="flex-1 min-w-0 text-left">
            {selectedProject ? (
              <>
                <div className="text-xs font-bold text-white truncate">
                  {selectedProject.name}
                </div>
                <div className="text-[9px] text-[#CCFF00]/60">
                  {selectedProject.productsCount}个商品
                </div>
              </>
            ) : (
              <div className="text-xs font-bold text-white">
                全部项目
              </div>
            )}
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#CCFF00] flex-shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* 下拉菜单 */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* 遮罩层 */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* 菜单内容 */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-[#CCFF00]/20 rounded-xl overflow-hidden shadow-xl z-50 max-h-[400px] overflow-y-auto no-scrollbar"
            >
              {/* 全部项目选项 */}
              <button
                onClick={() => handleSelect(null)}
                className={`w-full px-3 py-3 flex items-center justify-between gap-2 transition-all border-b border-[#CCFF00]/10 ${
                  selectedProjectId === null
                    ? 'bg-[#CCFF00]/10'
                    : 'hover:bg-[#2a2a2a]'
                }`}
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#CCFF00] to-[#99CC00] flex items-center justify-center flex-shrink-0">
                    <Store className="w-4 h-4 text-black" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="text-xs font-bold text-white">
                      全部项目
                    </div>
                    <div className="text-[9px] text-[#CCFF00]/60">
                      查看所有已加入项目的商品
                    </div>
                  </div>
                </div>
                {selectedProjectId === null && (
                  <Check className="w-4 h-4 text-[#CCFF00] flex-shrink-0" />
                )}
              </button>

              {/* 我的项目列表 */}
              {myProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleSelect(project.id)}
                  className={`w-full px-3 py-3 flex items-center justify-between gap-2 transition-all border-b border-[#CCFF00]/10 last:border-b-0 ${
                    selectedProjectId === project.id
                      ? 'bg-[#CCFF00]/10'
                      : 'hover:bg-[#2a2a2a]'
                  }`}
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-lg flex-shrink-0 border border-gray-600">
                      {project.supplierLogo}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="text-xs font-bold text-white truncate">
                        {project.name}
                      </div>
                      <div className="text-[9px] text-[#CCFF00]/60">
                        {project.productsCount}个商品 · {project.category}
                      </div>
                    </div>
                  </div>
                  {selectedProjectId === project.id && (
                    <Check className="w-4 h-4 text-[#CCFF00] flex-shrink-0" />
                  )}
                </button>
              ))}

              {/* 去项目市场 */}
              <button
                onClick={() => {
                  setIsOpen(false);
                  onNavigateToMarket?.();
                }}
                className="w-full px-3 py-3 flex items-center justify-center gap-2 bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] hover:from-[#2a2a2a] hover:to-[#3a3a3a] transition-all border-t border-[#CCFF00]/20"
              >
                <Plus className="w-4 h-4 text-[#CCFF00]" />
                <span className="text-xs font-bold text-[#CCFF00]">
                  去项目市场申请更多项目
                </span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
