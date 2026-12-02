import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Filter,
  LayoutGrid,
  Package,
  Rocket,
  Search,
  Share2,
  ShoppingCart,
  Smartphone,
  Store,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { ApplyFlowModal, getProjectMiniAppBrand, ShareModal } from './MiniProjectDetail';
import { ProjectMiniAppShell } from './ProjectMiniAppShell';
import {
  approveApplication,
  applicationRecords,
  bossState,
  getApplicationStatus,
  getBossInfo,
  isProjectLocked,
  projectMarketData,
  subscribeApplications,
  subscribeBossState,
  type ApplicationRecord,
  type Project,
} from './projectData';

interface MiniProjectMarketProps {
  onNavigate?: (page: string, params?: any) => void;
  agentLevel?: number;
  initialView?: MarketView;
}

type MarketView = 'mine' | 'discover' | 'applications';
// 筛选维度按 tab 区分：我的项目看状态，发现项目看匹配度与授权门槛
type ProjectFilter = 'all' | 'operating' | 'reviewing' | 'match' | 'free' | 'authorized';

const VIEW_TABS: Array<{ id: MarketView; label: string }> = [
  { id: 'mine', label: '我的项目' },
  { id: 'discover', label: '发现项目' },
  { id: 'applications', label: '申请记录' },
];
const MINE_FILTERS: Array<{ id: ProjectFilter; label: string; short: string }> = [
  { id: 'all', label: '全部项目', short: '全部' },
  { id: 'operating', label: '经营中', short: '经营中' },
  { id: 'reviewing', label: '审核中', short: '审核中' },
];
const DISCOVER_FILTERS: Array<{ id: ProjectFilter; label: string; short: string }> = [
  { id: 'all', label: '全部项目', short: '全部' },
  { id: 'match', label: '高匹配 ≥80%', short: '高匹配' },
  { id: 'free', label: '免授权可推广', short: '免授权' },
  { id: 'authorized', label: '需授权囤货', short: '需授权' },
];

// Boss 等级卡数据：成长值动态读取（做搞钱任务增长，达标升级）
function bossLevelMeta() {
  const info = getBossInfo();
  return { name: info.name, current: bossState.growth, target: info.hasNext ? info.nextTarget : info.target, perk: info.perk };
}

// 我的项目筛选：按项目状态（经营中 / 审核中）
function matchesMineFilter(project: Project, filter: ProjectFilter) {
  if (filter === 'reviewing') return getApplicationStatus(project.id) === 'pending';
  return true;
}

// 发现项目筛选：按粉丝匹配度与授权门槛（选项目的核心决策维度）
function matchesDiscoverFilter(project: Project, filter: ProjectFilter) {
  if (filter === 'match') return (project.audience?.matchRate ?? 0) >= 80;
  if (filter === 'free') return project.agentGate === 'free';
  if (filter === 'authorized') return project.agentGate === 'authorized';
  return true;
}

function mainSupplyMethod(project: Project) {
  return [
    { label: 'CPS推广', ratio: project.supplyMethodRatio.CPS },
    { label: '一件代发', ratio: project.supplyMethodRatio.dropship },
    { label: '备货经营', ratio: project.supplyMethodRatio.stock },
  ].sort((a, b) => b.ratio - a.ratio)[0];
}

