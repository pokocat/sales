import React, { useState } from 'react';
import {
  AlertCircle,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Link2,
  Lock,
  MoreHorizontal,
  Package,
  QrCode,
  Rocket,
  Search,
  Share2,
  Shield,
  ShoppingCart,
  Target,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import { BOSS_LEVELS, bossState, channelConfig, getApplicationStatus, isProjectLocked, projectMarketData, submitApplication, type Project } from './projectData';

interface MiniProjectDetailProps {
  projectId: string;
  onBack?: () => void;
  onApplySuccess?: () => void;
  onNavigate?: (page: string) => void;
  agentLevel?: number;
}

export function MiniProjectDetail({
  projectId,
  onBack,
  onApplySuccess,
  onNavigate,
  agentLevel = 3,
}: MiniProjectDetailProps) {
  const [showApplyReview, setShowApplyReview] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'detail'>('detail');
  const project = projectMarketData.find((item) => item.id === projectId);

  if (!project) {
    return (
      <div className="flex h-full items-center justify-center bg-[#F5F7F9] px-5">
        <div className="rounded-[22px] border border-slate-200 bg-white p-6 text-center shadow-sm">
          <p className="text-[15px] font-black text-slate-800">项目不存在</p>
          <button type="button" onClick={onBack} className="mt-4 rounded-xl bg-black px-4 py-2.5 text-[11px] font-black text-[#CCFF00]">返回项目市场</button>
        </div>
      </div>
    );
  }

  const isJoined = project.status === 'joined';
  const isLocked = isProjectLocked(project, agentLevel);
  const isPendingApplication = !isJoined && getApplicationStatus(project.id) === 'pending';
  // 一步式授权申请：申请经销权/开店权/小程序开通权，账号验证并入授权审核
  const canApply = project.status === 'available' && agentLevel >= project.minLevel;
  const performance = project.currentPerformance;
  const applyLabel = project.ownership === 'official'
    ? '申请推广关系'
    : project.authorizationType === 'agency' ? '申请经销权' : project.authorizationType === 'store' ? '申请开店权' : '申请开通小程序';

  const handleApply = () => {
    if (!canApply) return;
    setShowApplyReview(true);
  };

  // 底部申请按钮可点击条件：等级达标即可一步申请授权
  const applyDisabled = !canApply;

  return (
    <div className="min-h-full bg-[#F5F7F9] pb-24">
      <div className="mx-4 mt-4 grid grid-cols-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
        <button type="button" onClick={() => setActiveTab('detail')} className={['h-10 rounded-xl text-[12px] font-black', activeTab === 'detail' ? 'bg-black text-[#CCFF00]' : 'text-slate-400'].join(' ')}>项目介绍</button>
        <button type="button" onClick={() => setActiveTab('preview')} className={['h-10 rounded-xl text-[12px] font-black', activeTab === 'preview' ? 'bg-black text-[#CCFF00]' : 'text-slate-400'].join(' ')}>小程序预览</button>
      </div>
      {activeTab === 'preview' ? (
        <MiniAppPreview project={project} />
      ) : isJoined && performance ? (
        <JoinedProjectView project={project} onNavigate={onNavigate} />
      ) : (
        <DiscoveryProjectView project={project} agentLevel={agentLevel} isPending={isPendingApplication} onNavigate={onNavigate} />
      )}

      {!isJoined && (
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white p-3 shadow-[0_-5px_18px_rgba(15,23,42,0.06)]">
          {isLocked ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                当前 Boss Lv{agentLevel} · 还差 {formatAmount(Math.max(0, (BOSS_LEVELS.find((item) => item.level === project.minLevel)?.threshold ?? 12000) - bossState.growth))} 成长值升至 Lv{project.minLevel} 解锁
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => onNavigate?.('task')} className="flex h-11 items-center justify-center gap-2 rounded-xl border border-black bg-white text-[12px] font-black text-black active:bg-slate-50">
                  <TrendingUp className="h-4 w-4" />
                  查看升级路径
                </button>
                <button type="button" disabled className="flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-200 text-[12px] font-black text-slate-400">
                  <Lock className="h-4 w-4" />
                  暂未解锁
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleApply}
              disabled={applyDisabled || isPendingApplication}
              className={['flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[12px] font-black transition-colors', !applyDisabled && !isPendingApplication ? 'bg-black text-[#CCFF00]' : 'bg-slate-200 text-slate-400'].join(' ')}
            >
              {isPendingApplication ? <Clock className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
              {isPendingApplication ? '授权审核中' : applyLabel}
            </button>
          )}
        </div>
      )}
      {showApplyReview && (
        <ApplyFlowModal
          project={project}
          onClose={() => setShowApplyReview(false)}
          onSubmitted={() => {
            setShowApplyReview(false);
            onApplySuccess?.();
          }}
        />
      )}
    </div>
  );
}

