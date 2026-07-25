import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Search,
  TrendingUp,
  Users,
  Package,
  CheckCircle2,
  Clock,
  Lock,
  ChevronRight,
  Sparkles,
  Store,
  Zap,
  Star,
  Shield,
  DollarSign,
  Trophy,
  Target,
  Briefcase
} from 'lucide-react';
import { 
  projectMarketData, 
  channelConfig, 
  getAgentProjectStatus,
  canApplyProject,
  type Project 
} from './projectData';

interface MiniProjectMarketProps {
  onBack?: () => void;
  onNavigate?: (page: string, params?: any) => void;
  agentLevel?: number; // Boss等级，默认3
}

export function MiniProjectMarket({ 
  onBack, 
  onNavigate,
  agentLevel = 3 // 当前Boss Lv3
}: MiniProjectMarketProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // 按状态分组项目
  const joinedProjects = projectMarketData.filter(p => p.status === 'joined');
  const availableProjects = projectMarketData.filter(p => p.status === 'available');
  const lockedProjects = projectMarketData.filter(p => p.status === 'locked');

  // 搜索过滤
  const filterBySearch = (projects: Project[]) => {
    if (!searchQuery) return projects;
    return projects.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.slogan.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  // 处理项目卡片点击
  const handleProjectClick = (project: Project) => {
    // 所有项目都可以进入详情页查看
    onNavigate?.('project_detail', { projectId: project.id });
  };

  // 项目卡片组件 - 简化版
  const ProjectCard = ({ project }: { project: Project }) => {
    const isJoined = project.status === 'joined';
    const isAvailable = project.status === 'available';
    const isLocked = project.status === 'locked';

    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        onClick={() => handleProjectClick(project)}
        className={`relative rounded-2xl overflow-hidden shadow-lg border-2 transition-all cursor-pointer group hover:shadow-2xl hover:scale-[1.02] h-48 ${
          isJoined 
            ? 'border-[#CCFF00]' 
            : isLocked
            ? 'border-gray-300 opacity-80'
            : 'border-gray-200 hover:border-[#CCFF00]/50'
        }`}
      >
        {/* 背景图片层 */}
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
            {/* 抽象背景效果 */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#CCFF00] rounded-full blur-[100px]"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500 rounded-full blur-[80px]"></div>
            </div>
            {/* 大Logo作为背景元素 */}
            <div className="absolute right-4 bottom-4 text-[120px] opacity-10 transform group-hover:scale-110 transition-transform duration-500">
              {project.supplierLogo}
            </div>
          </div>
          {/* 渐变遮罩 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30"></div>
        </div>

        {/* 状态标签 - 右上角 */}
        <div className="absolute top-3 right-3 z-10">
          {isJoined && (
            <span className="bg-[#CCFF00] text-black text-[9px] font-black px-2.5 py-1 rounded-full border border-[#CCFF00] flex items-center gap-1 shadow-lg">
              <CheckCircle2 className="w-3 h-3" />
              已加入
            </span>
          )}
          {isAvailable && (
            <span className="bg-[#CCFF00] text-black text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg animate-pulse">
              <Sparkles className="w-3 h-3" />
              可加入
            </span>
          )}
          {isLocked && (
            <span className="bg-gray-800/80 text-white text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
              <Lock className="w-3 h-3" />
              Lv{project.minLevel}解锁
            </span>
          )}
        </div>

        {/* 内容区域 */}
        <div className="absolute inset-0 p-4 flex flex-col justify-between z-10">
          {/* 顶部：项目名 */}
          <div className="flex items-start">
            <div className="flex-1 min-w-0">
              <h3 className="font-black text-lg text-white leading-tight mb-1 drop-shadow-lg">
                {project.name}
              </h3>
              <p className="text-[10px] text-white/80 font-medium line-clamp-1 drop-shadow">
                {project.slogan}
              </p>
            </div>
          </div>

          {/* 底部：关键数据 */}
          <div className="space-y-2">
            {/* 数据指标 */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white/20 backdrop-blur-md rounded-lg p-2 text-center border border-white/30">
                <div className="text-[9px] text-white/70 mb-0.5 font-medium">商品数</div>
                <div className="font-black text-sm text-white">{project.productsCount}</div>
              </div>
              <div className="bg-[#CCFF00]/30 backdrop-blur-md rounded-lg p-2 text-center border border-[#CCFF00]/40">
                <div className="text-[9px] text-white/80 mb-0.5 font-medium">利润率</div>
                <div className="font-black text-sm text-white">
                  {project.profitRange[0]}-{project.profitRange[1]}%
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-md rounded-lg p-2 text-center border border-white/30">
                <div className="text-[9px] text-white/70 mb-0.5 font-medium">代理数</div>
                <div className="font-black text-sm text-white">{project.joinedAgents}</div>
              </div>
            </div>

            {/* 类别标签 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[10px] text-white/80 font-medium bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-white/30">
                <span>{project.category}</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] font-black text-white/90 group-hover:text-[#CCFF00] transition-colors">
                查看详情
                <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>

        {/* Hover 效果 */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#CCFF00]/0 via-[#CCFF00]/10 to-[#CCFF00]/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
      </motion.div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-black border-b border-[#CCFF00]/20 sticky top-0 z-50 shadow-[0_0_20px_rgba(204,255,0,0.1)]">
        <div className="px-4 py-3">
          {/* 标题栏 */}
          <div className="flex items-center gap-3 mb-4">
            {onBack && (
              <button
                onClick={onBack}
                className="w-9 h-9 rounded-xl bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#CCFF00]/20 hover:border-[#CCFF00]/40 flex items-center justify-center text-[#CCFF00] transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="flex-1">
              <h1 className="font-black text-base text-white flex items-center gap-2">
                <Store className="w-5 h-5 text-[#CCFF00]" />
                项目市场
              </h1>
              <p className="text-[10px] text-[#CCFF00]/60 font-medium uppercase tracking-wider">
                Boss养成式多项目模式
              </p>
            </div>
            <div className="bg-[#CCFF00] text-black px-3 py-1.5 rounded-lg text-[10px] font-black">
              Boss Lv{agentLevel}
            </div>
          </div>

          {/* 搜索框 */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#CCFF00]/60" />
            <input
              type="text"
              placeholder="搜索项目名称或标语..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#1a1a1a] border border-[#CCFF00]/20 text-white placeholder:text-[#CCFF00]/40 text-sm focus:outline-none focus:border-[#CCFF00]/60 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* 已加入项目 */}
        {filterBySearch(joinedProjects).length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-5 bg-[#CCFF00] rounded-full"></div>
              <h2 className="font-black text-sm text-gray-900">✅ 已加入项目</h2>
              <span className="text-xs text-gray-500 font-bold">({filterBySearch(joinedProjects).length}个)</span>
            </div>
            <div className="space-y-3">
              {filterBySearch(joinedProjects).map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* 可加入项目 */}
        {filterBySearch(availableProjects).length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-5 bg-[#CCFF00] rounded-full"></div>
              <h2 className="font-black text-sm text-gray-900">🔓 可加入项目</h2>
              <span className="text-xs text-gray-500 font-bold">({filterBySearch(availableProjects).length}个)</span>
            </div>
            <div className="space-y-3">
              {filterBySearch(availableProjects).map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* 暂未解锁项目 */}
        {filterBySearch(lockedProjects).length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-5 bg-gray-300 rounded-full"></div>
              <h2 className="font-black text-sm text-gray-900">🔒 暂未解锁项目</h2>
              <span className="text-xs text-gray-500 font-bold">({filterBySearch(lockedProjects).length}个)</span>
            </div>
            <div className="space-y-3">
              {filterBySearch(lockedProjects).map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* 空状态 */}
        {filterBySearch([...joinedProjects, ...availableProjects, ...lockedProjects]).length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-400 text-sm">未找到相关项目</p>
          </div>
        )}

        {/* 底部间距 */}
        <div className="h-20"></div>
      </div>
    </div>
  );
}