export function MiniProjectMarket({ onNavigate, agentLevel = 3, initialView = 'mine' }: MiniProjectMarketProps) {
  const [activeView, setActiveView] = useState<MarketView>(initialView);
  const [searchQuery, setSearchQuery] = useState('');
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [filterOpen, setFilterOpen] = useState(false);
  // 直达申请：从发现项目卡唤起申请弹窗（复用详情页 ApplyFlowModal）
  const [applyProject, setApplyProject] = useState<Project | null>(null);
  // 申请记录与 Boss 成长值为模块级可变状态，通过订阅事件驱动刷新
  const [, setRecordVersion] = useState(0);
  useEffect(() => subscribeApplications(() => setRecordVersion((version) => version + 1)), []);
  useEffect(() => subscribeBossState(() => setRecordVersion((version) => version + 1)), []);

  const levelMeta = bossLevelMeta();
  const levelProgress = Math.min(100, Math.round((levelMeta.current / levelMeta.target) * 100));
  const joinedProjects = projectMarketData.filter((project) => project.status === 'joined');
  const pendingProjects = projectMarketData.filter((project) => getApplicationStatus(project.id) === 'pending');
  // 发现项目=纯新机会：排除已加入与申请中的，可申请在前、锁定垫底（按等级动态判断），同组按粉丝匹配度降序
  const discoverProjects = [...projectMarketData]
    .filter((project) => project.status !== 'joined' && getApplicationStatus(project.id) !== 'pending')
    .sort((a, b) => {
      const lockedDiff = (isProjectLocked(a, agentLevel) ? 1 : 0) - (isProjectLocked(b, agentLevel) ? 1 : 0);
      if (lockedDiff !== 0) return lockedDiff;
      return (b.audience?.matchRate ?? 0) - (a.audience?.matchRate ?? 0);
    });
  const operationSummary = joinedProjects.reduce(
    (summary, project) => ({
      sales: summary.sales + (project.currentPerformance?.sales ?? 0),
      orders: summary.orders + (project.currentPerformance?.orders ?? 0),
      profit: summary.profit + (project.currentPerformance?.profit ?? 0),
    }),
    { sales: 0, orders: 0, profit: 0 },
  );
  const pendingCount = applicationRecords.filter((record) => record.status === 'pending').length;

  const keyword = searchQuery.trim().toLowerCase();
  const matchesKeyword = (project: Project) => !keyword || [project.name, project.slogan, project.category, project.supplier].join(' ').toLowerCase().includes(keyword);
  // 我的项目：经营中按本期利润降序；「审核中」筛选时只看申请中项目，「经营中」时只看经营中
  const visibleMineProjects = joinedProjects
    .filter((project) => matchesKeyword(project) && projectFilter !== 'reviewing')
    .sort((a, b) => (b.currentPerformance?.profit ?? 0) - (a.currentPerformance?.profit ?? 0));
  const visiblePendingProjects = pendingProjects.filter((project) => matchesKeyword(project) && projectFilter !== 'operating');
  const visibleProjects = discoverProjects.filter((project) => matchesKeyword(project) && matchesDiscoverFilter(project, projectFilter));
  const visibleRecords = applicationRecords
    .map((record) => ({ record, project: projectMarketData.find((project) => project.id === record.projectId) }))
    .filter((item): item is { record: ApplicationRecord; project: Project } => Boolean(item.project))
    .filter(({ project }) => !keyword || project.name.toLowerCase().includes(keyword));

  // 打开项目详情时携带来源页签，保证详情返回后回到来源 tab（我的/发现/申请记录）
  const openProject = (project: Project) => onNavigate?.('project_detail', { projectId: project.id, fromView: activeView });
  const enterProject = (project: Project) => onNavigate?.('s2b2c_purchase', { projectId: project.id, projectData: project });

  return (
    <div className="min-h-full bg-[#F5F7F9] pb-24">
      {/* Boss 等级进度卡：经营中心核心，展示成长路径与经营数据 */}
      <section className="px-4 pt-3">
        <div className="overflow-hidden rounded-[22px] bg-black p-3.5 shadow-[0_10px_22px_rgba(15,23,42,0.16)]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-[#CCFF00] px-2 py-0.5 text-[10px] font-black text-black">Boss Lv{agentLevel}</span>
                <p className="text-[10px] font-bold text-white/50">{levelMeta.name}</p>
              </div>
              <p className="mt-1.5 text-[14px] font-black leading-5 text-white">升级 Lv{agentLevel + 1} · {levelMeta.perk}</p>
            </div>
            <button type="button" onClick={() => onNavigate?.('task')} className="flex shrink-0 items-center gap-1 rounded-xl bg-[#CCFF00] px-3 py-2 text-[10px] font-black text-black transition-transform active:scale-[0.97]">
              <TrendingUp className="h-3.5 w-3.5" />
              去升级
            </button>
          </div>
          <div className="mt-2.5">
            <div className="flex items-center justify-between text-[9px] font-bold text-white/45">
              <span>成长值 {formatAmount(levelMeta.current)}</span>
              <span>Lv{agentLevel + 1} · {formatAmount(levelMeta.target)}</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-[#CCFF00] transition-all" style={{ width: levelProgress + '%' }} />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 divide-x divide-white/10">
            <SummaryMetric label="本期成交" value={'¥' + formatAmount(operationSummary.sales)} />
            <SummaryMetric label="经营订单" value={operationSummary.orders + '单'} />
            <SummaryMetric label="已获利润" value={'¥' + formatAmount(operationSummary.profit)} emphasis />
          </div>
        </div>
      </section>

      {/* 常用项目横滑区：快捷进入经营中的小程序项目 */}
      {joinedProjects.length > 0 && (
        <section className="pt-3">
          <div className="flex items-center justify-between px-4">
            <div className="flex items-center gap-1.5">
              <h2 className="text-[13px] font-black text-slate-900">常用项目</h2>
              <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] font-black text-slate-500 shadow-sm">{joinedProjects.length}</span>
            </div>
            <button type="button" onClick={() => setActiveView('mine')} className="flex items-center gap-0.5 text-[11px] font-black text-slate-500 active:opacity-70">
              全部
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-2.5 flex gap-2.5 overflow-x-auto px-4 pb-1 no-scrollbar">
            {joinedProjects.map((project) => (
              <JoinedProjectChip
                key={project.id}
                project={project}
                onOpen={() => openProject(project)}
                onEnter={() => enterProject(project)}
              />
            ))}
          </div>
        </section>
      )}

      {/* 三页签 + 搜索/筛选一行 */}
      <section className="px-4 pt-3">
        <div className="grid grid-cols-3 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
          {VIEW_TABS.map((tab) => (
            <button key={tab.id} type="button" onClick={() => { setActiveView(tab.id); setProjectFilter('all'); setFilterOpen(false); }} className={['flex h-10 items-center justify-center gap-1 rounded-xl px-0.5 text-[11.5px] font-black transition-all', activeView === tab.id ? 'bg-black text-[#CCFF00] shadow-md' : 'text-black/55'].join(' ')}>
              {tab.label}
              {tab.id === 'mine' && (joinedProjects.length + pendingCount) > 0 && <span className={['rounded-full px-1.5 text-[10px] font-black', activeView === 'mine' ? 'bg-[#CCFF00] text-black' : 'bg-slate-100 text-slate-500'].join(' ')}>{joinedProjects.length + pendingCount}</span>}
              {tab.id === 'applications' && pendingCount > 0 && <span className="rounded-full bg-[#CCFF00] px-1.5 text-[10px] font-black text-black">{pendingCount}</span>}
            </button>
          ))}
        </div>
        <div className="relative mt-2.5 flex items-center gap-2">
          <label className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder={activeView === 'mine' ? '搜索我的项目、类目或供货方…' : activeView === 'discover' ? '搜索项目、类目或供货方…' : '搜索申请记录…'} className="h-10 w-full rounded-2xl border border-slate-200 bg-white pl-10 pr-4 text-[12px] font-medium text-slate-800 outline-none transition-shadow placeholder:text-slate-400 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.08)]" />
          </label>
          {activeView !== 'applications' && (
            <button type="button" onClick={() => setFilterOpen((open) => !open)} className={['relative z-20 flex h-10 shrink-0 items-center gap-1 rounded-2xl px-3 text-[11px] font-black shadow-sm transition-colors', filterOpen || projectFilter !== 'all' ? 'bg-black text-[#CCFF00]' : 'bg-white text-slate-600'].join(' ')}>
              <Filter className="h-3.5 w-3.5" />
              {(activeView === 'mine' ? MINE_FILTERS : DISCOVER_FILTERS).find((filter) => filter.id === projectFilter)?.short}
              <ChevronDown className={['h-3 w-3 transition-transform', filterOpen ? 'rotate-180' : ''].join(' ')} />
            </button>
          )}
          {filterOpen && activeView !== 'applications' && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setFilterOpen(false)} />
              <div className="absolute right-0 top-12 z-20 w-44 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
                {(activeView === 'mine' ? MINE_FILTERS : DISCOVER_FILTERS).map((filter) => (
                  <button key={filter.id} type="button" onClick={() => { setProjectFilter(filter.id); setFilterOpen(false); }} className={['flex w-full items-center justify-between rounded-xl px-3 py-2 text-[11px] font-black transition-colors', projectFilter === filter.id ? 'bg-black text-[#CCFF00]' : 'text-slate-600 active:bg-slate-50'].join(' ')}>
                    {filter.label}
                    {projectFilter === filter.id && <Check className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <main className="px-4 pt-3">
        {activeView === 'mine' ? (
          <>
            {visibleMineProjects.length > 0 ? (
              <div className="space-y-3">
                {visibleMineProjects.map((project) => (
                  <MineProjectCard
                    key={project.id}
                    project={project}
                    onOpen={() => openProject(project)}
                    onEnter={() => enterProject(project)}
                  />
                ))}
              </div>
            ) : (joinedProjects.length === 0 && pendingCount === 0) ? (
              <EmptyState title="还没有加入项目" description="去发现项目，选择适合你的经营项目" actionLabel="去发现项目" onAction={() => setActiveView('discover')} />
            ) : (visiblePendingProjects.length === 0 ? (
              <EmptyState title="没有符合条件的项目" description="换一个筛选条件或搜索关键词试试" actionLabel="清除筛选" onAction={() => { setSearchQuery(''); setProjectFilter('all'); }} />
            ) : null)}
            {visiblePendingProjects.length > 0 && (
              <div className={['space-y-3', visibleMineProjects.length > 0 ? 'mt-3' : ''].join(' ')}>
                {visiblePendingProjects.map((project) => (
                  <PendingProjectCard
                    key={project.id}
                    project={project}
                    onOpen={() => openProject(project)}
                    onViewApplication={() => setActiveView('applications')}
                  />
                ))}
              </div>
            )}
          </>
        ) : activeView === 'discover' ? (
          <>
            {visibleProjects.length > 0 ? (
              <div className="space-y-3">
                {/* 统一可加入列表：按匹配度排序，归属（自营/官方）通过卡片徽章区分 */}
                <div className="flex items-center gap-1.5 pt-1">
                  <Rocket className="h-3.5 w-3.5 text-slate-900" />
                  <h3 className="text-[12px] font-black text-slate-900">可加入项目</h3>
                  <span className="text-[10px] font-bold text-slate-400">按匹配度推荐 · 卡片直达申请</span>
                  <span className="ml-auto rounded-md bg-white px-1.5 py-0.5 text-[10px] font-black text-slate-500 shadow-sm">{visibleProjects.length}</span>
                </div>
                {visibleProjects.map((project) => (
                  <DiscoverProjectPoster
                    key={project.id}
                    project={project}
                    agentLevel={agentLevel}
                    onOpen={() => openProject(project)}
                    onApply={() => setApplyProject(project)}
                    onViewApplication={() => setActiveView('applications')}
                  />
                ))}
                <button type="button" onClick={() => onNavigate?.('agent_market')} className="mt-1 flex w-full items-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white px-3.5 py-3 text-left active:bg-slate-50">
                  <Users className="h-4 w-4 shrink-0 text-slate-500" />
                  <p className="min-w-0 flex-1 text-[11px] font-black text-slate-600">渠道商视角 · 推广项目小程序赚佣金</p>
                  <span className="shrink-0 text-[10px] font-bold text-slate-400">免授权 / 需授权项目</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                </button>
              </div>
            ) : (
              <EmptyState title="没有符合条件的项目" description="换一个筛选条件或搜索关键词试试" actionLabel="清除筛选" onAction={() => { setSearchQuery(''); setProjectFilter('all'); }} />
            )}
          </>
        ) : (
          <>
            {visibleRecords.length > 0 ? (
              <div className="space-y-3">
                {visibleRecords.map(({ record, project }) => (
                  <ApplicationCard
                    key={record.projectId}
                    record={record}
                    project={project}
                    onOpen={() => openProject(project)}
                    onEnter={() => enterProject(project)}
                    onApprove={() => approveApplication(project.id)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState title="暂无申请记录" description="选择合适的项目后，可在详情页提交加入申请" actionLabel="去发现项目" onAction={() => setActiveView('discover')} />
            )}
          </>
        )}
      </main>

      {/* 直达申请弹窗：提交成功后直达申请记录查看审核时间线 */}
      {applyProject && (
        <ApplyFlowModal
          project={applyProject}
          onClose={() => setApplyProject(null)}
          onSubmitted={() => {
            setApplyProject(null);
            setActiveView('applications');
          }}
        />
      )}
    </div>
  );
}

// 常用项目横滑小卡：快捷进入项目详情或经营
function JoinedProjectChip({ project, onOpen, onEnter }: { project: Project; onOpen: () => void; onEnter: () => void }) {
  const isNewlyOpened = project.currentPerformance?.currentLevel === '新开通';
  const profit = project.currentPerformance?.profit ?? 0;
  return (
    <div className="w-[138px] shrink-0 overflow-hidden rounded-2xl border bg-white shadow-[0_6px_14px_rgba(15,23,42,0.05)]">
      <button type="button" onClick={onOpen} className="block w-full px-3 pt-3 text-left">
        <div className="flex items-center justify-between">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-black text-[#CCFF00]"><BriefcaseBusiness className="h-4 w-4" /></div>
          {isNewlyOpened && <span className="rounded-md bg-[#E7FFC3] px-1.5 py-0.5 text-[8px] font-black text-[#4C7200]">新开通</span>}
        </div>
        <p className="mt-2 truncate text-[12px] font-black text-slate-900">{project.name}</p>
        <p className="mt-0.5 truncate text-[9px] font-bold text-slate-400">{isNewlyOpened ? '待配置上线开启经营' : '本期利润 ¥' + formatAmount(profit)}</p>
      </button>
      <button type="button" onClick={(event) => { event.stopPropagation(); onEnter(); }} className="mt-2 flex w-full items-center justify-center gap-1 border-t border-slate-100 bg-[#F8FAFC] py-2 text-[10px] font-black text-[#4C7200] active:bg-slate-100">
        <ShoppingCart className="h-3 w-3" />
        进入经营
      </button>
    </div>
  );
}

// 申请中项目卡：我的项目里的审核中项目（等待开通经营）
function PendingProjectCard({ project, onOpen, onViewApplication }: { project: Project; onOpen: () => void; onViewApplication: () => void }) {
  const audience = project.audience;
  return (
    <motion.article layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onClick={onOpen} className="cursor-pointer overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)]">
      <div className="flex items-center gap-2 px-3.5 pt-2.5">
        <Clock className="h-3.5 w-3.5 shrink-0 text-[#B85D00]" />
        <h2 className="min-w-0 flex-1 truncate text-[15px] font-black text-slate-900">{project.name}</h2>
        <span className="shrink-0 rounded-md bg-[#FFF1D9] px-1.5 py-0.5 text-[9px] font-black text-[#B85D00]">审核中</span>
      </div>
      <p className="mt-1 truncate px-3.5 text-[10px] font-bold text-slate-400">已申请授权 · 等待上游审核，通过后进入配置上线</p>
      {audience && (
        <div className="mx-3.5 mt-1.5 rounded-lg bg-[#F8FAFC] px-2.5 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="shrink-0 rounded bg-slate-800 px-1 py-px text-[8px] font-black text-white">B端</span>
            <p className="min-w-0 flex-1 truncate text-[11px] font-black text-slate-700">{audience.tags.join(' · ')}</p>
          </div>
          {audience.customers?.length ? (
            <div className="mt-1 flex items-center gap-1.5">
              <span className="shrink-0 rounded bg-slate-300 px-1 py-px text-[8px] font-black text-white">C端</span>
              <p className="min-w-0 flex-1 truncate text-[10px] font-bold text-slate-500">{audience.customers.join(' · ')}</p>
            </div>
          ) : null}
        </div>
      )}
      <div className="mb-2.5 mt-1.5 flex items-center gap-2 px-3.5">
        <p className="min-w-0 flex-1 truncate text-[10px] font-bold text-slate-400">可在申请记录查看审核进度</p>
        <button type="button" onClick={(event) => { event.stopPropagation(); onViewApplication(); }} className="shrink-0 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-[10px] font-black text-slate-700">查看申请</button>
      </div>
    </motion.article>
  );
}

// 我的项目卡：业绩概览 + 三快捷动作（打开小程序 / 分享 / 管理经营台）
function MineProjectCard({ project, onOpen, onEnter }: { project: Project; onOpen: () => void; onEnter: () => void }) {
  const [shareOpen, setShareOpen] = useState(false);
  const [miniAppOpen, setMiniAppOpen] = useState(false);
  const performance = project.currentPerformance;
  const isNewlyOpened = performance?.currentLevel === '新开通';
  const supply = mainSupplyMethod(project);
  return (
    <motion.article layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-[22px] border border-[#CCFF00] bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)]">
      <button type="button" onClick={onOpen} className="flex w-full items-start gap-3 px-3.5 pt-3.5 text-left">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black text-[#CCFF00]"><BriefcaseBusiness className="h-5 w-5" /></div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h2 className="truncate text-[15px] font-black text-slate-900">{project.name}</h2>
            <span className={['shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-black', isNewlyOpened ? 'bg-[#FFF1D9] text-[#B85D00]' : 'bg-[#E7FFC3] text-[#4C7200]'].join(' ')}>{isNewlyOpened ? '已授权 · 待配置上线' : '经营中'}</span>
          </div>
          <p className="mt-1 truncate text-[11px] font-bold text-slate-500">{project.slogan} · {project.category}</p>
        </div>
        <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
      </button>
      <div className="mx-3.5 mt-3 flex items-center justify-between border-y border-slate-100 py-2.5">
        <div className="flex min-w-0 items-center gap-1.5"><Package className="h-3.5 w-3.5 text-[#5D8500]" /><span className="truncate text-[11px] font-bold text-slate-600">{supply.label}</span><span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-black text-slate-500">{Math.round(supply.ratio * 100)}%</span></div>
        <span className="text-[10px] font-bold text-slate-400">供货方 · {project.supplier}</span>
      </div>
      <div className="grid grid-cols-3 gap-0 px-3.5 py-3">
        <Metric label="本期成交" value={'¥' + formatAmount(performance?.sales ?? 0)} />
        <Metric label="订单数" value={(performance?.orders ?? 0) + '单'} bordered />
        <Metric label="已获利润" value={'¥' + formatAmount(performance?.profit ?? 0)} bordered emphasis />
      </div>
      {/* 三快捷动作：打开收单小程序 / 一键分享 / 进入管理经营台 */}
      {isNewlyOpened ? (
        <div className="flex items-center gap-2 bg-[#F8FAFC] px-3.5 py-3">
          <p className="min-w-0 flex-1 truncate text-[11px] font-bold text-slate-500">授权已开通：完成选品与上架开始经营</p>
          <button type="button" onClick={(event) => { event.stopPropagation(); onEnter(); }} className="flex shrink-0 items-center gap-1 rounded-xl bg-black px-3 py-2 text-[11px] font-black text-[#CCFF00]">
            <ShoppingCart className="h-3.5 w-3.5" />
            去配置上线
          </button>
          <button type="button" onClick={(event) => { event.stopPropagation(); onOpen(); }} className="flex shrink-0 items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-[11px] font-black text-slate-700 active:bg-slate-50">
            <LayoutGrid className="h-3.5 w-3.5" />
            管理
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2 border-t border-slate-100 bg-[#F8FAFC] px-3.5 py-3">
          <button type="button" onClick={(event) => { event.stopPropagation(); setMiniAppOpen(true); }} className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2.5 text-[10.5px] font-black text-slate-700 transition-transform active:scale-[0.97]">
            <Smartphone className="h-3.5 w-3.5 text-slate-500" />
            打开小程序
          </button>
          <button type="button" onClick={(event) => { event.stopPropagation(); setShareOpen(true); }} className="flex items-center justify-center gap-1.5 rounded-xl bg-black py-2.5 text-[10.5px] font-black text-[#CCFF00] shadow-[0_2px_0_#000] transition-transform active:scale-[0.97]">
            <Share2 className="h-3.5 w-3.5" />
            分享
          </button>
          <button type="button" onClick={(event) => { event.stopPropagation(); onOpen(); }} className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2.5 text-[10.5px] font-black text-slate-700 transition-transform active:scale-[0.97]">
            <LayoutGrid className="h-3.5 w-3.5 text-slate-500" />
            管理
          </button>
        </div>
      )}
      {miniAppOpen && <ProjectMiniAppShell projectId={project.id} onBack={() => setMiniAppOpen(false)} />}
      {shareOpen && <ShareModal project={project} mode="fans" onClose={() => setShareOpen(false)} />}
    </motion.article>
  );
}

// 申请记录卡：授权时间线（申请授权→授权审核→授权开通→配置上线）
function ApplicationCard({ record, project, onOpen, onEnter, onApprove }: { record: ApplicationRecord; project: Project; onOpen: () => void; onEnter: () => void; onApprove: () => void }) {
  const pending = record.status === 'pending';
  const supply = mainSupplyMethod(project);
  const isNewlyOpened = !pending && project.currentPerformance?.currentLevel === '新开通';
  // 时间线阶段：审核中 → 卡在"授权审核"；已授权未配置 → 卡在"配置上线"；已配置 → 全部完成
  const timelineStage: 'review' | 'firstOrder' | 'done' = pending ? 'review' : isNewlyOpened ? 'firstOrder' : 'done';

  return (
    <motion.article layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-[22px] border bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)]">
      <button type="button" onClick={onOpen} className="flex w-full items-start gap-3 px-3.5 pt-3.5 text-left">
        <div className={['flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl', pending ? 'bg-[#FFF1D9] text-[#B85D00]' : 'bg-black text-[#CCFF00]'].join(' ')}>
          {pending ? <Clock className="h-5 w-5" /> : <BriefcaseBusiness className="h-5 w-5" />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h2 className="truncate text-[15px] font-black text-slate-900">{project.name}</h2>
            <span className={['shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-black', pending ? 'bg-[#FFF1D9] text-[#B85D00]' : isNewlyOpened ? 'bg-[#E7FFC3] text-[#4C7200]' : 'bg-[#E7FFC3] text-[#4C7200]'].join(' ')}>{pending ? '授权审核中' : isNewlyOpened ? '已授权' : '已开通'}</span>
            {record.tierName && <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-black text-slate-600">{record.tierName}</span>}
          </div>
          <p className="mt-1 truncate text-[11px] font-bold text-slate-500">{project.slogan} · {project.category}</p>
          <p className="mt-1 text-[10px] font-medium text-slate-400">申请时间 {record.submittedAt}{record.paidAmount ? ' · 已支付授权费 ¥' + formatAmount(record.paidAmount) : ''} · 供货方 {project.supplier}</p>
        </div>
        <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
      </button>
      <div className="mt-2.5 border-y border-slate-100 py-1">
        <TimelineRow stage={timelineStage} />
      </div>
      <div className="flex items-center gap-2 bg-[#F8FAFC] px-3.5 py-3">
        <p className="min-w-0 flex-1 truncate text-[11px] font-bold text-slate-500">
          {pending ? '授权审核中，通过后进入配置上线' : isNewlyOpened ? '去配置上线，完成选品与上架' : supply.label + ' · 进入项目继续经营'}
        </p>
        {pending ? (
          <button type="button" onClick={(event) => { event.stopPropagation(); onApprove(); }} className="flex shrink-0 items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-[11px] font-black text-slate-700"><CheckCircle2 className="h-3.5 w-3.5 text-[#4C7200]" />通过审核</button>
        ) : isNewlyOpened ? (
          <button type="button" onClick={(event) => { event.stopPropagation(); onEnter(); }} className="flex shrink-0 items-center gap-1 rounded-xl bg-black px-3 py-2 text-[11px] font-black text-[#CCFF00]"><ShoppingCart className="h-3.5 w-3.5" />去配置上线</button>
        ) : (
          <button type="button" onClick={(event) => { event.stopPropagation(); onEnter(); }} className="flex shrink-0 items-center gap-1 rounded-xl bg-black px-3 py-2 text-[11px] font-black text-[#CCFF00]"><ShoppingCart className="h-3.5 w-3.5" />进入项目</button>
        )}
      </div>
    </motion.article>
  );
}

// 授权时间线：申请授权 → 授权审核 → 授权开通 → 配置上线
function TimelineRow({ stage }: { stage: 'review' | 'firstOrder' | 'done' }) {
  const steps = ['申请授权', '授权审核', '授权开通', '配置上线'];
  const currentIdx = stage === 'review' ? 1 : stage === 'firstOrder' ? 3 : 4;
  return (
    <div className="flex items-center px-3 py-2">
      {steps.map((label, index) => {
        const state = index < currentIdx ? 'done' : index === currentIdx ? 'current' : 'todo';
        return (
          <React.Fragment key={label}>
            {index > 0 && <div className={['h-0.5 flex-1 rounded-full', index <= currentIdx - 1 || (index === currentIdx && state !== 'todo') ? 'bg-[#4C7200]/40' : 'bg-slate-200'].join(' ')} />}
            <div className="flex w-11 flex-col items-center gap-1">
              <div className={['flex h-5 w-5 items-center justify-center rounded-full', state === 'done' ? 'bg-[#E7FFC3] text-[#4C7200]' : state === 'current' ? 'bg-black text-[#CCFF00]' : 'border border-slate-300 bg-white'].join(' ')}>
                {state === 'done' && <Check className="h-3 w-3" />}
                {state === 'current' && <span className="h-1.5 w-1.5 rounded-full bg-[#CCFF00]" />}
              </div>
              <span className={['text-[9px] font-black', state === 'todo' ? 'text-slate-400' : 'text-slate-700'].join(' ')}>{label}</span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

// 项目封面占位：用渐变+装饰元素模拟真实封面图，后续替换为项目真实封面
function projectCover(project: Project) {
  const covers = [
    { bg: 'linear-gradient(135deg, #0F2027 0%, #203A43 50%, #2C5364 100%)', glow: '#38BDF8', glyph: '便利店' },
    { bg: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)', glow: '#818CF8', glyph: '教育' },
    { bg: 'linear-gradient(135deg, #134E5E 0%, #71B280 100%)', glow: '#6EE7B7', glyph: '营养' },
    { bg: 'linear-gradient(135deg, #3C1053 0%, #5B2A86 50%, #2D1B4E 100%)', glow: '#D8B4FE', glyph: '知识' },
    { bg: 'linear-gradient(135deg, #2B0F0E 0%, #7B1E1E 50%, #1A0606 100%)', glow: '#F87171', glyph: 'AI' },
    { bg: 'linear-gradient(135deg, #1B2838 0%, #2A4759 50%, #0D1B2A 100%)', glow: '#60A5FA', glyph: '广告' },
    { bg: 'linear-gradient(135deg, #1C1C1C 0%, #404040 50%, #121212 100%)', glow: '#FBBF24', glyph: '媒体' },
    { bg: 'linear-gradient(135deg, #1E3A2F 0%, #2D5A45 50%, #0F1F17 100%)', glow: '#A3E635', glyph: 'IP' },
  ];
  const score = [...project.id].reduce((total, char) => total + char.charCodeAt(0), 0);
  return covers[score % covers.length];
}

// 发现项目卡：横版封面海报风格（占位封面，后续替换真实图）
function DiscoverProjectPoster({ project, agentLevel, onOpen, onApply, onViewApplication }: { project: Project; agentLevel: number; onOpen: () => void; onApply: () => void; onViewApplication: () => void }) {
  const isLocked = isProjectLocked(project, agentLevel);
  const isPending = getApplicationStatus(project.id) === 'pending';
  const audience = project.audience;
  const isOfficial = project.ownership === 'official';
  const cover = projectCover(project);
  const isHot = (audience?.matchRate ?? 0) >= 80;
  const accessLabel = isOfficial
    ? '免授权推广'
    : isLocked
      ? 'Lv' + project.minLevel + ' 解锁'
      : project.firstPurchaseRequirement
        ? '首采 ' + project.firstPurchaseRequirement.quantity + project.firstPurchaseRequirement.unit
        : '系统费 ¥' + formatAmount(project.openFee ?? 0) + '/年';
  const ctaLabel = isPending
    ? '查看申请'
    : isLocked
      ? '查看条件'
      : isOfficial
        ? '申请推广'
        : project.authorizationType === 'agency' ? '申请经销权' : project.authorizationType === 'store' ? '申请开店权' : '申请开通';
  const tagChips = [project.category, ...(audience?.tags.slice(0, 2) ?? [])].filter(Boolean).slice(0, 3);
  const recruitment = project.recruitment;
  const remainingSlots = recruitment ? Math.max(0, recruitment.agentSlots - recruitment.agentsJoined) : 0;
  const slotsPct = recruitment ? Math.round((remainingSlots / recruitment.agentSlots) * 100) : 100;
  const slotsColor = remainingSlots === 0 ? 'text-slate-400' : slotsPct <= 15 ? 'text-[#FF9500]' : 'text-[#4C7200]';
  const incomeText = audience ? '¥' + formatAmount(audience.monthlyIncome[0]) + '-' + formatAmount(audience.monthlyIncome[1]) : '';

  return (
    <motion.article layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onClick={onOpen} className={['group cursor-pointer overflow-hidden rounded-[22px] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.1)]', isLocked ? 'opacity-80' : ''].join(' ')}>
      {/* 封面区：占位渐变封面 + 装饰图形 + 文字浮层 */}
      <div className="relative h-[176px] w-full overflow-hidden" style={{ background: cover.bg }}>
        {/* 装饰：大字形水印 + 光晕 */}
        <div className="pointer-events-none absolute -right-6 -top-8 select-none text-[88px] font-black tracking-[-0.06em] text-white/[0.06]">{cover.glyph}</div>
        <div className="pointer-events-none absolute -bottom-12 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-25 blur-2xl" style={{ backgroundColor: cover.glow }} />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_55%)]" />

        {/* 顶部标签：HOT + 类目 */}
        <div className="absolute left-3 right-3 top-3 flex flex-wrap items-center gap-1.5">
          {isHot && (
            <span className="inline-flex items-center gap-0.5 rounded-md bg-[#FF3B30] px-1.5 py-0.5 text-[9px] font-black text-white shadow-sm">
              <Zap className="h-2.5 w-2.5 fill-current" />
              HOT
            </span>
          )}
          {tagChips.map((chip) => (
            <span key={chip} className="rounded-md bg-black/35 px-1.5 py-0.5 text-[9px] font-black text-white/90 backdrop-blur-sm">{chip}</span>
          ))}
        </div>

        {/* 底部渐变遮罩 + 文案 + 箭头按钮 */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3 pb-3 pt-10">
          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h2 className="truncate text-[18px] font-black leading-tight tracking-[-0.02em] text-white">{project.name}</h2>
                {project.slogan && <span className="shrink-0 rounded bg-[#CCFF00] px-1.5 py-0.5 text-[8px] font-black text-black">{project.slogan}</span>}
              </div>
              <p className="mt-1 truncate text-[10px] font-medium text-white/70">{project.description}</p>
            </div>
            <button type="button" onClick={(event) => { event.stopPropagation(); onOpen(); }} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-transform active:scale-90">
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 右下角荧光绿角标：匹配度 */}
        <div className="absolute bottom-10 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#CCFF00] text-[10px] font-black text-black shadow-lg">
          {audience ? audience.matchRate + '%' : '·'}
        </div>
      </div>

      {/* 底部信息条：门槛 + 月收益 + 名额 + CTA */}
      <div className="flex items-center gap-2 px-3 py-2.5">
        <span className="shrink-0 rounded-md bg-black/5 px-1.5 py-0.5 text-[9px] font-black text-black/55">{accessLabel}</span>
        {incomeText && <span className="shrink-0 truncate text-[9px] font-black text-slate-700">月收 {incomeText}</span>}
        {recruitment ? (
          <span className={['shrink-0 truncate text-[9px] font-black', slotsColor].join(' ')}>剩{remainingSlots}/{recruitment.agentSlots}席</span>
        ) : null}
        <p className="min-w-0 flex-1 truncate text-[9px] font-bold text-slate-400">{isLocked ? '升级解锁' : '审核后上线'}</p>
        <button type="button" onClick={(event) => { event.stopPropagation(); isPending ? onViewApplication() : isLocked ? onOpen() : onApply(); }} className={['shrink-0 rounded-lg px-3 py-1.5 text-[10px] font-black transition-transform active:scale-95', isPending || isLocked ? 'border border-slate-200 bg-white text-slate-700' : 'bg-black text-[#CCFF00] shadow-[0_2px_0_#000]'].join(' ')}>
          {ctaLabel}
        </button>
      </div>
    </motion.article>
  );
}

function SummaryMetric({ label, value, emphasis }: { label: string; value: string; emphasis?: boolean }) {
  return <div className="min-w-0 px-2 first:pl-0 last:pr-0">
    <p className="text-[9px] font-bold text-white/45">{label}</p>
    <p className={['mt-1 truncate text-[14px] font-black', emphasis ? 'text-[#CCFF00]' : 'text-white'].join(' ')}>{value}</p>
  </div>;
}

function Metric({ label, value, bordered, emphasis }: { label: string; value: string; bordered?: boolean; emphasis?: boolean }) {
  return <div className={['min-w-0 px-2 first:pl-0 last:pr-0', bordered ? 'border-l border-slate-100' : ''].join(' ')}><p className="text-[9px] font-bold text-slate-400">{label}</p><p className={['mt-1 truncate text-[13px] font-black', emphasis ? 'text-[#4C7200]' : 'text-slate-800'].join(' ')}>{value}</p></div>;
}

function EmptyState({ title, description, actionLabel, onAction }: { title: string; description: string; actionLabel: string; onAction: () => void }) {
  return <div className="relative overflow-hidden rounded-[26px] border border-black/10 bg-white/80 px-5 py-12 text-center shadow-[0_14px_35px_rgba(0,0,0,0.05)] backdrop-blur"><div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent" /><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-black text-[#CCFF00]"><Store className="h-5 w-5" /></div><h2 className="mt-4 text-[16px] font-black tracking-[-0.03em] text-black">{title}</h2><p className="mx-auto mt-1.5 max-w-[230px] text-[11px] font-medium leading-5 text-black/40">{description}</p><button type="button" onClick={onAction} className="mt-5 rounded-full bg-[#CCFF00] px-5 py-2.5 text-[11px] font-black text-black shadow-[0_5px_0_#000] active:translate-y-0.5 active:shadow-[0_3px_0_#000]">{actionLabel}</button></div>;
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 0 }).format(value);
}