// 授权申请弹窗：发现项目卡与详情页共用（选档 + 费用明细 + 支付，提交后进入审核）
export function ApplyFlowModal({ project, onClose, onSubmitted }: { project: Project; onClose: () => void; onSubmitted?: () => void }) {
  const [selectedTierLevel, setSelectedTierLevel] = useState(1);
  const [isApplying, setIsApplying] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  // 需授权项目：申请时选择渠道商档位并支付（授权费 + 保证金）
  const isGatedTier = project.agentGate === 'authorized' && project.ownership === 'self';
  const selectedTier = isGatedTier ? project.agentLevels.find((tier) => tier.level === selectedTierLevel) ?? project.agentLevels[0] : undefined;
  const totalPay = selectedTier ? (selectedTier.authFee ?? 0) + project.deposit : 0;

  const confirmApply = () => {
    setIsApplying(true);
    submitApplication(
      project,
      selectedTier ? { name: 'L' + selectedTier.level + ' ' + selectedTier.name, authFee: selectedTier.authFee ?? 0 } : undefined,
    );
    window.setTimeout(() => {
      setIsApplying(false);
      setSubmitted(true);
      window.setTimeout(() => onSubmitted?.(), 1400);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-end bg-black/35 px-3 pb-3">
      {submitted ? (
        <div className="w-full rounded-[24px] bg-white p-5 text-center shadow-2xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E7FFC3]">
            <CheckCircle2 className="h-6 w-6 text-[#4C7200]" />
          </div>
          <h3 className="mt-3 text-[16px] font-black text-slate-900">申请已提交</h3>
          <p className="mt-1 text-[11px] font-bold text-slate-500">等待上游审核，通过后进入配置上线</p>
          <p className="mt-2 text-[10px] font-bold text-slate-400">可在「申请记录」查看审核进度</p>
        </div>
      ) : (
        <div className="max-h-[86vh] w-full overflow-y-auto rounded-[24px] bg-white p-4 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div><p className="text-[10px] font-bold text-slate-400">确认项目申请</p><h3 className="mt-1 text-[17px] font-black text-slate-900">{project.name}</h3></div>
            <button type="button" onClick={onClose} className="rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-black text-slate-500">取消</button>
          </div>
          {isGatedTier && selectedTier ? (
            <>
              {/* 档位选择：不同档位对应不同佣金、首批进货与授权费 */}
              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-black text-slate-900">选择授权档位</p>
                  <p className="text-[9px] font-bold text-slate-400">档位越高 · 佣金越高</p>
                </div>
                <div className="mt-2 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {project.agentLevels.map((tier) => {
                    const active = tier.level === selectedTierLevel;
                    const qty = tier.firstPurchaseQty ?? project.firstPurchaseRequirement?.quantity ?? 0;
                    return (
                      <button
                        key={tier.level}
                        type="button"
                        onClick={() => setSelectedTierLevel(tier.level)}
                        className={['w-[108px] shrink-0 rounded-2xl border p-2.5 text-left transition-all active:scale-[0.97]', active ? 'border-black bg-black shadow-[0_3px_0_#000]' : 'border-slate-200 bg-white'].join(' ')}
                      >
                        <p className={['text-[11px] font-black', active ? 'text-[#CCFF00]' : 'text-slate-900'].join(' ')}>L{tier.level} {tier.name}</p>
                        <p className={['mt-1 text-[9px] font-bold leading-3.5', active ? 'text-white/70' : 'text-slate-500'].join(' ')}>自购 {tier.selfCommission}%{tier.teamCommission > 0 ? ' · 团队 ' + tier.teamCommission + '%' : ''}</p>
                        <p className={['mt-1 text-[9px] font-bold leading-3.5', active ? 'text-white/70' : 'text-slate-500'].join(' ')}>首批 {qty} 件</p>
                        <p className={['mt-1.5 text-[10px] font-black', active ? 'text-[#CCFF00]' : 'text-slate-900'].join(' ')}>{tier.authFee ? '授权费 ¥' + formatAmount(tier.authFee) : '免授权费'}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
              {/* 费用明细 */}
              <div className="mt-3 space-y-2 rounded-2xl bg-[#F8FAFC] p-3">
                <ReviewRow label="申请权限" value={project.authorizationLabel} />
                <ReviewRow label="授权费（一次性）" value={selectedTier.authFee ? '¥' + formatAmount(selectedTier.authFee) : '免费'} />
                <ReviewRow label="首批进货" value={(selectedTier.firstPurchaseQty ?? project.firstPurchaseRequirement?.quantity ?? 0) + ' 件 · 授权后采购下单'} />
                <ReviewRow label="保证金" value={project.deposit > 0 ? '¥' + formatAmount(project.deposit) + ' · 可退' : '零保证金'} />
                {project.creditReward ? <ReviewRow label="授权奖励" value={'送 ' + formatAmount(project.creditReward) + ' 积分'} /> : null}
                <ReviewRow label="身份认证" value={project.certification === 'personal' ? '个人实名' : '企业认证'} />
                <ReviewRow label="绑定账号" value={project.accountAuthorization?.label ?? '无需额外账号'} />
              </div>
              {/* 支付合计 */}
              <div className="mt-3 flex items-center justify-between rounded-2xl border border-black px-3.5 py-2.5">
                <p className="text-[11px] font-black text-slate-700">支付合计（授权费 + 保证金）</p>
                <p className="text-[15px] font-black text-black">¥{formatAmount(totalPay)}</p>
              </div>
              <button type="button" onClick={confirmApply} disabled={isApplying} className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">
                {isApplying ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#CCFF00] border-t-transparent" /> : <Wallet className="h-4 w-4" />}
                {isApplying ? '提交申请中…' : totalPay > 0 ? '确认支付 ¥' + formatAmount(totalPay) + ' 并提交申请' : '确认并提交申请'}
              </button>
            </>
          ) : (
            <>
              <div className="mt-4 space-y-2 rounded-2xl bg-[#F8FAFC] p-3">
                <ReviewRow label="申请权限" value={project.ownership === 'official' ? '官方小程序推广关系' : project.authorizationLabel} />
                <ReviewRow label="开通方式" value={project.ownership === 'official' ? '绑定推广 ID · 无系统费' : project.firstPurchaseRequirement ? '首批进货 ' + project.firstPurchaseRequirement.quantity + ' ' + project.firstPurchaseRequirement.unit + ' · 送 ' + formatAmount(project.creditReward ?? 0) + ' 积分抵扣' : '系统费 ¥' + formatAmount(project.openFee ?? 0) + '/年'} />
                <ReviewRow label="身份认证" value={project.certification === 'personal' ? '个人实名' : '企业认证'} />
                <ReviewRow label="绑定账号" value={project.accountAuthorization?.label ?? '无需额外账号'} />
                <ReviewRow label="首批进货" value={project.firstPurchaseRequirement ? project.firstPurchaseRequirement.quantity + ' ' + project.firstPurchaseRequirement.unit + ' 起' : '无进货要求'} />
                <ReviewRow label="保证金" value={project.deposit > 0 ? '¥' + formatAmount(project.deposit) : '零保证金'} />
              </div>
              <button type="button" onClick={confirmApply} disabled={isApplying} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">
                {isApplying ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#CCFF00] border-t-transparent" /> : <CheckCircle2 className="h-4 w-4" />}
                {isApplying ? '提交申请中…' : '确认并提交申请'}
              </button>
            </>
          )}
          <p className="mt-3 text-center text-[10px] font-bold text-slate-400">{project.ownership === 'official' ? '授权通过后绑定推广关系，通过官方小程序收单' : '授权通过后项目进入「我的项目」，完成配置上线即可经营'}</p>
        </div>
      )}
    </div>
  );
}

function JoinedProjectView({ project, onNavigate }: { project: Project; onNavigate?: (page: string) => void }) {
  const [showInfo, setShowInfo] = useState(false);
  const [shareMode, setShareMode] = useState<'fans' | 'agent' | null>(null);
  const [miniAppOpen, setMiniAppOpen] = useState(false);
  const performance = project.currentPerformance!;
  const brand = getProjectMiniAppBrand(project);
  // 我的档位：由当前等级名匹配渠道体系，展示佣金与下一档门槛
  const myTier = project.agentLevels.find((tier) => tier.name === performance.currentLevel);
  const nextTier = myTier ? project.agentLevels.find((tier) => tier.level === myTier.level + 1) : undefined;
  const opsLinks = [
    { label: '进货采购', page: 's2b2c_purchase' },
    { label: '订单中心', page: 'order_management' },
    { label: '账款结算', page: 'supply_settlement' },
    { label: '数据分析', page: 'data_analysis' },
  ];

  return (
    <main className="px-4 pt-4">
      {/* 项目数据黑卡：经营数据 + 我的档位 */}
      <section className="overflow-hidden rounded-[22px] bg-black p-4 shadow-[0_10px_22px_rgba(15,23,42,0.18)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold text-white/50">正在经营</p>
            <h2 className="mt-1 text-[19px] font-black text-white">{project.name}</h2>
            <p className="mt-1 text-[11px] font-bold text-white/60">{performance.currentLevel} · {project.category}</p>
          </div>
          <span className="rounded-xl bg-[#CCFF00] px-2.5 py-1.5 text-[10px] font-black text-black">{performance.currentLevel === '新开通' ? '新开通' : '经营中'}</span>
        </div>
        <div className="mt-4 grid grid-cols-3 divide-x divide-white/10">
          <DarkMetric label="本期成交" value={'¥' + formatAmount(performance.sales)} />
          <DarkMetric label="订单数" value={performance.orders + '单'} />
          <DarkMetric label="已获利润" value={'¥' + formatAmount(performance.profit)} accent />
        </div>
        {myTier && (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-white/10 px-3 py-2">
            <p className="min-w-0 truncate text-[10px] font-bold text-white/70">
              我的档位 <span className="font-black text-[#CCFF00]">L{myTier.level} {myTier.name}</span> · 自购 {myTier.selfCommission}%{myTier.teamCommission > 0 ? ' / 团队 ' + myTier.teamCommission + '%' : ''}
            </p>
            {nextTier && <p className="shrink-0 text-[9px] font-bold text-white/40">{nextTier.firstPurchaseQty ? '距 L' + nextTier.level + ' 首批 ' + formatAmount(nextTier.firstPurchaseQty) + ' 件' : '下一档 L' + nextTier.level + ' ' + nextTier.name}</p>}
          </div>
        )}
      </section>

      {/* 推广分享：项目维度的日常核心动作 */}
      <section className="mt-4 rounded-[22px] border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-black text-slate-800">推广分享</p>
          <span className="text-[9px] font-bold text-slate-400">日常动作 · 分享即推广</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => setShareMode('fans')} className="rounded-2xl bg-black p-3 text-left shadow-[0_2px_0_#000] transition-transform active:scale-[0.98]">
            <Share2 className="h-4 w-4 text-[#CCFF00]" />
            <p className="mt-2.5 text-[12px] font-black text-white">分享给粉丝</p>
            <p className="mt-0.5 text-[9px] font-bold text-white/50">小程序码 · 粉丝下单收单</p>
          </button>
          <button type="button" onClick={() => setShareMode('agent')} className="rounded-2xl border border-slate-200 bg-white p-3 text-left transition-transform active:scale-[0.98]">
            <UserPlus className="h-4 w-4 text-[#4C7200]" />
            <p className="mt-2.5 text-[12px] font-black text-slate-800">邀请渠道商</p>
            <p className="mt-0.5 text-[9px] font-bold text-slate-400">绑定我的团队 · 享团队佣金</p>
          </button>
        </div>
      </section>

      {/* 项目小程序入口：收单载体 */}
      <section className="mt-4 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 p-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-[16px]" style={{ backgroundColor: brand.color + '22' }}>🛍️</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-black text-slate-900">{brand.name}</p>
            <p className="mt-0.5 text-[9px] font-bold text-slate-400">项目小程序 · 收单载体 · 订单在此结算</p>
          </div>
          <button type="button" onClick={() => setMiniAppOpen(true)} className="shrink-0 rounded-xl bg-black px-3.5 py-2.5 text-[11px] font-black text-[#CCFF00] shadow-[0_2px_0_#000] active:scale-[0.97]">打开小程序</button>
        </div>
      </section>

      {performance.currentLevel === '新开通' && (
        <section className="mt-4 rounded-[22px] border border-[#CCFF00] bg-[#F8FFEA] p-3.5 shadow-sm">
          <div className="flex items-center gap-2">
            <Rocket className="h-4 w-4 shrink-0 text-[#4C7200]" />
            <p className="flex-1 text-[13px] font-black text-slate-800">配置上线引导</p>
            <span className="rounded-md bg-[#E7FFC3] px-1.5 py-0.5 text-[9px] font-black text-[#4C7200]">授权已开通 · 待配置上线</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <GuideStep order="1" title="去选品" note="进入货盘选品" onClick={() => onNavigate?.('s2b2c_purchase')} />
            <GuideStep order="2" title="绑渠道" note="绑定收单渠道" onClick={() => onNavigate?.('channel_stores')} />
            <GuideStep order="3" title="上架开单" note="发布商品开始经营" onClick={() => onNavigate?.('platform_supply')} />
          </div>
          <button type="button" onClick={() => onNavigate?.('s2b2c_purchase')} className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">
            <ShoppingCart className="h-4 w-4" />
            去配置上线
          </button>
        </section>
      )}

      {/* 统一管理：平台后台统一处理，弱化为一行入口 */}
      <section className="mt-4 rounded-[22px] border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-black text-slate-800">统一管理</p>
          <p className="text-[9px] font-bold text-slate-400">进货 · 订单 · 结算 · 数据均在平台后台统一处理</p>
        </div>
        <div className="mt-2.5 grid grid-cols-4 gap-2">
          {opsLinks.map((link) => (
            <button key={link.page} type="button" onClick={() => onNavigate?.(link.page)} className="rounded-xl border border-slate-100 bg-[#F8FAFC] py-2.5 text-center transition-colors active:bg-slate-100">
              <p className="text-[10px] font-black text-slate-700">{link.label}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-[22px] border border-slate-200 bg-white p-3.5 shadow-sm">
        <button type="button" onClick={() => setShowInfo(true)} className="flex w-full items-center justify-between gap-3 text-left active:opacity-70">
          <div className="min-w-0">
            <p className="text-[13px] font-black text-slate-800">项目说明</p>
            <p className="mt-1 line-clamp-1 text-[11px] font-medium leading-5 text-slate-500">{project.description}</p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
        </button>
      </section>

      {miniAppOpen && <ProjectMiniProgram project={project} brand={brand} onClose={() => setMiniAppOpen(false)} />}
      {shareMode && <ShareModal project={project} mode={shareMode} onClose={() => setShareMode(null)} />}

      {showInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-6" onClick={() => setShowInfo(false)}>
          <div className="w-full max-w-[320px] rounded-[22px] bg-white p-4 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold text-slate-400">项目说明</p>
                <h3 className="mt-1 text-[16px] font-black text-slate-900">{project.name}</h3>
              </div>
              <button type="button" onClick={() => setShowInfo(false)} className="rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-black text-slate-500">关闭</button>
            </div>
            <p className="mt-3 text-[12px] font-medium leading-6 text-slate-600">{project.description}</p>
            <div className="mt-3 space-y-2 rounded-2xl bg-[#F8FAFC] p-3">
              <ReviewRow label="项目类目" value={project.category} />
              <ReviewRow label="供货方" value={project.supplier} />
              <ReviewRow label="合作模式" value="项目小程序 · 货架佣金" />
              <ReviewRow label="保证金" value={project.deposit > 0 ? '¥' + formatAmount(project.deposit) + (project.depositRefundable ? ' · 可退' : '') : '零保证金'} />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => <span key={tag} className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-500">{tag}</span>)}
            </div>
            <button type="button" onClick={() => setShowInfo(false)} className="mt-4 flex h-11 w-full items-center justify-center rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">知道了</button>
          </div>
        </div>
      )}
    </main>
  );
}

// 推广分享弹窗：粉丝版（小程序码收单）与渠道商版（邀请链接绑定团队）；列表卡片也可直接唤起
// 分享弹窗内模拟的最近联系人（微信好友分享目标）
const SHARE_CONTACTS = [
  { name: '婷姐 · 母婴群', avatar: '👩', note: '428 人' },
  { name: '老王 · 本地生活', avatar: '👨', note: '356 人' },
  { name: '小美 · 职场社群', avatar: '👩‍💼', note: '512 人' },
  { name: '阿凯 · 创业交流', avatar: '🧑‍💻', note: '289 人' },
];

export function ShareModal({ project, mode, onClose }: { project: Project; mode: 'fans' | 'agent'; onClose: () => void }) {
  const fans = mode === 'fans';
  const brand = getProjectMiniAppBrand(project);
  const [copied, setCopied] = useState(false);
  // contacts：微信好友分享时的联系人选择视图；sharedAction：已完成的分享动作；toast：操作反馈
  const [stage, setStage] = useState<'main' | 'contacts'>('main');
  const [sharedAction, setSharedAction] = useState<string | null>(null);
  const [savingPoster, setSavingPoster] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const link = fans
    ? 'https://mini.aiopc.com/p/' + project.id + '?ch=boss888'
    : 'https://mini.aiopc.com/join/' + project.id + '?inviter=boss888';

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 1800);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // 原型环境无剪贴板权限时静默忽略，仍给出已复制反馈
    }
    setCopied(true);
    showToast('链接已复制，去粘贴给好友吧');
    window.setTimeout(() => setCopied(false), 1600);
  };

  // 分享动作：微信好友进联系人选择，朋友圈直接成功，保存海报模拟生成后成功
  const handleShareAction = (label: string) => {
    if (label === '微信好友') {
      setStage('contacts');
      return;
    }
    if (label === '朋友圈') {
      setSharedAction('朋友圈');
      showToast('已分享到朋友圈');
      return;
    }
    if (label === '保存海报') {
      setSavingPoster(true);
      window.setTimeout(() => {
        setSavingPoster(false);
        setSharedAction('保存海报');
        showToast('海报已保存到相册');
      }, 800);
    }
  };

  const sendToContact = (name: string) => {
    setStage('main');
    setSharedAction('微信好友');
    showToast('已发送给 ' + name);
  };

  const shareActions = [
    { label: '微信好友', icon: Share2, doneText: '已发送' },
    { label: '朋友圈', icon: Users, doneText: '已分享' },
    { label: '保存海报', icon: Package, doneText: '已保存' },
  ];

  return (
    <div className="fixed inset-0 z-[110] flex items-end bg-black/35 px-3 pb-3">
      <div className="relative w-full rounded-[24px] bg-white p-4 shadow-2xl">
        {/* 操作反馈 toast */}
        {toast && (
          <div className="absolute left-1/2 top-3 z-10 -translate-x-1/2 rounded-full bg-black px-4 py-2 text-[11px] font-black text-[#CCFF00] shadow-lg">
            {toast}
          </div>
        )}

        {stage === 'contacts' ? (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold text-slate-400">选择联系人</p>
                <h3 className="mt-1 text-[17px] font-black text-slate-900">发送给微信好友</h3>
              </div>
              <button type="button" onClick={() => setStage('main')} className="rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-black text-slate-500">返回</button>
            </div>
            <p className="mt-2 text-[11px] font-bold text-slate-500">选择匹配的粉丝群或好友，发送{fans ? brand.name + '小程序码' : '团队邀请码'}</p>
            <div className="mt-3 space-y-2">
              {SHARE_CONTACTS.map((contact) => (
                <div key={contact.name} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-[#F8FAFC] px-3 py-2.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[18px] shadow-sm">{contact.avatar}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-black text-slate-800">{contact.name}</p>
                    <p className="mt-0.5 text-[9px] font-bold text-slate-400">{contact.note}</p>
                  </div>
                  <button type="button" onClick={() => sendToContact(contact.name)} className="shrink-0 rounded-xl bg-black px-3.5 py-2 text-[10px] font-black text-[#CCFF00] shadow-[0_2px_0_#000] transition-transform active:scale-[0.96]">发送</button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold text-slate-400">{fans ? '分享项目小程序' : '邀请渠道商加入团队'}</p>
                <h3 className="mt-1 text-[17px] font-black text-slate-900">{fans ? '分享给粉丝 · 下单收单' : '邀请渠道商 · 绑定你的团队'}</h3>
              </div>
              <button type="button" onClick={onClose} className="rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-black text-slate-500">关闭</button>
            </div>

            <p className="mt-3 text-[11px] font-bold leading-5 text-slate-500">
              {fans
                ? <>粉丝通过小程序下单，订单走<span className="font-black text-slate-800">{brand.name}</span>收单，你获得对应佣金与差价收益</>
                : <>渠道商通过邀请链接注册并<span className="font-black text-slate-800">绑定到你的团队（赛博Boss_888）</span>，其项目订单你可获团队佣金</>}
            </p>

            <div className="mt-4 flex items-center gap-3.5 rounded-2xl bg-[#F8FAFC] p-3.5">
              <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white">
                <QrCode className="h-11 w-11 text-slate-800" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-black text-slate-800">{fans ? brand.name + ' 小程序码' : '团队邀请码 · ' + project.name}</p>
                <p className="mt-1 text-[9px] font-bold text-slate-400">{fans ? '长按识别 · 直接进入项目小程序' : '渠道商扫码注册 · 自动绑定推荐关系'}</p>
                <div className="mt-2 flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5">
                  <Link2 className="h-3 w-3 shrink-0 text-slate-400" />
                  <p className="min-w-0 flex-1 truncate text-[9px] font-bold text-slate-500">{link}</p>
                  <button type="button" onClick={copyLink} className={['shrink-0 rounded-lg px-2 py-1 text-[9px] font-black transition-colors', copied ? 'bg-[#E7FFC3] text-[#4C7200]' : 'bg-black text-[#CCFF00]'].join(' ')}>
                    {copied ? '已复制' : '复制'}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {shareActions.map((action) => {
                const Icon = action.icon;
                const done = sharedAction === action.label;
                const saving = savingPoster && action.label === '保存海报';
                return (
                  <button
                    key={action.label}
                    type="button"
                    disabled={saving}
                    onClick={() => handleShareAction(action.label)}
                    className={['flex flex-col items-center gap-1.5 rounded-2xl border py-3 transition-all active:scale-[0.97]', done ? 'border-[#4C7200]/30 bg-[#F0FFE0]' : 'border-slate-200 bg-white', saving ? 'opacity-70' : ''].join(' ')}
                  >
                    {saving ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-black" />
                    ) : done ? (
                      <Check className="h-4 w-4 text-[#4C7200]" />
                    ) : (
                      <Icon className="h-4 w-4 text-slate-700" />
                    )}
                    <span className={['text-[10px] font-black', done ? 'text-[#4C7200]' : 'text-slate-700'].join(' ')}>{saving ? '生成中…' : done ? action.doneText : action.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-center text-[10px] font-bold text-slate-400">{fans ? '分享给匹配的粉丝群体，订单自动归集到本项目' : '团队规模越大，团队佣金越高（见我的档位）'}</p>
          </>
        )}
      </div>
    </div>
  );
}

// 获取项目对应小程序的品牌信息（名称 + 品牌色）
export function getProjectMiniAppBrand(project: Project) {
  const miniChannelId = project.supportedChannels.find((channel) => channel.endsWith('_miniapp'));
  const channel = miniChannelId ? channelConfig[miniChannelId] : undefined;
  return {
    name: channel?.name ?? project.name,
    color: channel?.brandColor ?? '#CCFF00',
  };
}

// 判断品牌色是否为浅色，用于决定头部文字用黑还是白
function isLightBrandColor(hex: string) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b > 165;
}

function MiniAppPreview({ project }: { project: Project }) {
  return (
    <main className="pt-4">
      <MiniProgramPreviewCard project={project} />
    </main>
  );
}

// 预览页直接呈现小程序首页；点击任意区域打开该项目的小程序（页面内嵌查看 + 全屏打开）
export function MiniProgramPreviewCard({ project }: { project: Project }) {
  const [miniAppOpen, setMiniAppOpen] = useState(false);
  const brand = getProjectMiniAppBrand(project);

  return (
    <>
      <button
        type="button"
        onClick={() => setMiniAppOpen(true)}
        aria-label={'打开' + brand.name + '小程序'}
        className="relative block w-full cursor-pointer overflow-hidden bg-white text-left transition-transform active:scale-[0.99]"
      >
        <MiniProgramHeader project={project} brand={brand} embedded />
        <MiniProgramBody project={project} />
        <MiniProgramTabBar />
      </button>
      {miniAppOpen && <ProjectMiniProgram project={project} brand={brand} onClose={() => setMiniAppOpen(false)} />}
    </>
  );
}

// 全屏打开的项目小程序（覆盖整个手机屏幕，避开手机边框）；列表卡片也可直接唤起
// 顶部带项目小程序切换条：打开的是各项目的独立小程序，可在顶部直接切换
export function ProjectMiniProgram({ project, onClose }: { project: Project; brand?: { name: string; color: string }; onClose: () => void }) {
  const [currentProject, setCurrentProject] = useState(project);
  const currentBrand = getProjectMiniAppBrand(currentProject);
  const switchableProjects = projectMarketData.filter((item) => item.status === 'joined');
  return (
    <div className="fixed inset-3 z-[110] flex flex-col overflow-hidden rounded-[2.75rem] bg-[#F5F7F9]">
      {/* 小程序切换条：黑色顶栏横滑切换其他项目的独立小程序 */}
      <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto bg-black px-2.5 py-2 no-scrollbar">
        <span className="shrink-0 text-[8px] font-black tracking-widest text-white/40">小程序</span>
        {switchableProjects.map((item) => {
          const active = item.id === currentProject.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentProject(item)}
              className={['shrink-0 rounded-full px-2.5 py-1 text-[9px] font-black transition-all active:scale-[0.96]', active ? 'bg-[#CCFF00] text-black' : 'bg-white/10 text-white/60'].join(' ')}
            >
              {item.name}
            </button>
          );
        })}
      </div>
      <div className="shrink-0">
        <MiniProgramHeader project={currentProject} brand={currentBrand} onClose={onClose} />
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto">
        <MiniProgramBody project={currentProject} full />
      </div>
      <div className="shrink-0">
        <MiniProgramTabBar />
      </div>
    </div>
  );
}

// 小程序顶部：状态栏 + 品牌导航 + 搜索。embedded 为卡片内嵌预览模式；onClose 存在时为全屏打开模式
function MiniProgramHeader({ project, brand, onClose, embedded }: { project: Project; brand: { name: string; color: string }; onClose?: () => void; embedded?: boolean }) {
  const light = isLightBrandColor(brand.color);
  const dimText = light ? 'text-black/60' : 'text-white/70';
  const mainText = light ? 'text-black' : 'text-white';

  const capsule = (
    <span className={['flex items-center gap-2 rounded-full px-2.5 py-1', light ? 'bg-black/10' : 'bg-white/20'].join(' ')}>
      <MoreHorizontal className={['h-3 w-3', light ? 'text-black/70' : 'text-white/80'].join(' ')} />
      <span className={['h-3 w-px', light ? 'bg-black/20' : 'bg-white/30'].join(' ')} />
      {onClose ? (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          className="flex h-3.5 w-3.5 items-center justify-center"
          aria-label="关闭小程序"
        >
          <span className={['block h-2.5 w-2.5 rounded-full border-[1.5px]', light ? 'border-black/70' : 'border-white/80'].join(' ')} />
        </button>
      ) : (
        <span className={['block h-2.5 w-2.5 rounded-full border-[1.5px]', light ? 'border-black/70' : 'border-white/80'].join(' ')} />
      )}
    </span>
  );

  return (
    <div style={{ backgroundColor: brand.color }}>
      {embedded ? (
        <div className={['flex items-center justify-between px-4 pb-1 pt-2 text-[9px] font-bold', dimText].join(' ')}>
          <span>9:41</span>
          {capsule}
        </div>
      ) : null}
      <div className={['px-4 pb-4', embedded ? 'pt-1' : 'pt-4'].join(' ')}>
        <div className="flex items-center justify-between gap-3">
          <p className={['min-w-0 truncate text-[16px] font-black', mainText].join(' ')}>{brand.name}</p>
          {embedded ? (
            <span className="shrink-0 rounded-lg bg-black px-2 py-1 text-[8px] font-black" style={{ color: brand.color }}>小程序</span>
          ) : (
            capsule
          )}
        </div>
        <p className={['mt-1 text-[10px] font-bold', dimText].join(' ')}>{project.slogan} · 精选好物</p>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[10px] font-bold text-slate-400">
          <Search className="h-3 w-3" /> 搜索商品、服务或关键词
        </div>
      </div>
    </div>
  );
}

// 小程序内容区：分类、优惠券（全屏）、活动横幅、商品网格
function MiniProgramBody({ project, full }: { project: Project; full?: boolean }) {
  const products = [
    { name: project.category + '精选服务', note: '平台默认商品', price: '¥99' },
    { name: project.slogan + '入门方案', note: '适合新用户', price: '¥199' },
    { name: project.name + '专属组合', note: '项目推荐', price: '¥299' },
    ...(full
      ? [
          { name: '会员复购礼包', note: '高复购推荐', price: '¥159' },
          { name: project.slogan + '进阶方案', note: '进阶用户选择', price: '¥399' },
          { name: '周年限时组合', note: '限时活动', price: '¥259' },
        ]
      : []),
  ];

  return (
    <div className="bg-[#F5F7F9] px-3 py-3">
      <div className="mb-3 flex gap-2 overflow-hidden">
        {['推荐', project.category, '热销', '新品'].map((item, index) => (
          <span key={item} className={['shrink-0 rounded-lg px-2.5 py-1.5 text-[9px] font-black', index === 0 ? 'bg-black text-[#CCFF00]' : 'bg-white text-slate-500'].join(' ')}>{item}</span>
        ))}
      </div>
      {full && (
        <div className="mb-3 grid grid-cols-3 gap-2">
          {[
            { label: '新人专享', value: '¥20' },
            { label: '满99可用', value: '¥5' },
            { label: '会员折扣', value: '9折' },
          ].map((coupon) => (
            <div key={coupon.label} className="rounded-xl border border-dashed border-slate-300 bg-white px-2 py-2 text-center">
              <p className="text-[11px] font-black text-[#4C7200]">{coupon.value}</p>
              <p className="mt-0.5 text-[8px] font-bold text-slate-400">{coupon.label}</p>
            </div>
          ))}
        </div>
      )}
      <div className="mb-3 rounded-2xl bg-black p-3.5 text-white">
        <p className="text-[9px] font-bold text-white/50">项目专属活动</p>
        <p className="mt-1 text-[14px] font-black">{project.slogan}精选推荐</p>
        <p className="mt-1 text-[9px] text-white/60">默认页面素材由平台统一运营</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {products.map((product, index) => (
          <div key={product.name} className="overflow-hidden rounded-2xl bg-white">
            <div className={['flex h-24 items-center justify-center', index % 2 === 0 ? 'bg-[#E7FFC3] text-[#4C7200]' : 'bg-slate-200 text-slate-500'].join(' ')}>
              <Package className="h-7 w-7 opacity-70" />
            </div>
            <div className="p-2.5">
              <p className="truncate text-[10px] font-black text-slate-800">{product.name}</p>
              <p className="mt-1 text-[9px] text-slate-400">{product.note}</p>
              <p className="mt-2 text-[12px] font-black text-[#4C7200]">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 小程序底部导航
function MiniProgramTabBar() {
  return (
    <div className="grid grid-cols-4 border-t border-slate-100 bg-white px-2 py-2.5 text-center text-[8px] font-bold text-slate-400">
      <span className="text-[#4C7200]">首页</span>
      <span>商品</span>
      <span>订单</span>
      <span>我的</span>
    </div>
  );
}

function DiscoveryProjectView({ project, agentLevel, isPending, onNavigate }: { project: Project; agentLevel: number; isPending?: boolean; onNavigate?: (page: string) => void }) {
  const isLocked = isProjectLocked(project, agentLevel);
  const levelMet = agentLevel >= project.minLevel;
  const hasDeposit = project.deposit > 0;
  const accountRequirement = project.accountAuthorization;
  // 详情页内的说明弹窗：认证流程 / 档位权益 / 匹配度算法
  const [showCertModal, setShowCertModal] = useState(false);
  const [tierDetail, setTierDetail] = useState<Project['agentLevels'][number] | null>(null);
  const [showMatchModal, setShowMatchModal] = useState(false);

  return (
    <main className="px-4 pt-4">
      {/* 申请中提示：四步审核时间线，当前停在授权审核 */}
      {isPending && (
        <section className="rounded-[22px] border border-[#F3D9A4] bg-[#FFFBF2] p-3.5 shadow-sm">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-[#B85D00]" />
            <p className="flex-1 text-[12px] font-black text-[#B85D00]">已提交申请 · 等待上游审核</p>
            <span className="rounded-md bg-[#FFF1D9] px-1.5 py-0.5 text-[9px] font-black text-[#B85D00]">审核中</span>
          </div>
          <PendingTimeline />
          <p className="mt-1 text-[10px] font-bold text-slate-500">审核通过后自动开通授权，进入「我的项目」完成配置上线</p>
        </section>
      )}
      <section className="mt-4 rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className={['rounded-full px-2 py-1 text-[9px] font-black', isPending ? 'bg-[#FFF1D9] text-[#B85D00]' : isLocked ? 'bg-slate-100 text-slate-500' : 'bg-[#FFF1D9] text-[#B85D00]'].join(' ')}>{isPending ? '授权审核中' : isLocked ? '暂未解锁' : '招募中'}</span>
            <h2 className="mt-3 text-[20px] font-black text-slate-900">{project.name}</h2>
            <p className="mt-1 text-[12px] font-bold text-slate-500">{project.slogan} · {project.category}</p>
          </div>
          <BriefcaseBusiness className="h-5 w-5 shrink-0 text-[#4C7200]" />
        </div>
        <p className="mt-4 text-[12px] font-medium leading-6 text-slate-600">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => <span key={tag} className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-500">{tag}</span>)}
        </div>
        {project.audience && (
          <>
            <div className="mt-3 rounded-xl bg-[#F8FAFC] px-3 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="shrink-0 rounded bg-slate-800 px-1 py-px text-[8px] font-black text-white">B端</span>
                <p className="min-w-0 flex-1 truncate text-[11px] font-black text-slate-800">{project.audience.tags.join(' · ')}</p>
                <button type="button" onClick={() => setShowMatchModal(true)} className={['shrink-0 rounded-lg px-2 py-1 text-center transition-transform active:scale-[0.96]', project.audience.matchRate >= 80 ? 'bg-[#E7FFC3]' : 'bg-[#FFF1D9]'].join(' ')}>
                  <p className={['text-[13px] font-black leading-none', project.audience.matchRate >= 80 ? 'text-[#4C7200]' : 'text-[#B85D00]'].join(' ')}>{project.audience.matchRate}%</p>
                  <p className="mt-1 text-[8px] font-bold text-slate-500">粉丝匹配</p>
                </button>
              </div>
              {project.audience.customers?.length ? (
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="shrink-0 rounded bg-slate-300 px-1 py-px text-[8px] font-black text-white">C端</span>
                  <p className="min-w-0 flex-1 truncate text-[10px] font-bold text-slate-500">{project.audience.customers.join(' · ')}</p>
                </div>
              ) : null}
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-black px-3 py-2.5">
              <p className="shrink-0 text-[10px] font-bold text-white/50">{formatAmount(project.audience.followersBase / 10000)}万粉丝 · 预计月变现</p>
              <p className="truncate text-[14px] font-black text-[#CCFF00]">¥{formatAmount(project.audience.monthlyIncome[0])}-{formatAmount(project.audience.monthlyIncome[1])}</p>
            </div>
          </>
        )}
        <div className="mt-4 rounded-xl border border-slate-100 bg-[#F8FAFC] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 shrink-0 text-[#4C7200]" />
            <p className="min-w-0 flex-1 text-[11px] font-bold text-slate-600">合作模式</p>
            <p className="text-[10px] font-black text-slate-500">项目小程序 · 货架佣金</p>
          </div>
          <p className="mt-1 pl-6 text-[10px] font-medium leading-4 text-slate-400">商品源自进货采购市场 · CPS / 一件代发 / 批发囤货三种卖法，通过项目小程序收单</p>
        </div>
      </section>

      <section className="mt-4 rounded-[22px] border border-slate-200 bg-white p-3.5 shadow-sm">
        <SectionTitle title="准入条件" description="申请授权前需满足以下要求" />
        <div className="mt-3 space-y-2">
          <ConditionRow icon={Target} label="Boss 等级" value={'Lv' + project.minLevel} state={levelMet ? '已满足' : '未满足'} good={levelMet} action={levelMet ? undefined : { label: '去升级', onClick: () => onNavigate?.('task') }} />
          <ConditionRow icon={Shield} label="申请权限" value={project.ownership === 'official' ? '官方小程序推广关系' : project.authorizationLabel} state="申请后开通" />
          <ConditionRow icon={Wallet} label="系统费用" value={project.ownership === 'official' ? '无 · 推广分成模式' : project.firstPurchaseRequirement ? '¥' + formatAmount(project.openFee ?? 0) + '/年 · 积分可抵' : '¥' + formatAmount(project.openFee ?? 0) + '/年'} state={project.ownership === 'official' ? '无需' : '开通时支付'} />
          {project.firstPurchaseRequirement && <ConditionRow icon={Package} label="首批进货" value={project.firstPurchaseRequirement.quantity + ' ' + project.firstPurchaseRequirement.unit + ' 起'} state="需完成" />}
          <ConditionRow icon={Shield} label="身份认证" value={project.certification === 'personal' ? '个人实名' : '企业认证'} state="需完成" action={{ label: '去认证', onClick: () => setShowCertModal(true) }} />
          <ConditionRow icon={Wallet} label="保证金" value={hasDeposit ? '¥' + formatAmount(project.deposit) : '零保证金'} state={hasDeposit ? (project.depositRefundable ? '可退' : '不可退') : '无需'} />
          {accountRequirement && <ConditionRow icon={Shield} label="绑定账号" value={accountRequirement.label} state="随申请提交" />}
        </div>
      </section>

      <section className="mt-4 rounded-[22px] border border-slate-200 bg-white p-3.5 shadow-sm">
        <SectionTitle title="佣金体系" description="不同成长等级对应不同权益 · 点击查看档位详情" />
        <div className="mt-3 space-y-2">
          {project.agentLevels.map((level) => (
            <button key={level.level} type="button" onClick={() => setTierDetail(level)} className="flex w-full items-center gap-3 rounded-xl bg-[#F8FAFC] px-3 py-2.5 text-left transition-transform active:scale-[0.98]">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-black text-[10px] font-black text-[#CCFF00]">L{level.level}</span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-black text-slate-700">{level.name}</p>
                <p className="mt-0.5 text-[9px] font-bold text-slate-400">自购 {level.selfCommission}%{level.teamCommission > 0 ? ' · 团队 ' + level.teamCommission + '%' : ''}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-300" />
            </button>
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-[22px] border border-slate-200 bg-white p-3.5 shadow-sm">
        <SectionTitle title="经营路径" description="加入后的三步经营流程" />
        <div className="mt-3 grid grid-cols-3 gap-2">
          <FlowStep order="1" title="选商品" note="进入货盘选品" />
          <FlowStep order="2" title="配置渠道" note="上架与推广" />
          <FlowStep order="3" title="履约结算" note="订单与账款" />
        </div>
      </section>

      {showCertModal && <CertInfoModal project={project} onClose={() => setShowCertModal(false)} />}
      {tierDetail && <TierDetailModal tier={tierDetail} onClose={() => setTierDetail(null)} />}
      {showMatchModal && <MatchInfoModal project={project} onClose={() => setShowMatchModal(false)} />}
    </main>
  );
}

// 身份认证说明弹窗：认证类型与三步流程
function CertInfoModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const personal = project.certification === 'personal';
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/35 px-6">
      <div className="w-full max-w-[320px] rounded-[22px] bg-white p-4 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold text-slate-400">准入条件 · 身份认证</p>
            <h3 className="mt-1 text-[16px] font-black text-slate-900">{personal ? '个人实名认证' : '企业认证'}</h3>
          </div>
          <button type="button" onClick={onClose} className="rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-black text-slate-500">关闭</button>
        </div>
        <div className="mt-3 space-y-2">
          {[
            { step: '1', note: personal ? '准备本人身份证正反面照片' : '准备营业执照与法人身份证信息' },
            { step: '2', note: '在「我的 · 账号与安全」提交认证资料' },
            { step: '3', note: '平台 1-3 个工作日内完成审核' },
          ].map((item) => (
            <div key={item.step} className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFC] px-3 py-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-black text-[9px] font-black text-[#CCFF00]">{item.step}</span>
              <p className="min-w-0 flex-1 text-[11px] font-bold text-slate-600">{item.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[10px] font-bold text-slate-400">认证通过后即可满足该项目申请条件，账号全程通用</p>
        <button type="button" onClick={onClose} className="mt-3 flex h-10 w-full items-center justify-center rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">知道了</button>
      </div>
    </div>
  );
}

// 档位权益详情弹窗：佣金 + 门槛一览
function TierDetailModal({ tier, onClose }: { tier: Project['agentLevels'][number]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/35 px-6">
      <div className="w-full max-w-[320px] rounded-[22px] bg-white p-4 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold text-slate-400">佣金体系 · 档位详情</p>
            <h3 className="mt-1 text-[16px] font-black text-slate-900">L{tier.level} {tier.name}</h3>
          </div>
          <button type="button" onClick={onClose} className="rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-black text-slate-500">关闭</button>
        </div>
        <div className="mt-3 space-y-2 rounded-2xl bg-[#F8FAFC] p-3">
          <ReviewRow label="自购佣金" value={tier.selfCommission + '%'} />
          <ReviewRow label="团队佣金" value={tier.teamCommission > 0 ? tier.teamCommission + '%' : '无'} />
          <ReviewRow label="首批进货" value={tier.firstPurchaseQty ? tier.firstPurchaseQty + ' 件' : '无门槛'} />
          <ReviewRow label="授权费" value={tier.authFee ? '¥' + formatAmount(tier.authFee) : '免费'} />
        </div>
        <p className="mt-3 text-[10px] font-bold text-slate-400">申请授权时选择该档位，审核通过后按档位佣金结算</p>
        <button type="button" onClick={onClose} className="mt-3 flex h-10 w-full items-center justify-center rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">知道了</button>
      </div>
    </div>
  );
}

// 匹配度说明弹窗：解释粉丝匹配的算法逻辑
function MatchInfoModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const matchRate = project.audience?.matchRate ?? 0;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/35 px-6">
      <div className="w-full max-w-[320px] rounded-[22px] bg-white p-4 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold text-slate-400">粉丝匹配度</p>
            <h3 className="mt-1 text-[16px] font-black text-slate-900">本项目与你的匹配度 {matchRate}%</h3>
          </div>
          <button type="button" onClick={onClose} className="rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-black text-slate-500">关闭</button>
        </div>
        <p className="mt-3 text-[11px] font-medium leading-5 text-slate-600">
          根据你的粉丝画像（创作者类型、内容领域、粉丝消费力）与项目目标 <span className="font-black text-slate-800">B 端人群（{project.audience?.tags.join('、')}）</span>的重合度计算。
        </p>
        <div className="mt-3 rounded-2xl bg-[#F8FAFC] p-3">
          <p className="text-[10px] font-bold text-slate-500">匹配度越高，说明你的粉丝越容易转化为该项目的买家，推广转化率越好。「发现项目」会优先推荐高匹配项目。</p>
        </div>
        <button type="button" onClick={onClose} className="mt-3 flex h-10 w-full items-center justify-center rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">知道了</button>
      </div>
    </div>
  );
}

// 审核中时间线：申请授权 → 授权审核 → 授权开通 → 配置上线（当前停在授权审核）
function PendingTimeline() {
  const steps = ['申请授权', '授权审核', '授权开通', '配置上线'];
  const currentIdx = 1;
  return (
    <div className="mt-2.5 flex items-center px-1 py-1">
      {steps.map((label, index) => {
        const state = index < currentIdx ? 'done' : index === currentIdx ? 'current' : 'todo';
        return (
          <React.Fragment key={label}>
            {index > 0 && <div className={['h-0.5 flex-1 rounded-full', index <= currentIdx ? 'bg-[#B85D00]/40' : 'bg-slate-200'].join(' ')} />}
            <div className="flex w-11 flex-col items-center gap-1">
              <div className={['flex h-5 w-5 items-center justify-center rounded-full', state === 'done' ? 'bg-[#FFF1D9] text-[#B85D00]' : state === 'current' ? 'bg-[#B85D00] text-white' : 'border border-slate-300 bg-white'].join(' ')}>
                {state === 'done' && <Check className="h-3 w-3" />}
                {state === 'current' && <Clock className="h-3 w-3" />}
              </div>
              <span className={['text-[9px] font-black', state === 'todo' ? 'text-slate-400' : state === 'current' ? 'text-[#B85D00]' : 'text-slate-600'].join(' ')}>{label}</span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

function SectionTitle({ title, description }: { title: string; description: string }) {
  return <div><h3 className="text-[14px] font-black text-slate-800">{title}</h3><p className="mt-1 text-[10px] font-bold text-slate-400">{description}</p></div>;
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return <div className="flex items-center justify-between gap-3"><span className="text-[10px] font-bold text-slate-400">{label}</span><span className="text-[11px] font-black text-slate-700">{value}</span></div>;
}

function DarkMetric({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return <div className="min-w-0 px-2 first:pl-0 last:pr-0"><p className="text-[9px] font-bold text-white/45">{label}</p><p className={['mt-1 truncate text-[14px] font-black', accent ? 'text-[#CCFF00]' : 'text-white'].join(' ')}>{value}</p></div>;
}

function FlowStep({ order, title, note }: { order: string; title: string; note: string }) {
  return <div className="rounded-xl bg-[#F8FAFC] px-2 py-3 text-center"><span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-black text-[9px] font-black text-[#CCFF00]">{order}</span><p className="mt-2 text-[11px] font-black text-slate-700">{title}</p><p className="mt-1 text-[9px] font-bold text-slate-400">{note}</p></div>;
}

// 首次经营引导步骤：可点击进入对应业务页
function GuideStep({ order, title, note, onClick }: { order: string; title: string; note: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="rounded-xl border border-[#4C7200]/20 bg-white px-2 py-3 text-center transition-colors active:bg-slate-50">
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-black text-[9px] font-black text-[#CCFF00]">{order}</span>
      <p className="mt-2 text-[11px] font-black text-slate-700">{title}</p>
      <p className="mt-1 text-[9px] font-bold text-slate-400">{note}</p>
    </button>
  );
}

// 准入条件行：未满足的条件可携带动作按钮（去升级 / 去认证）直达解决路径
function ConditionRow({ icon: Icon, label, value, state, good, action }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; state: string; good?: boolean; action?: { label: string; onClick: () => void } }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-[#F8FAFC] px-3 py-2.5">
      <Icon className="h-4 w-4 shrink-0 text-[#4C7200]" />
      <p className="min-w-0 flex-1 text-[11px] font-bold text-slate-600">{label}</p>
      <p className="text-[11px] font-black text-slate-800">{value}</p>
      {action ? (
        <button type="button" onClick={action.onClick} className="shrink-0 rounded-lg bg-black px-2.5 py-1 text-[10px] font-black text-[#CCFF00] transition-transform active:scale-[0.96]">{action.label}</button>
      ) : (
        <span className={['rounded-md px-1.5 py-1 text-[9px] font-black', good ? 'bg-[#E7FFC3] text-[#4C7200]' : 'bg-white text-slate-400'].join(' ')}>{state}</span>
      )}
    </div>
  );
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 0 }).format(value);
}
