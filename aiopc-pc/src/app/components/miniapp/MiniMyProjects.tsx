import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Package,
  TrendingUp,
  Settings,
  ChevronRight,
  Zap,
  CheckCircle2,
  Clock,
  Store,
  Calendar,
  BarChart3
} from 'lucide-react';
import {
  projectMarketData,
  agentProjectsData,
  channelConfig,
  type Project,
  type AgentProject
} from './projectData';

interface MiniMyProjectsProps {
  onBack: () => void;
  onNavigate?: (page: string, params?: any) => void;
}

export function MiniMyProjects({ onBack, onNavigate }: MiniMyProjectsProps) {
  const [activeTab, setActiveTab] = useState<'approved' | 'pending'>('approved');

  // 获取项目详情
  const getProjectDetails = (agentProject: AgentProject): Project | undefined => {
    return projectMarketData.find(p => p.id === agentProject.projectId);
  };

  // 已加入的项目
  const approvedProjects = agentProjectsData
    .filter(ap => ap.status === 'approved')
    .map(ap => ({
      agentProject: ap,
      project: getProjectDetails(ap)
    }))
    .filter(item => item.project !== undefined);

  // 审核中的项目
  const pendingProjects = agentProjectsData
    .filter(ap => ap.status === 'pending')
    .map(ap => ({
      agentProject: ap,
      project: getProjectDetails(ap)
    }))
    .filter(item => item.project !== undefined);

  // 设置渠道
  const handleSetupChannels = (projectId: string) => {
    onNavigate?.('setup_channels', { projectId });
  };

  // 去选品
  const handleGoSelect = (projectId: string) => {
    onNavigate?.('s2b2c_purchase', { projectId });
  };

  // 查看数据
  const handleViewStats = (projectId: string) => {
    onNavigate?.('project_stats', { projectId });
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-black border-b border-[#CCFF00]/20 sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-9 h-9 rounded-xl bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#CCFF00]/20 hover:border-[#CCFF00]/40 flex items-center justify-center text-[#CCFF00] transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="font-black text-base text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#CCFF00]" />
                我的项目
              </h1>
              <p className="text-[10px] text-[#CCFF00]/60 font-medium uppercase tracking-wider">
                My Projects
              </p>
            </div>
            <button
              onClick={() => onNavigate?.('project_market')}
              className="px-3 py-1.5 rounded-lg bg-[#CCFF00] text-black text-[10px] font-bold hover:bg-[#CCFF00]/90 transition-all"
            >
              + 申请项目
            </button>
          </div>
        </div>

        {/* Tab切换 */}
        <div className="px-4 pb-3">
          <div className="bg-[#1a1a1a] rounded-xl p-1 inline-flex border border-[#2a2a2a]">
            <button
              onClick={() => setActiveTab('approved')}
              className={`relative px-4 py-2 rounded-lg font-black text-xs uppercase tracking-wider transition-all ${
                activeTab === 'approved'
                  ? 'text-black'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {activeTab === 'approved' && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-[#CCFF00] rounded-lg"
                  transition={{ type: 'spring', duration: 0.5 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                已加入 ({approvedProjects.length})
              </span>
            </button>

            <button
              onClick={() => setActiveTab('pending')}
              className={`relative px-4 py-2 rounded-lg font-black text-xs uppercase tracking-wider transition-all ${
                activeTab === 'pending'
                  ? 'text-black'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {activeTab === 'pending' && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-[#CCFF00] rounded-lg"
                  transition={{ type: 'spring', duration: 0.5 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                审核中 ({pendingProjects.length})
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 no-scrollbar">
        {activeTab === 'approved' ? (
          <>
            {/* 统计卡片 */}
            <div className="bg-gradient-to-br from-black to-gray-900 rounded-xl p-4 border border-[#CCFF00]/20">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[#CCFF00] flex items-center justify-center">
                  <BarChart3 className="w-4 h-4 text-black" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">项目总览</h3>
                  <p className="text-[9px] text-[#CCFF00]/60 font-medium">PROJECT OVERVIEW</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="text-xl font-black text-[#CCFF00] mb-0.5">
                    {approvedProjects.length}
                  </div>
                  <div className="text-[9px] text-white/60 font-medium">已加入项目</div>
                </div>
                <div className="text-center border-x border-[#CCFF00]/10">
                  <div className="text-xl font-black text-[#CCFF00] mb-0.5">
                    {approvedProjects.reduce((sum, item) => sum + (item.agentProject.selectedCount || 0), 0)}
                  </div>
                  <div className="text-[9px] text-white/60 font-medium">已选商品</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-black text-[#CCFF00] mb-0.5">
                    {approvedProjects.reduce((sum, item) => sum + (item.project?.productsCount || 0), 0)}
                  </div>
                  <div className="text-[9px] text-white/60 font-medium">可选商品</div>
                </div>
              </div>
            </div>

            {/* 已加入的项目列表 */}
            {approvedProjects.map(({ agentProject, project }, index) => {
              if (!project) return null;
              
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm"
                >
                  <div className="p-4">
                    {/* 项目头部 */}
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center text-2xl border border-gray-200 flex-shrink-0">
                        {project.supplierLogo}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-black text-sm text-black mb-1 leading-tight">
                          {project.name}
                        </h3>
                        <p className="text-[10px] text-gray-500 font-medium mb-2">
                          {project.supplier} · {project.category}
                        </p>

                        <div className="flex items-center gap-1 text-[9px] text-gray-400">
                          <Calendar className="w-2.5 h-2.5" />
                          加入时间: {agentProject.joinDate}
                        </div>
                      </div>
                    </div>

                    {/* 我擅长的渠道 */}
                    {agentProject.myChannels && agentProject.myChannels.length > 0 && (
                      <div className="bg-gray-50 rounded-lg p-2.5 border border-gray-100 mb-3">
                        <div className="flex items-center gap-1 mb-1.5">
                          <Store className="w-2.5 h-2.5 text-gray-400" />
                          <span className="text-[9px] font-bold text-gray-500 uppercase">我擅长的渠道</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {agentProject.myChannels.map(channelId => {
                            const channel = channelConfig[channelId];
                            if (!channel) return null;
                            return (
                              <div
                                key={channelId}
                                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-gray-200"
                              >
                                <div
                                  className="w-4 h-4 rounded flex items-center justify-center text-white text-[8px] font-bold"
                                  style={{ backgroundColor: channel.brandColor }}
                                >
                                  {channel.shortName}
                                </div>
                                <span className="text-[10px] font-bold text-gray-700">
                                  {channel.name}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* 统计数据 */}
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <div className="bg-gradient-to-br from-blue-50 to-transparent rounded-lg p-2 border border-blue-100">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Package className="w-2.5 h-2.5 text-blue-500" />
                          <span className="text-[9px] text-gray-500 font-medium">已选商品</span>
                        </div>
                        <span className="text-[13px] font-black text-blue-600">
                          {agentProject.selectedCount}
                        </span>
                      </div>

                      <div className="bg-gradient-to-br from-green-50 to-transparent rounded-lg p-2 border border-green-100">
                        <div className="flex items-center gap-1 mb-0.5">
                          <TrendingUp className="w-2.5 h-2.5 text-green-500" />
                          <span className="text-[9px] text-gray-500 font-medium">利润率</span>
                        </div>
                        <span className="text-[13px] font-black text-green-600">
                          {project.profitRange[0]}-{project.profitRange[1]}%
                        </span>
                      </div>

                      <div className="bg-gradient-to-br from-purple-50 to-transparent rounded-lg p-2 border border-purple-100">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Package className="w-2.5 h-2.5 text-purple-500" />
                          <span className="text-[9px] text-gray-500 font-medium">商品池</span>
                        </div>
                        <span className="text-[13px] font-black text-purple-600">
                          {project.productsCount}
                        </span>
                      </div>
                    </div>

                    {/* 操作按钮 */}
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => handleSetupChannels(project.id)}
                        className="h-9 rounded-lg bg-white border border-gray-200 text-gray-700 text-[10px] font-bold hover:border-black hover:text-black transition-all flex items-center justify-center gap-1"
                      >
                        <Settings className="w-3 h-3" />
                        设置
                      </button>

                      <button
                        onClick={() => handleViewStats(project.id)}
                        className="h-9 rounded-lg bg-white border border-gray-200 text-gray-700 text-[10px] font-bold hover:border-black hover:text-black transition-all flex items-center justify-center gap-1"
                      >
                        <BarChart3 className="w-3 h-3" />
                        数据
                      </button>

                      <button
                        onClick={() => handleGoSelect(project.id)}
                        className="h-9 rounded-lg bg-black text-[#CCFF00] text-[10px] font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-1"
                      >
                        <Zap className="w-3 h-3" />
                        去选品
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {approvedProjects.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gray-100 flex items-center justify-center">
                  <Package className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-sm font-bold text-gray-400 mb-3">还没有加入任何项目</p>
                <button
                  onClick={() => onNavigate?.('project_market')}
                  className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-xs font-bold hover:bg-gray-800 transition-all"
                >
                  去项目市场看看
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            {/* 审核中的项目 */}
            {pendingProjects.map(({ agentProject, project }, index) => {
              if (!project) return null;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl overflow-hidden border border-orange-200 shadow-sm"
                >
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center text-2xl border border-orange-200 flex-shrink-0">
                        {project.supplierLogo}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-black text-sm text-black leading-tight">
                            {project.name}
                          </h3>
                          <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-orange-50 border border-orange-200 flex-shrink-0">
                            <Clock className="w-2.5 h-2.5 text-orange-600" />
                            <span className="text-[9px] font-bold text-orange-600">审核中</span>
                          </div>
                        </div>

                        <p className="text-[10px] text-gray-500 font-medium mb-2">
                          {project.supplier} · {project.category}
                        </p>

                        <div className="flex items-center gap-1 text-[9px] text-gray-400 mb-3">
                          <Calendar className="w-2.5 h-2.5" />
                          申请时间: {agentProject.joinDate}
                        </div>

                        <div className="bg-orange-50 rounded-lg p-2 border border-orange-100">
                          <p className="text-[10px] text-orange-600 font-medium">
                            ⏰ 项目申请正在审核中，预计1-3个工作日内完成审核
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {pendingProjects.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gray-100 flex items-center justify-center">
                  <Clock className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-sm font-bold text-gray-400">暂无审核中的项目</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
