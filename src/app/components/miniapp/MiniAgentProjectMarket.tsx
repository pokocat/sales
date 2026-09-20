import React from 'react';
import { motion } from 'motion/react';
import { Megaphone } from 'lucide-react';
import { projectMarketData, type Project } from './projectData';

// 渠道商视角项目市场：选择可推广的项目小程序
// 小程序 = 进货采购市场商品的销售货架：CPS / 一件代发 / 批发囤货三种卖法，商品全部源自进货采购市场
// 准入两档：免授权直接推广 / 需开通项目授权（囤货等门槛）
// 统一原则：所有交易通过项目小程序收单——推广单拿佣金，囤货单扣自己库存
export function MiniAgentProjectMarket({
  onOpen,
  onPromote,
  onApplyAuth,
}: {
  onOpen: (project: Project) => void;
  onPromote: (project: Project) => void;
  onApplyAuth: (project: Project) => void;
}) {
  const freeProjects = projectMarketData.filter((project) => project.agentGate === 'free');
  const gatedProjects = projectMarketData.filter((project) => project.agentGate === 'authorized');

  return (
    <main className="min-h-full bg-[#F5F7F9] pb-24">
      {/* 顶部说明：收单通道原则 */}
      <section className="px-4 pt-3">
        <div className="rounded-[22px] bg-black p-3.5 shadow-[0_10px_22px_rgba(15,23,42,0.16)]">
          <div className="flex items-center gap-2">
            <Megaphone className="h-4 w-4 shrink-0 text-[#CCFF00]" />
            <p className="text-[13px] font-black text-white">渠道项目市场</p>
            <span className="ml-auto rounded-lg bg-[#CCFF00] px-2 py-0.5 text-[10px] font-black text-black">{projectMarketData.length} 个可推广小程序</span>
          </div>
          <p className="mt-2 text-[11px] font-bold leading-5 text-white/60">
            小程序货架的商品均来自<span className="font-black text-white">进货采购市场</span>，同一批商品三种卖法；所有交易通过小程序收单：推广单拿佣金，囤货单<span className="text-[#CCFF00]">扣自己的库存、货款归你</span>
          </p>
        </div>
      </section>

      {/* 免授权：直接推广 */}
      <section className="px-4 pt-3">
        <div className="flex items-center gap-1.5">
          <h2 className="text-[13px] font-black text-slate-900">免授权 · 直接推广</h2>
          <span className="text-[10px] font-bold text-slate-400">零成本零库存，推广小程序上架商品</span>
          <span className="ml-auto rounded-md bg-white px-1.5 py-0.5 text-[10px] font-black text-slate-500 shadow-sm">{freeProjects.length}</span>
        </div>
        <div className="mt-2.5 space-y-3">
          {freeProjects.map((project) => (
            <AgentProjectCard key={project.id} project={project} onOpen={() => onOpen(project)} onAction={() => onPromote(project)} />
          ))}
        </div>
      </section>

      {/* 需授权：门槛进入 */}
      <section className="px-4 pt-4">
        <div className="flex items-center gap-1.5">
          <h2 className="text-[13px] font-black text-slate-900">需授权 · 门槛进入</h2>
          <span className="text-[10px] font-bold text-slate-400">先开通项目授权，囤货收单扣自己库存</span>
          <span className="ml-auto rounded-md bg-white px-1.5 py-0.5 text-[10px] font-black text-slate-500 shadow-sm">{gatedProjects.length}</span>
        </div>
        <div className="mt-2.5 space-y-3">
          {gatedProjects.map((project) => (
            <AgentProjectCard key={project.id} project={project} onOpen={() => onOpen(project)} onAction={() => onApplyAuth(project)} />
          ))}
        </div>
      </section>
    </main>
  );
}

// 渠道项目卡：授权档位 + 货架三档佣金 + 收单说明 + CTA
function AgentProjectCard({ project, onOpen, onAction }: { project: Project; onOpen: () => void; onAction: () => void }) {
  const gated = project.agentGate === 'authorized';
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onOpen}
      className="cursor-pointer overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)]"
    >
      {/* 头部：名称 + 授权档位徽章 */}
      <div className="flex items-center gap-1.5 px-3.5 pt-2.5">
        <h2 className="min-w-0 flex-1 truncate text-[15px] font-black text-slate-900">{project.name}</h2>
        <span className={['shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-black', gated ? 'bg-[#E9F1FF] text-[#1D5FD6]' : 'bg-[#E7FFC3] text-[#4C7200]'].join(' ')}>
          {gated ? (project.firstPurchaseRequirement ? '需授权 · 首批' + project.firstPurchaseRequirement.quantity + project.firstPurchaseRequirement.unit : '需授权') : '免授权可推广'}
        </span>
      </div>
      <p className="mt-0.5 truncate px-3.5 text-[10px] font-bold text-slate-400">{project.slogan} · {project.supplier}</p>

      {/* 货架三档佣金：商品源自进货采购市场，三种卖法 */}
      <div className="mx-3.5 mt-1.5 flex items-center justify-between">
        <p className="text-[9px] font-black text-slate-400">小程序货架 · 商品源自进货采购市场</p>
        <p className="text-[9px] font-bold text-slate-300">同一批商品 · 三种卖法</p>
      </div>
      <div className="mx-3.5 mt-1 grid grid-cols-3 divide-x divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
        <ShelfCell label="CPS 佣金" value={project.shelf.cps + '%'} note="推广拿佣金" />
        <ShelfCell label="一件代发" value={project.shelf.dropship + '%'} note="佣金+代发履约" />
        <ShelfCell label="批发囤货" value={project.shelf.wholesale + '%'} note="收单扣自己库存" dark />
      </div>

      {/* 收单说明 + CTA */}
      <div className="mb-2.5 mt-1.5 flex items-center gap-2 px-3.5">
        <p className="min-w-0 flex-1 truncate text-[10px] font-bold text-slate-400">
          {gated ? '先开通项目授权，囤货产品订单收单扣你库存、货款归你' : '免授权推广已上架产品，订单走小程序收单结算佣金'}
        </p>
        <button
          type="button"
          onClick={(event) => { event.stopPropagation(); onAction(); }}
          className={['shrink-0 rounded-xl px-4 py-2 text-[11px] font-black', gated ? 'border border-slate-300 bg-white text-slate-700' : 'bg-black text-[#CCFF00] shadow-[0_2px_0_#000]'].join(' ')}
        >
          {gated ? '申请授权' : '立即推广'}
        </button>
      </div>
    </motion.article>
  );
}

// 货架佣金列
function ShelfCell({ label, value, note, dark }: { label: string; value: string; note: string; dark?: boolean }) {
  return (
    <div className={['min-w-0 px-1.5 py-2 text-center', dark ? 'bg-black' : 'bg-white'].join(' ')}>
      <p className={['truncate text-[12px] font-black', dark ? 'text-[#CCFF00]' : 'text-slate-900'].join(' ')}>{value}</p>
      <p className="mt-0.5 truncate text-[9px] font-bold text-slate-400">{label}</p>
      <p className={['mt-px truncate text-[8px] font-bold', dark ? 'text-white/40' : 'text-slate-300'].join(' ')}>{note}</p>
    </div>
  );
}
