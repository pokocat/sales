import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CircleDollarSign,
  Factory,
  FileText,
  LayoutPanelTop,
  Megaphone,
  Package,
  Palette,
  Share2,
  ShoppingCart,
  Sparkles,
  Store,
  Truck,
  Users,
  Wallet,
  Warehouse,
} from 'lucide-react';

type PlatformPage =
  | 'products'
  | 'product-audit'
  | 'product-library'
  | 'product-upload'
  | 'purchase'
  | 'cloud-warehouse'
  | 'platform-mode'
  | 'platform-settings'
  | 'marketing-materials'
  | 'activity-management'
  | 'suppliers'
  | 'ai-config-center'
  | 'ai-operator'
  | 'dealers'
  | 'orders'
  | 'finance'
  | 'statistics';

export type PlatformScheme = 'center' | 'flow' | 'dispatch';

interface PlatformOperationsFlowProps {
  onNavigate: (page: PlatformPage) => void;
  scheme: PlatformScheme;
}

interface ModuleItem {
  label: string;
  description: string;
  page: PlatformPage;
  icon: typeof Package;
  badge?: string;
}

interface BusinessCenter {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: typeof Package;
  modules: ModuleItem[];
}

const businessCenters: BusinessCenter[] = [
  {
    id: 'source',
    step: '01',
    title: '货源供给',
    description: '招募、供应商、货盘与结算',
    icon: Factory,
    modules: [
      { label: '招募配置', description: '平台招商与分润规则', page: 'platform-mode', icon: Users, badge: '佣' },
      { label: '供应商管理', description: '入驻审核与协同', page: 'suppliers', icon: Users, badge: '12' },
      { label: '货盘中心', description: '商品审核与准入', page: 'product-audit', icon: Package, badge: '12' },
      { label: '供应结算', description: '供货账款处理', page: 'finance', icon: Wallet, badge: '9' },
    ],
  },
  {
    id: 'ready',
    step: '02',
    title: '销售准备',
    description: '采购、云仓、上架、装修与模式',
    icon: Store,
    modules: [
      { label: '进货采购', description: '平台项目化采购', page: 'purchase', icon: ShoppingCart },
      { label: '云仓管理', description: '库存与履约协同', page: 'cloud-warehouse', icon: Warehouse },
      { label: '上架配置', description: '商品配置与发布', page: 'product-upload', icon: Store },
      { label: '平台装修', description: '页面与 AI 流程配置', page: 'ai-config-center', icon: Palette },
      { label: '模式配置', description: '层级与权益规则', page: 'platform-settings', icon: LayoutPanelTop },
    ],
  },
  {
    id: 'growth',
    step: '03',
    title: '营销推广',
    description: '营销、素材、活动与分销',
    icon: Megaphone,
    modules: [
      { label: '营销中心', description: '营销任务与策略', page: 'ai-operator', icon: Sparkles, badge: 'AI' },
      { label: '推广素材', description: 'AI 生成营销素材', page: 'marketing-materials', icon: Share2 },
      { label: '活动管理', description: '营销任务与活动编排', page: 'activity-management', icon: FileText, badge: '2' },
      { label: '分销裂变', description: '渠道招募与分销运营', page: 'dealers', icon: Users },
    ],
  },
  {
    id: 'operate',
    step: '04',
    title: '日常运营',
    description: '渠道商、订单、数据与资金',
    icon: LayoutPanelTop,
    modules: [
      { label: '订单处理', description: '履约与售后', page: 'orders', icon: Truck, badge: '15' },
      { label: '资金结算', description: '渠道与供应结算', page: 'finance', icon: CircleDollarSign, badge: '9' },
      { label: '数据分析', description: '经营复盘与洞察', page: 'statistics', icon: BarChart3 },
    ],
  },
];

