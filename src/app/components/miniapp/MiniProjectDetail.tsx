import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Sparkles,
  Users,
  Package,
  TrendingUp,
  DollarSign,
  Trophy,
  Shield,
  Target,
  Zap,
  Star,
  ChevronRight,
  AlertCircle,
  Gift,
  Award,
  Briefcase
} from 'lucide-react';
import { projectMarketData, type Project } from './projectData';

interface MiniProjectDetailProps {
  projectId: string;
  onBack?: () => void;
  onApplySuccess?: () => void;
  agentLevel?: number;
}

export function MiniProjectDetail({
  projectId,
  onBack,
  onApplySuccess,
  agentLevel = 3
}: MiniProjectDetailProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'info'>('preview');
  const [isApplying, setIsApplying] = useState(false);

  // 获取项目数据
  const project = projectMarketData.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🤔</div>
          <p className="text-gray-500">项目不存在</p>
          <button
            onClick={onBack}
            className="mt-4 px-6 py-2 bg-black text-[#CCFF00] rounded-lg font-bold"
          >
            返回
          </button>
        </div>
      </div>
    );
  }

  const isJoined = project.status === 'joined';
  const isAvailable = project.status === 'available';
  const isLocked = project.status === 'locked';
  const canApply = isAvailable && agentLevel >= project.minLevel;

  // 处理申请加入
  const handleApply = () => {
    if (!canApply) {
      if (isLocked) {
        alert(`需要Boss Lv${project.minLevel}才能申请该项目`);
      } else if (isJoined) {
        alert('您已加入该项目');
      }
      return;
    }

    setIsApplying(true);
    // 模拟申请流程
    setTimeout(() => {
      setIsApplying(false);
      alert('申请成功！项目已加入');
      onApplySuccess?.();
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-black border-b border-[#CCFF00]/20 sticky top-0 z-50 shadow-[0_0_20px_rgba(204,255,0,0.1)]">
        <div className="px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-9 h-9 rounded-xl bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#CCFF00]/20 hover:border-[#CCFF00]/40 flex items-center justify-center text-[#CCFF00] transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1 min-w-0">
              <h1 className="font-black text-base text-white truncate">项目详情</h1>
              <p className="text-[10px] text-[#CCFF00]/60 font-medium uppercase tracking-wider">
                Project Details
              </p>
            </div>
            {/* 状态标签 */}
            {isJoined && (
              <span className="bg-[#CCFF00] text-black text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                已加入
              </span>
            )}
            {isAvailable && (
              <span className="bg-[#CCFF00] text-black text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 animate-pulse">
                <Sparkles className="w-3 h-3" />
                可加入
              </span>
            )}
            {isLocked && (
              <span className="bg-gray-600 text-white text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1">
                <Lock className="w-3 h-3" />
                已锁定
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 px-4 pt-3 sticky top-[65px] z-40">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex-1 pb-3 font-black text-sm transition-all relative ${
              activeTab === 'preview'
                ? 'text-black'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            📱 小程序预览
            {activeTab === 'preview' && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#CCFF00]"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab('info')}
            className={`flex-1 pb-3 font-black text-sm transition-all relative ${
              activeTab === 'info'
                ? 'text-black'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            📊 项目信息
            {activeTab === 'info' && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#CCFF00]"
              />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'preview' ? (
          <div className="p-4 space-y-4">
            {/* 项目卡片 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border-2 border-[#CCFF00]/30">
              <div className="flex items-start gap-3 mb-3">
                <div className="text-5xl">{project.supplierLogo}</div>
                <div className="flex-1">
                  <h2 className="font-black text-lg text-gray-900 mb-1">{project.name}</h2>
                  <p className="text-xs text-gray-500 font-bold">{project.slogan}</p>
                </div>
              </div>
              
              {/* 数据指标 */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-gray-50 rounded-xl p-2.5 text-center border border-gray-100">
                  <div className="text-[10px] text-gray-500 mb-1">商品数</div>
                  <div className="font-black text-base text-gray-900">{project.productsCount}</div>
                </div>
                <div className="bg-gradient-to-br from-[#CCFF00]/10 to-[#CCFF00]/5 rounded-xl p-2.5 text-center border border-[#CCFF00]/20">
                  <div className="text-[10px] text-gray-600 mb-1">利润率</div>
                  <div className="font-black text-base text-[#CCFF00]">
                    {project.profitRange[0]}-{project.profitRange[1]}%
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-2.5 text-center border border-gray-100">
                  <div className="text-[10px] text-gray-500 mb-1">代理数</div>
                  <div className="font-black text-base text-gray-900">{project.joinedAgents}</div>
                </div>
              </div>
            </div>

            {/* 小程序效果预览 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
              <h3 className="font-black text-sm text-gray-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                小程序效果预览
              </h3>
              <div className="aspect-[9/16] bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl border-2 border-gray-200 flex items-center justify-center relative overflow-hidden">
                {/* 模拟手机屏幕 */}
                <div className="absolute inset-4 bg-white rounded-lg shadow-inner">
                  <div className="h-full flex flex-col">
                    {/* 模拟状态栏 */}
                    <div className="h-8 bg-black flex items-center justify-between px-4">
                      <span className="text-white text-[10px]">9:41</span>
                      <div className="flex gap-1">
                        <div className="w-3 h-3 bg-white rounded-sm"></div>
                      </div>
                    </div>
                    {/* 模拟内容区 */}
                    <div className="flex-1 p-3 overflow-hidden">
                      <div className="text-center mb-3">
                        <div className="text-3xl mb-2">{project.supplierLogo}</div>
                        <div className="font-black text-xs text-gray-900">{project.name}</div>
                        <div className="text-[9px] text-gray-500 mt-1">{project.slogan}</div>
                      </div>
                      {/* 模拟商品列表 */}
                      <div className="space-y-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="flex gap-2 bg-gray-50 rounded p-2">
                            <div className="w-12 h-12 bg-gray-200 rounded"></div>
                            <div className="flex-1 space-y-1">
                              <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                              <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* 模拟底部导航 */}
                    <div className="h-12 bg-white border-t border-gray-100 flex items-center justify-around px-2">
                      {['🏠', '📦', '👤'].map((icon, i) => (
                        <div key={i} className="w-8 h-8 flex items-center justify-center text-lg">
                          {icon}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* 水印 */}
                <div className="absolute bottom-2 right-2 text-[8px] text-gray-400 bg-white/80 px-2 py-1 rounded">
                  效果预览
                </div>
              </div>
            </div>

            {/* 已加入项目的业绩数据 */}
            {isJoined && project.currentPerformance && (
              <div className="bg-gradient-to-br from-[#CCFF00]/10 to-transparent rounded-2xl p-4 border-2 border-[#CCFF00]/30">
                <div className="flex items-center gap-2 mb-3">
                  <Trophy className="w-4 h-4 text-[#CCFF00]" />
                  <h3 className="font-black text-sm text-gray-900">当前业绩</h3>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center mb-3">
                  <div>
                    <div className="text-[10px] text-gray-500 mb-1">销售额</div>
                    <div className="font-black text-lg text-gray-900">
                      ¥{(project.currentPerformance.sales / 1000).toFixed(1)}k
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 mb-1">订单数</div>
                    <div className="font-black text-lg text-gray-900">
                      {project.currentPerformance.orders}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 mb-1">利润</div>
                    <div className="font-black text-lg text-[#CCFF00]">
                      ¥{(project.currentPerformance.profit / 1000).toFixed(1)}k
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#CCFF00]/20">
                  <span className="text-xs text-gray-600 font-medium">当前等级</span>
                  <span className="bg-black text-[#CCFF00] px-3 py-1 rounded-lg text-xs font-black">
                    {project.currentPerformance.currentLevel}
                  </span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {/* 项目介绍 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
              <h3 className="font-black text-sm text-gray-900 mb-2 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#CCFF00]" />
                项目介绍
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{project.description}</p>
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Package className="w-3.5 h-3.5" />
                  <span className="font-medium">{project.category}</span>
                </div>
              </div>
            </div>

            {/* 加入条件 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
              <h3 className="font-black text-sm text-gray-900 mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#CCFF00]" />
                加入条件
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <span className="text-xs text-gray-600">Boss等级要求</span>
                  <span className={`text-xs font-black px-2 py-1 rounded ${
                    agentLevel >= project.minLevel
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    Lv{project.minLevel} {agentLevel >= project.minLevel ? '✓' : '✗'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <span className="text-xs text-gray-600">保证金</span>
                  <span className="text-xs font-black text-blue-700">
                    {project.deposit === 0 ? '零门槛' : `¥${project.deposit}`}
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <span className="text-xs text-gray-600">认证要求</span>
                  <span className="text-xs font-black text-purple-700">
                    {project.certification === 'personal' ? '个人实名' : '企业认证'}
                  </span>
                </div>
              </div>
            </div>

            {/* 代理体系 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
              <h3 className="font-black text-sm text-gray-900 mb-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#CCFF00]" />
                代理体系（{project.agentLevels.length}级）
              </h3>
              <div className="space-y-2">
                {project.agentLevels.map((level, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-transparent rounded-lg border border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#CCFF00]/20 border border-[#CCFF00]/40 flex items-center justify-center font-black text-xs text-gray-900">
                        {idx + 1}
                      </div>
                      <div>
                        <div className="font-black text-xs text-gray-900">{level.name}</div>
                        <div className="text-[9px] text-gray-500">自购佣金</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-black text-sm text-[#CCFF00]">{level.selfCommission}%</div>
                      {level.teamCommission > 0 && (
                        <div className="text-[9px] text-gray-500">+{level.teamCommission}%团队</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 项目特色标签 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
              <h3 className="font-black text-sm text-gray-900 mb-3 flex items-center gap-2">
                <Star className="w-4 h-4 text-[#CCFF00]" />
                项目特色
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span 
                    key={idx}
                    className="text-[10px] bg-black text-[#CCFF00] px-3 py-1.5 rounded-lg font-bold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 底部间距 */}
        <div className="h-24"></div>
      </div>

      {/* 底部固定操作栏 */}
      <div className="bg-white border-t border-gray-200 p-4 sticky bottom-0 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        {isJoined ? (
          <button
            onClick={onBack}
            className="w-full h-12 bg-black text-[#CCFF00] rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition-all"
          >
            <CheckCircle2 className="w-4 h-4" />
            已加入项目 · 返回
          </button>
        ) : isLocked ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-amber-600 bg-amber-50 p-2 rounded-lg">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>需要Boss Lv{project.minLevel}才能申请该项目</span>
            </div>
            <button
              disabled
              className="w-full h-12 bg-gray-200 text-gray-400 rounded-xl font-black text-sm flex items-center justify-center gap-2 cursor-not-allowed"
            >
              <Lock className="w-4 h-4" />
              暂未解锁
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {!canApply && (
              <div className="flex items-center gap-2 text-xs text-amber-600 bg-amber-50 p-2 rounded-lg">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>您的等级未达到要求（需Lv{project.minLevel}）</span>
              </div>
            )}
            <button
              onClick={handleApply}
              disabled={!canApply || isApplying}
              className={`w-full h-12 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all ${
                canApply && !isApplying
                  ? 'bg-[#CCFF00] text-black hover:bg-[#b8e600] shadow-lg shadow-[#CCFF00]/20'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isApplying ? (
                <>
                  <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                  申请中...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  立即申请加入
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
