import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  ClipboardList,
  Home,
  Package,
  Search,
  ShoppingBag,
  Sparkles,
  User,
} from 'lucide-react';
import {
  projectMarketData,
  projectMiniAppConfigs,
  type ProjectMiniAppConfig,
  type ProjectMiniAppTab,
} from './projectData';

interface ProjectMiniAppShellProps {
  projectId: string;
  onBack: () => void;
}

export function ProjectMiniAppShell({ projectId, onBack }: ProjectMiniAppShellProps) {
  const [activeTab, setActiveTab] = useState<ProjectMiniAppTab>('home');
  const config = projectMiniAppConfigs[projectId];
  const project = projectMarketData.find((item) => item.id === projectId);

  if (!config || !project || !config.enabled) {
    return <UnavailableProjectMiniApp config={config} projectName={project?.name} onBack={onBack} />;
  }

  return (
    <div className="min-h-full bg-[#f4f5f0] pb-20" style={{ '--project-accent': config.accentColor } as React.CSSProperties}>
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 text-white" style={{ backgroundColor: config.primaryColor }}>
        <button type="button" onClick={onBack} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 active:bg-white/20" aria-label="返回项目详情">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="text-center">
          <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/50">独立项目小程序</p>
          <h1 className="mt-0.5 text-[15px] font-black">{config.name}</h1>
        </div>
        <span className="h-9 w-9 rounded-full" style={{ backgroundColor: config.accentColor }} />
      </header>

      {activeTab === 'home' && (config.homeModule === 'retail' ? <RetailHome config={config} /> : <GenericHome config={config} project={project} />)}
      {activeTab === 'catalog' && <CatalogPage config={config} project={project} />}
      {activeTab === 'orders' && <PlaceholderPage icon={ClipboardList} title="订单中心" text="项目订单将在这里独立管理" accent={config.accentColor} />}
      {activeTab === 'profile' && <PlaceholderPage icon={User} title="我的项目" text="推广资料、收益与项目设置" accent={config.accentColor} />}

      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-black/10 bg-white/95 px-3 py-2 backdrop-blur" aria-label="项目小程序导航">
        <div className="mx-auto grid max-w-[520px] grid-cols-4 gap-1">
          {config.tabs.map((tab) => {
            const Icon = tab.id === 'home' ? Home : tab.id === 'catalog' ? ShoppingBag : tab.id === 'orders' ? ClipboardList : User;
            const selected = activeTab === tab.id;
            return (
              <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-black transition-colors" style={{ color: selected ? config.primaryColor : '#94a3b8', backgroundColor: selected ? `${config.accentColor}55` : 'transparent' }}>
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function RetailHome({ config }: { config: ProjectMiniAppConfig }) {
  return (
    <main className="mx-auto max-w-[520px] px-4 pb-5 pt-4">
      <section className="overflow-hidden rounded-[26px] p-5 text-white shadow-[0_16px_30px_rgba(0,0,0,0.16)]" style={{ backgroundColor: config.primaryColor }}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex rounded-full px-2.5 py-1 text-[9px] font-black text-black" style={{ backgroundColor: config.accentColor }}>财运便利店</span>
            <h2 className="mt-5 max-w-[250px] text-[27px] font-black leading-tight">{config.homeTitle}</h2>
            <p className="mt-2 text-[11px] font-bold text-white/55">{config.homeSubtitle}</p>
          </div>
          <Sparkles className="h-5 w-5" style={{ color: config.accentColor }} />
        </div>
        <button type="button" className="mt-7 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[11px] font-black text-black" style={{ backgroundColor: config.accentColor }}>
          查看今日精选
          <ChevronRight className="h-4 w-4" />
        </button>
      </section>
      <section className="mt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-black text-slate-900">今日精选</h2>
          <button type="button" className="text-[10px] font-black text-slate-400">全部商品</button>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {['社区热销组合', '早餐轻食专区', '家庭囤货清单', '便利生活好物'].map((item, index) => (
            <article key={item} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="flex h-28 items-center justify-center" style={{ background: index % 2 === 0 ? `linear-gradient(135deg, ${config.accentColor}, #f7ffd9)` : 'linear-gradient(135deg, #e8e9e2, #ffffff)' }}>
                <Package className="h-9 w-9 text-black/70" />
              </div>
              <div className="p-3"><p className="truncate text-[11px] font-black text-slate-800">{item}</p><p className="mt-1 text-[9px] font-bold text-slate-400">精选商品 · 即刻推广</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="mt-5 rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2"><Search className="h-4 w-4 text-slate-400" /><p className="text-[12px] font-black text-slate-800">搜索商品或生活场景</p></div>
      </section>
    </main>
  );
}

function GenericHome({ config, project }: { config: ProjectMiniAppConfig; project: (typeof projectMarketData)[number] }) {
  const highlights = [project.category, `${project.productsCount} 个项目内容`, project.slogan];
  return (
    <main className="mx-auto max-w-[520px] px-4 pb-5 pt-4">
      <section className="overflow-hidden rounded-[26px] p-5 text-white shadow-[0_16px_30px_rgba(0,0,0,0.14)]" style={{ background: `linear-gradient(135deg, ${config.primaryColor}, ${config.primaryColor}dd)` }}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex rounded-full px-2.5 py-1 text-[9px] font-black text-white" style={{ backgroundColor: config.accentColor }}>{project.category}</span>
            <h2 className="mt-5 max-w-[260px] text-[26px] font-black leading-tight">{config.homeTitle}</h2>
            <p className="mt-2 text-[11px] font-bold text-white/60">{config.homeSubtitle}</p>
          </div>
          <Sparkles className="h-5 w-5" style={{ color: config.accentColor }} />
        </div>
        <button type="button" className="mt-7 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[11px] font-black" style={{ backgroundColor: config.accentColor, color: config.primaryColor }}>
          进入项目专区
          <ChevronRight className="h-4 w-4" />
        </button>
      </section>
      <section className="mt-5 rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between"><div><p className="text-[10px] font-bold text-slate-400">项目首页</p><h2 className="mt-1 text-[17px] font-black text-slate-900">{project.name}</h2></div><span className="h-3 w-3 rounded-full" style={{ backgroundColor: config.accentColor }} /></div>
        <p className="mt-3 text-[11px] font-bold leading-5 text-slate-500">{project.description}</p>
      </section>
      <div className="mt-3 grid grid-cols-3 gap-2">{highlights.map((item) => <div key={item} className="rounded-2xl bg-white p-3 text-center shadow-sm"><p className="text-[10px] font-black text-slate-700">{item}</p><p className="mt-1 text-[9px] font-bold text-slate-400">项目亮点</p></div>)}</div>
    </main>
  );
}

function CatalogPage({ config, project }: { config: ProjectMiniAppConfig; project: (typeof projectMarketData)[number] }) {
  const title = config.homeModule === 'retail' ? '全部商品' : '项目内容';
  const items = config.homeModule === 'retail' ? ['日常高频好物', '家庭囤货专区', '社区爆款组合'] : [`${project.name}精选内容`, '推广素材与资料', '项目服务专区'];
  return (
    <main className="mx-auto max-w-[520px] px-4 pb-5 pt-5">
      <div className="flex items-end justify-between"><div><p className="text-[10px] font-bold text-slate-400">{config.homeModule === 'retail' ? '项目货架' : '独立项目空间'}</p><h2 className="mt-1 text-[22px] font-black text-slate-900">{title}</h2></div><span className="rounded-full px-2.5 py-1 text-[9px] font-black text-black" style={{ backgroundColor: config.accentColor }}>{project.productsCount} 项</span></div>
      <div className="mt-4 rounded-2xl bg-white p-3 shadow-sm"><div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5"><Search className="h-4 w-4 text-slate-400" /><span className="text-[11px] font-bold text-slate-400">搜索项目内容</span></div></div>
      <div className="mt-4 space-y-2.5">{items.map((item) => <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm"><div className="flex h-14 w-14 items-center justify-center rounded-xl" style={{ backgroundColor: `${config.accentColor}66` }}><Package className="h-6 w-6 text-black/70" /></div><div className="min-w-0 flex-1"><p className="text-[12px] font-black text-slate-800">{item}</p><p className="mt-1 text-[10px] font-bold text-slate-400">独立项目内容 · 即刻使用</p></div><ChevronRight className="h-4 w-4 text-slate-300" /></div>)}</div>
    </main>
  );
}

function PlaceholderPage({ icon: Icon, title, text, accent }: { icon: typeof ClipboardList; title: string; text: string; accent: string }) {
  return <main className="flex min-h-[calc(100vh-116px)] flex-col items-center justify-center px-6 text-center"><div className="flex h-16 w-16 items-center justify-center rounded-3xl" style={{ backgroundColor: `${accent}55` }}><Icon className="h-7 w-7 text-slate-800" /></div><h2 className="mt-4 text-[18px] font-black text-slate-900">{title}</h2><p className="mt-2 text-[11px] font-bold text-slate-400">{text}</p></main>;
}

function UnavailableProjectMiniApp({ config, projectName, onBack }: { config?: ProjectMiniAppConfig; projectName?: string; onBack: () => void }) {
  return <div className="flex min-h-full flex-col bg-[#F5F7F9] px-5 py-4"><button type="button" onClick={onBack} className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm"><ArrowLeft className="h-4 w-4" /></button><div className="flex flex-1 flex-col items-center justify-center text-center"><div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-200"><ShoppingBag className="h-7 w-7 text-slate-500" /></div><h1 className="mt-4 text-[18px] font-black text-slate-900">{config?.name ?? projectName ?? '项目小程序'}</h1><p className="mt-2 max-w-[260px] text-[11px] font-bold leading-5 text-slate-500">该项目的独立小程序正在配置中，请先返回项目详情查看项目说明。</p><button type="button" onClick={onBack} className="mt-5 rounded-xl bg-black px-5 py-3 text-[11px] font-black text-[#CCFF00]">返回项目详情</button></div></div>;
}