function ModuleButton({ module, onNavigate, compact = false }: { module: ModuleItem; onNavigate: (page: PlatformPage) => void; compact?: boolean }) {
  const Icon = module.icon;

  return (
    <button
      type="button"
      onClick={() => onNavigate(module.page)}
      className={`group relative flex min-w-0 items-start gap-3 text-left transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D900] ${compact ? 'p-3' : 'p-4'}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 group-hover:bg-[#CCFF00] group-hover:text-black">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-slate-900">{module.label}</span>
        <span className="mt-1 block truncate text-xs text-slate-500">{module.description}</span>
      </span>
      {module.badge && <span className="rounded-full bg-[#CCFF00] px-1.5 py-0.5 text-[10px] font-bold text-black">{module.badge}</span>}
    </button>
  );
}

function CenterControl({ onNavigate }: { onNavigate: (page: PlatformPage) => void }) {
  const [activeCenterId, setActiveCenterId] = useState('source');
  const activeCenter = businessCenters.find((center) => center.id === activeCenterId) ?? businessCenters[0];

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
      <section className="grid gap-3 sm:grid-cols-2">
        {businessCenters.map((center) => {
          const Icon = center.icon;
          const isActive = center.id === activeCenter.id;
          return (
            <button
              key={center.id}
              type="button"
              onClick={() => setActiveCenterId(center.id)}
              className={`relative min-h-44 overflow-hidden rounded-[22px] border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] ${
                isActive ? 'border-[#CCFF00] bg-[#CCFF00] text-black' : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400'
              }`}
            >
              <span className={`text-xs font-bold ${isActive ? 'text-black/55' : 'text-slate-400'}`}>CENTER {center.step}</span>
              <Icon className="mt-8 h-7 w-7" />
              <p className="mt-3 text-lg font-bold">{center.title}</p>
              <p className={`mt-1 text-xs ${isActive ? 'text-black/60' : 'text-slate-500'}`}>{center.description}</p>
              <ArrowRight className="absolute bottom-5 right-5 h-5 w-5" />
            </button>
          );
        })}
      </section>

      <aside className="overflow-hidden rounded-[22px] border border-slate-200 bg-white">
        <div className="border-b border-slate-100 px-5 py-4">
          <p className="text-xs font-semibold text-lime-700">当前中心</p>
          <h2 className="mt-1 text-lg font-bold text-slate-950">{activeCenter.title}</h2>
          <p className="mt-1 text-xs text-slate-500">{activeCenter.description}</p>
        </div>
        <div className="divide-y divide-slate-100">
          {activeCenter.modules.map((module) => <ModuleButton key={module.label} module={module} onNavigate={onNavigate} />)}
        </div>
      </aside>
    </div>
  );
}

function FlowCockpit({ onNavigate }: { onNavigate: (page: PlatformPage) => void }) {
  const [activeCenterId, setActiveCenterId] = useState('source');
  const activeCenter = businessCenters.find((center) => center.id === activeCenterId) ?? businessCenters[0];

  return (
    <div className="space-y-5">
      <nav className="grid overflow-hidden rounded-[22px] border border-slate-200 bg-white sm:grid-cols-4" aria-label="平台运营流程">
        {businessCenters.map((center, index) => {
          const Icon = center.icon;
          const isActive = center.id === activeCenter.id;
          return (
            <button
              key={center.id}
              type="button"
              onClick={() => setActiveCenterId(center.id)}
              className={`relative min-h-32 border-b border-slate-100 p-5 text-left sm:border-b-0 sm:border-r sm:last:border-r-0 ${isActive ? 'bg-[#CCFF00] text-black' : 'text-slate-900 hover:bg-slate-50'}`}
            >
              <span className={`text-xs font-bold ${isActive ? 'text-black/55' : 'text-slate-400'}`}>STEP {index + 1}</span>
              <div className="mt-5 flex items-center gap-3">
                <Icon className="h-5 w-5" />
                <span className="text-sm font-bold">{center.title}</span>
              </div>
            </button>
          );
        })}
      </nav>

      <section className="overflow-hidden rounded-[22px] border border-slate-200 bg-white">
        <div className="flex flex-col gap-2 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold text-lime-700">STEP {activeCenter.step}</p>
            <h2 className="mt-1 text-xl font-bold text-slate-950">{activeCenter.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{activeCenter.description}</p>
          </div>
          <p className="text-xs text-slate-400">选择图标继续处理</p>
        </div>
        <div className="grid divide-y divide-slate-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {activeCenter.modules.map((module) => <ModuleButton key={module.label} module={module} onNavigate={onNavigate} compact />)}
        </div>
      </section>
    </div>
  );
}

function DispatchBoard({ onNavigate }: { onNavigate: (page: PlatformPage) => void }) {
  const urgentTasks = useMemo(() => [
    { title: '商品审核', detail: '12 个供品等待准入', page: 'product-audit' as PlatformPage, icon: CheckCircle2, urgency: '高优先级' },
    { title: '订单处理', detail: '15 笔订单需要履约', page: 'orders' as PlatformPage, icon: FileText, urgency: '高优先级' },
    { title: '供应结算', detail: '9 笔账款待确认', page: 'finance' as PlatformPage, icon: Wallet, urgency: '今日完成' },
  ], []);

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
      <section className="overflow-hidden rounded-[22px] border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <p className="text-xs font-bold text-lime-700">TODAY'S FOCUS</p>
            <h2 className="mt-1 text-xl font-bold text-slate-950">今日运营调度</h2>
          </div>
          <span className="rounded-full bg-[#CCFF00] px-3 py-1 text-xs font-bold text-black">29 项待推进</span>
        </div>
        <div className="divide-y divide-slate-100">
          {urgentTasks.map((task) => {
            const Icon = task.icon;
            return (
              <button key={task.title} type="button" onClick={() => onNavigate(task.page)} className="flex w-full items-center gap-4 px-6 py-5 text-left hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D900]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lime-700"><Icon className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-slate-900">{task.title}</span><span className="mt-1 block text-xs text-slate-500">{task.detail}</span></span>
                <span className="hidden text-xs text-lime-700 sm:block">{task.urgency}</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </button>
            );
          })}
        </div>
      </section>

      <aside className="rounded-[22px] border border-slate-200 bg-white p-4">
        <p className="px-2 pb-3 text-xs font-bold text-slate-400">业务中心</p>
        <div className="grid grid-cols-2 gap-2">
          {businessCenters.map((center) => {
            const Icon = center.icon;
            const target = center.modules[0];
            return (
              <button key={center.id} type="button" onClick={() => onNavigate(target.page)} className="rounded-2xl bg-slate-50 p-4 text-left text-slate-800 hover:bg-[#CCFF00] hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D900]">
                <Icon className="h-5 w-5" />
                <span className="mt-5 block text-xs font-bold">{center.title}</span>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}

export function PlatformOperationsFlow({ onNavigate, scheme }: PlatformOperationsFlowProps) {
  const schemeLabel = {
    center: '集合总控台',
    flow: '流程驾驶舱',
    dispatch: '智能调度台',
  }[scheme];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F7F9] p-5 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-5">
        <header className="overflow-hidden rounded-[26px] border border-slate-200 bg-white text-slate-950 shadow-sm">
          <div className="flex flex-col gap-5 p-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-lime-700"><span className="h-2 w-2 rounded-full bg-[#A3D900]" />平台终端 / E 模版</div>
              <h1 className="mt-3 text-2xl font-black lg:text-3xl">平台运营中枢</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">按货源供给、销售准备、营销推广、日常运营归集平台业务。</p>
            </div>
            <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50 text-center">
              <div className="px-4 py-3"><p className="text-xs text-slate-500">业务中心</p><p className="mt-1 text-lg font-bold">8</p></div>
              <div className="px-4 py-3"><p className="text-xs text-slate-500">今日待办</p><p className="mt-1 text-lg font-bold">29</p></div>
              <div className="px-4 py-3"><p className="text-xs text-slate-500">经营预警</p><p className="mt-1 text-lg font-bold text-lime-700">4</p></div>
            </div>
          </div>
        </header>

        <section aria-label={schemeLabel}>
          {scheme === 'center' && <CenterControl onNavigate={onNavigate} />}
          {scheme === 'flow' && <FlowCockpit onNavigate={onNavigate} />}
          {scheme === 'dispatch' && <DispatchBoard onNavigate={onNavigate} />}
        </section>
      </div>
    </div>
  );
}
