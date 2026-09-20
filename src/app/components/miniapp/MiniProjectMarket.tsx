import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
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
import { ApplyFlowModal, getProjectMiniAppBrand, ProjectMiniProgram, ShareModal } from './MiniProjectDetail';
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
              {tab.id === 'mine' && (joinedProjects.length + pendingCount) > 0 && <span className={['rounded-full px-1.5 text-[10px] font-black', activeView === tab.id ? 'bg-[#CCFF00] text-black' : 'bg-slate-100 text-slate-500'].join(' ')}>{joinedProjects.length + pendingCount}</span>}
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
  const brand = getProjectMiniAppBrand(project);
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
      {miniAppOpen && <ProjectMiniProgram project={project} brand={brand} onClose={() => setMiniAppOpen(false)} />}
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

// 发现项目卡：统一列表卡——归属徽章 + 匹配度 + 变现数据 + 智能CTA直达申请
function DiscoverProjectPoster({ project, agentLevel, onOpen, onApply, onViewApplication }: { project: Project; agentLevel: number; onOpen: () => void; onApply: () => void; onViewApplication: () => void }) {
  const isLocked = isProjectLocked(project, agentLevel);
  const isPending = getApplicationStatus(project.id) === 'pending';
  const audience = project.audience;
  const highMatch = (audience?.matchRate ?? 0) >= 80;
  const recruitment = project.recruitment;
  const isOfficial = project.ownership === 'official';
  // 归属徽章：官方（推广分成）vs 自营（系统费 / 进货门槛 / 等级锁定）
  const ownershipBadge = isOfficial
    ? '官方 · 推广分成'
    : isLocked
      ? '自营 · 需Lv' + project.minLevel + '解锁'
      : project.firstPurchaseRequirement
        ? '自营 · 进货' + project.firstPurchaseRequirement.quantity + '件拿授权'
        : '自营 · 系统费¥' + formatAmount(project.openFee ?? 0) + '/年';
  // 智能CTA：按申请权限直达申请弹窗，锁定/审核中则查看条件
  const ctaLabel = isPending
    ? '查看申请'
    : isLocked
      ? '查看条件'
      : isOfficial
        ? '申请推广'
        : project.authorizationType === 'agency' ? '申请经销权' : project.authorizationType === 'store' ? '申请开店权' : '申请开通小程序';
  const footerHint = isPending ? '已提交申请，等待上游审核' : isLocked ? '升级 Boss Lv' + project.minLevel + ' 后开放申请' : '供货方 · ' + project.supplier;

  return (
    <motion.article layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onClick={onOpen} className={['cursor-pointer overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)]', isLocked ? 'opacity-75' : ''].join(' ')}>
      {/* 头部：名称 + 归属徽章 + 匹配度 */}
      <div className="flex items-center gap-2 px-3.5 pt-2.5">
        <h2 className="min-w-0 flex-1 truncate text-[15px] font-black text-slate-900">{project.name}</h2>
        <span className={['shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-black', isOfficial ? 'bg-slate-900 text-[#CCFF00]' : 'border border-slate-200 bg-[#F8FAFC] text-slate-500'].join(' ')}>{ownershipBadge}</span>
        {audience && (
          <span className={['shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-black', highMatch ? 'bg-[#E7FFC3] text-[#4C7200]' : 'bg-[#FFF1D9] text-[#B85D00]'].join(' ')}>{audience.matchRate}% 匹配</span>
        )}
      </div>
      {/* 项目介绍 */}
      <p className="mt-1 truncate px-3.5 text-[11px] font-medium text-slate-500">{project.description}</p>

      {/* 适合B端 + C端客群 */}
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

      {/* 变现预估 + 渠道位 + 用户位：一行三列 */}
      {audience && recruitment && (
        <div className="mx-3.5 mt-1.5 grid grid-cols-[1.2fr_1fr_1fr] divide-x divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
          <div className="min-w-0 bg-black px-1.5 py-2 text-center">
            <p className="truncate text-[12px] font-black text-[#CCFF00]">¥{formatAmount(audience.monthlyIncome[0])}-{formatAmount(audience.monthlyIncome[1])}</p>
            <p className="mt-0.5 truncate text-[10px] font-bold text-white/45">{formatAmount(audience.followersBase / 10000)}万粉 · 月变现</p>
          </div>
          <SlotCell label="渠道位" joined={recruitment.agentsJoined} total={recruitment.agentSlots} />
          <SlotCell label="用户位" joined={recruitment.usersJoined} total={recruitment.userSlots} />
        </div>
      )}
      {isLocked && (
        <div className="mx-3.5 mt-1.5 rounded-xl bg-[#F8FAFC] px-2.5 py-1.5">
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
            <span>当前 Boss Lv{agentLevel}</span>
            <span className="text-slate-400">升级 Lv{project.minLevel} 解锁申请</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-black" style={{ width: Math.min(100, Math.round((agentLevel / project.minLevel) * 100)) + '%' }} />
          </div>
        </div>
      )}

      {/* 底部：提示 + 智能CTA（可申请直达弹窗） */}
      <div className="mb-2.5 mt-1.5 flex items-center gap-2 px-3.5">
        <p className="min-w-0 flex-1 truncate text-[11px] font-bold text-slate-500">{footerHint}</p>
        <button
          type="button"
          onClick={(event) => { event.stopPropagation(); isPending ? onViewApplication() : isLocked ? onOpen() : onApply(); }}
          className={['shrink-0 rounded-xl px-4 py-2 text-[11px] font-black', isPending || isLocked ? 'border border-slate-300 bg-white text-slate-700' : 'bg-black text-[#CCFF00] shadow-[0_2px_0_#000]'].join(' ')}
        >
          {ctaLabel}
        </button>
      </div>
    </motion.article>
  );
}

// 招募名额列：⚡限量 + 已招募/总量 + 剩余（少则橙色紧迫、满则灰）
function SlotCell({ label, joined, total }: { label: string; joined: number; total: number }) {
  const remaining = Math.max(0, total - joined);
  const scarce = total > 0 && remaining / total <= 0.15 && remaining > 0;
  const full = remaining === 0;
  return (
    <div className="min-w-0 px-1.5 py-2 text-center">
      <p className="truncate text-[12px] font-black text-slate-900">{formatAmount(joined)}<span className="text-slate-400">/{formatAmount(total)}</span></p>
      <p className="mt-0.5 flex items-center justify-center gap-0.5 text-[10px] font-bold text-slate-400">
        <Zap className={['h-2.5 w-2.5 shrink-0', scarce ? 'text-[#B85D00]' : 'text-slate-400'].join(' ')} />
        <span className="truncate">{label}</span>
        <span className={['shrink-0 font-black', full ? 'text-slate-300' : scarce ? 'text-[#B85D00]' : 'text-[#4C7200]'].join(' ')}>
          {full ? '已满' : scarce ? '仅剩' + formatAmount(remaining) + '席' : '剩' + formatAmount(remaining)}
        </span>
      </p>
    </div>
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
  return <div className="rounded-[22px] border border-dashed border-slate-300 bg-white px-5 py-12 text-center"><Store className="mx-auto h-7 w-7 text-slate-300" /><h2 className="mt-3 text-[15px] font-black text-slate-800">{title}</h2><p className="mx-auto mt-1 max-w-[220px] text-[11px] font-medium leading-5 text-slate-400">{description}</p><button type="button" onClick={onAction} className="mt-4 rounded-xl bg-black px-4 py-2.5 text-[11px] font-black text-[#CCFF00]">{actionLabel}</button></div>;
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 0 }).format(value);
}
