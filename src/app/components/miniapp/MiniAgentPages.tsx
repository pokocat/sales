import { type ReactNode, useState } from "react";
import { ArrowLeft, TrendingUp, Users, Package, DollarSign, BarChart3, Calendar, Trophy, Target, ChevronRight, Globe, ShoppingCart, Plus, Layout, Box, Layers, User, Zap, ImageIcon, Clock, FileText, AlertCircle, Database, Sparkles, Wallet, Check, TrendingDown, Activity, Share2, Copy, Download, Eye, MessageCircle, Play, Search, Filter, X, Send, Wand2, Monitor } from "lucide-react";
import { toast } from "sonner";
import { TemplateManager, SystemTemplate } from "./TemplateManager";
import { AIConfigCenterModal } from "./AIConfigCenterModal";
import {
  CPS_CHANNEL_LABELS,
  readCpsChannelAccounts,
  saveCpsChannelAccounts,
  type CpsChannelAccount,
  type CpsIdentityType,
} from "./cpsAccountBinding";
import { setOrderMgmtIntent } from "./projectData";

// 渠道管理页面 - 与订单管理统一的新版风格（荧光绿头部 + 分段控件 + 渠道商名片 + 订单经营指标打通）
export function MiniAgentManagement({ onBack, onNavigate }: { onBack: () => void; onNavigate: (page: string) => void }) {
  const [viewMode, setViewMode] = useState<'list' | 'overview' | 'tree'>('list');
  const [searchText, setSearchText] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedAgent, setSelectedAgent] = useState<any>(null);
  const [activePanel, setActivePanel] = useState<'detail' | 'invite' | null>(null);

  // 渠道商名录（与订单管理·渠道经营数据同源：李老板/王经理等 5 家 + 1 待审核）
  const [roster, setRoster] = useState([
    { name: '李老板', phone: '1380001', wechat: 'liboss_hz', id: 'AG001231', levelKey: 'gold', level: 'G3 · 金牌渠道', city: '杭州', identity: '公司直属', sales: '¥4,258', orders: 3, pendingSubmit: 2, rate: 83, team: 45, joinDate: '2025-01', status: '活跃' },
    { name: '王经理', phone: '1393344', wechat: 'wangjingli_sh', id: 'AG001232', levelKey: 'silver', level: 'G2 · 银牌渠道', city: '上海', identity: '渠道发展', sales: '¥6,910', orders: 2, pendingSubmit: 1, rate: 68, team: 23, joinDate: '2025-02', status: '活跃' },
    { name: '赵总', phone: '1359876', wechat: 'zhaozong_cd', id: 'AG001233', levelKey: 'bronze', level: 'G1 · 青铜渠道', city: '成都', identity: '渠道发展', sales: '¥3,340', orders: 2, pendingSubmit: 3, rate: 62, team: 12, joinDate: '2025-03', status: '活跃' },
    { name: '钱姐', phone: '1881100', wechat: 'qianjie_tj', id: 'AG001234', levelKey: 'silver', level: 'G2 · 银牌渠道', city: '天津', identity: '渠道发展', sales: '¥2,030', orders: 2, pendingSubmit: 0, rate: 96, team: 18, joinDate: '2025-05', status: '活跃' },
    { name: '周老板', phone: '1890011', wechat: 'zhouboss_qd', id: 'AG001235', levelKey: 'bronze', level: 'G1 · 青铜渠道', city: '青岛', identity: '渠道发展', sales: '¥3,200', orders: 2, pendingSubmit: 0, rate: 90, team: 9, joinDate: '2025-06', status: '活跃' },
    { name: '孙志强', phone: '1375500', wechat: 'sunzq_nj', id: 'AG001236', levelKey: 'bronze', level: 'G1 · 青铜渠道（申请）', city: '南京', identity: '渠道发展', sales: '—', orders: 0, pendingSubmit: 0, rate: 0, team: 0, joinDate: '2025-09', status: '待审核' },
  ]);

  const chips = [
    { label: '全部', value: 'all', count: roster.length },
    { label: '金牌', value: 'gold', count: roster.filter(a => a.levelKey === 'gold').length },
    { label: '银牌', value: 'silver', count: roster.filter(a => a.levelKey === 'silver').length },
    { label: '青铜', value: 'bronze', count: roster.filter(a => a.levelKey === 'bronze').length },
    { label: '待审核', value: 'pending', count: roster.filter(a => a.status === '待审核').length },
  ];

  const filtered = roster.filter(a => {
    const chipOk = activeFilter === 'all' || (activeFilter === 'pending' ? a.status === '待审核' : a.levelKey === activeFilter);
    const q = searchText.trim();
    const match = !q || [a.name, a.phone, a.id, a.city].some(v => v.includes(q));
    return chipOk && match;
  });

  const totalSales = '¥19,738';
  const levelBadge = (a: any) =>
    a.levelKey === 'gold' ? 'bg-amber-100 text-amber-700' : a.levelKey === 'silver' ? 'bg-gray-200 text-gray-600' : 'bg-orange-100 text-orange-700';

  const viewTabs = [
    { id: 'list' as const, label: '渠道名录', icon: Users },
    { id: 'overview' as const, label: '数据概览', icon: BarChart3 },
    { id: 'tree' as const, label: '关系链', icon: Database },
  ];

  // 渠道管理 → 订单管理·渠道经营（定位该渠道商）
  const goAgentOrders = (name: string) => {
    setOrderMgmtIntent({ tab: 'channel_biz', channel: name });
    onNavigate('platform_order_management');
  };

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col relative">
      {/* 荧光绿头部：与订单管理/进货采购一致 */}
      <div className="bg-[#CCFF00] rounded-b-[24px] shadow-sm relative overflow-hidden shrink-0 z-30 p-3">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none" />

        <div className="relative z-10 space-y-2">
          {/* 视图分段控件 */}
          <div className="flex bg-black/10 p-0.5 rounded-[13px]">
            {viewTabs.map((tab) => {
              const active = viewMode === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setViewMode(tab.id)}
                  className={`flex-1 h-8 rounded-[10px] text-[11px] font-black transition-all flex items-center justify-center gap-1 ${active ? 'bg-black text-[#CCFF00] shadow-sm' : 'text-black/65 hover:text-black/80'}`}
                >
                  <Icon className="w-3 h-3" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 数据卡片 */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-black p-2.5">
              <div className="text-[9px] font-black text-white/55">本期渠道销售</div>
              <div className="mt-0.5 font-mono text-lg font-black text-[#CCFF00]">{totalSales}</div>
            </div>
            <div className="rounded-xl border border-black/10 bg-white p-2.5 shadow-sm">
              <div className="text-[9px] font-black text-gray-500">渠道商 · 待审核</div>
              <div className="mt-0.5 font-mono text-lg font-black text-gray-950">{roster.length} <span className="text-[11px] text-gray-500">家</span> · <span className="text-amber-600">{chips[4].count}</span></div>
            </div>
          </div>

          {/* 搜索 */}
          <div className="bg-black/10 p-1.5 rounded-[13px] flex items-center gap-1">
            <div className="flex-1 min-w-0 bg-white rounded-[8px] h-7 flex items-center shadow-sm px-2.5">
              <Sparkles className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="搜索姓名、手机、ID、城市..."
                className="flex-1 min-w-0 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
              />
              {searchText && (
                <button onClick={() => setSearchText('')} aria-label="清除搜索" className="shrink-0 text-gray-400">
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 内容区 */}
      <div className="flex-1 overflow-y-auto">
        {/* 渠道名录 */}
        {viewMode === 'list' && (
          <div className="pb-24">
            <div className="sticky top-0 z-10 bg-[#F5F7F9] px-4 pb-1 pt-2.5">
              <div className="overflow-x-auto scrollbar-hide">
                <div className="flex min-w-max gap-1.5 pb-2">
                  {chips.map((chip) => (
                    <button
                      key={chip.value}
                      onClick={() => setActiveFilter(chip.value)}
                      className={`h-[26px] shrink-0 whitespace-nowrap rounded-full border px-2.5 text-[10px] font-black transition-all ${activeFilter === chip.value ? 'border-black bg-black text-[#CCFF00] shadow-[0_2px_6px_rgba(0,0,0,0.10)]' : 'border-gray-200 bg-white text-gray-700 shadow-[0_1px_4px_rgba(0,0,0,0.035)]'}`}
                    >
                      {chip.label} {chip.count}
                    </button>
                  ))}
                </div>
              </div>
              <div className="text-[10px] font-bold text-gray-600">渠道商主数据 · 等级与审核<span className="ml-1.5 font-black text-gray-900">共 {filtered.length} 家</span></div>
            </div>

            <div className="space-y-2.5 px-4 pt-3">
              {filtered.map((agent) => (
                <div key={agent.id} className="rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
                  {/* 头部 */}
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black text-[14px] font-black text-[#CCFF00]">{agent.name[0]}</div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[12px] font-black text-gray-950">{agent.name}</span>
                        <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[8px] font-black ${levelBadge(agent)}`}>{agent.level}</span>
                        <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[8px] font-black ${agent.status === '活跃' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>{agent.status}</span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[8px] font-bold text-gray-400">
                        <span className="font-mono">{agent.id}</span>
                        <span className={`rounded px-1 py-px font-black ${agent.identity === '公司直属' ? 'bg-black text-[#CCFF00]' : 'bg-gray-100 text-gray-600'}`}>{agent.identity}</span>
                        <span>{agent.city}</span>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-[13px] font-black text-gray-950">{agent.sales}</div>
                      <div className="text-[8px] font-bold text-gray-400">本期销售</div>
                    </div>
                  </div>
                  {/* 订单经营指标（与订单管理·渠道经营同源） */}
                  {agent.status === '活跃' ? (
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      <div className="rounded-xl bg-gray-50 p-1.5 text-center">
                        <div className="text-[8px] font-bold text-gray-500">销售订单</div>
                        <div className="mt-0.5 text-[11px] font-black text-gray-900">{agent.orders} 单</div>
                      </div>
                      <div className={`rounded-xl p-1.5 text-center ${agent.pendingSubmit > 0 ? 'bg-amber-50' : 'bg-gray-50'}`}>
                        <div className="text-[8px] font-bold text-gray-500">待提交</div>
                        <div className={`mt-0.5 text-[11px] font-black ${agent.pendingSubmit > 0 ? 'text-amber-600' : 'text-gray-900'}`}>{agent.pendingSubmit} 单</div>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-1.5 text-center">
                        <div className="text-[8px] font-bold text-gray-500">提交及时率</div>
                        <div className={`mt-0.5 text-[11px] font-black ${agent.rate < 70 ? 'text-red-500' : 'text-gray-900'}`}>{agent.rate}%</div>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-1.5 text-center">
                        <div className="text-[8px] font-bold text-gray-500">团队</div>
                        <div className="mt-0.5 text-[11px] font-black text-gray-900">{agent.team}人</div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-2">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                      <div className="text-[9px] font-bold leading-relaxed text-amber-700">新申请渠道商，等待资质审核。通过后自动开通选品与订货权限。</div>
                    </div>
                  )}
                  {/* 操作 */}
                  <div className="mt-2 flex gap-1.5">
                    {agent.status === '活跃' ? (
                      <>
                        <button onClick={() => goAgentOrders(agent.name)} className="flex h-8 flex-[2] items-center justify-center rounded-xl bg-[#CCFF00] text-[10px] font-black text-black shadow-sm transition-all active:scale-[0.98]">
                          查看订单 · 渠道经营
                        </button>
                        <button onClick={() => { setSelectedAgent(agent); setActivePanel('detail'); }} className="flex h-8 flex-1 items-center justify-center rounded-xl bg-black text-[10px] font-black text-[#CCFF00] shadow-sm transition-all active:scale-[0.98]">
                          详情
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => { setRoster(list => list.map(a => a.id === agent.id ? { ...a, status: '活跃', level: 'G1 · 青铜渠道' } : a)); toast.success(`${agent.name} 审核已通过，订货权限已开通`); }}
                          className="flex h-8 flex-[2] items-center justify-center rounded-xl bg-[#CCFF00] text-[10px] font-black text-black shadow-sm transition-all active:scale-[0.98]"
                        >
                          <Check className="mr-1 h-3 w-3" />通过审核
                        </button>
                        <button onClick={() => toast.info('已记录婉拒，通知将发送给申请人')} className="flex h-8 flex-1 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-[10px] font-black text-gray-600 transition-all active:scale-[0.98]">
                          婉拒
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
              {!filtered.length && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-14">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-gray-200 bg-gray-100">
                    <Users className="h-8 w-8 text-gray-400" />
                  </div>
                  <p className="mt-4 text-[13px] font-black text-gray-900">没有匹配的渠道商</p>
                  <p className="mt-1 text-[11px] font-medium text-gray-400">调整筛选或搜索条件试试</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 数据概览 */}
        {viewMode === 'overview' && (
          <div className="space-y-2.5 px-4 pb-24 pt-3">
            {/* 待审核提醒 */}
            <div className="flex items-center justify-between rounded-2xl border border-amber-200 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-500" />
                <div>
                  <div className="text-[12px] font-black text-gray-950">待审核渠道商</div>
                  <div className="mt-0.5 text-[9px] font-bold text-gray-400">资质审查 · 通过后开通订货权限</div>
                </div>
              </div>
              <button onClick={() => { setViewMode('list'); setActiveFilter('pending'); }} className="flex items-center gap-1 rounded-xl bg-amber-50 px-2.5 py-1.5 text-[10px] font-black text-amber-700 transition-all active:scale-[0.98]">
                {chips[4].count} 位待处理 <ChevronRight className="h-3 w-3" />
              </button>
            </div>

            {/* 等级分布 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
              <h3 className="flex items-center gap-2 text-[12px] font-black text-gray-950">
                <Trophy className="h-4 w-4 text-[#CCFF00]" />
                渠道等级分布
              </h3>
              <div className="mt-3 space-y-2">
                {[
                  { level: '金牌渠道 G3', count: 1, percent: 100, color: '#CCFF00' },
                  { level: '银牌渠道 G2', count: 2, percent: 55, color: '#666' },
                  { level: '青铜渠道 G1', count: 3, percent: 35, color: '#999' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-gray-600">{item.level}</span>
                      <span className="text-[10px] font-black text-gray-950">{item.count} 家</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${item.percent}%`, backgroundColor: item.color }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 业绩 TOP 5（与渠道经营同源） */}
            <div className="rounded-2xl border border-gray-200 bg-white p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
              <h3 className="flex items-center gap-2 text-[12px] font-black text-gray-950">
                <TrendingUp className="h-4 w-4 text-[#CCFF00]" />
                本期销售 TOP 5
              </h3>
              <div className="mt-3 space-y-1.5">
                {[
                  { name: '王经理', sales: '¥6,910', orders: 2, rate: 68 },
                  { name: '李老板', sales: '¥4,258', orders: 3, rate: 83 },
                  { name: '赵总', sales: '¥3,340', orders: 2, rate: 62 },
                  { name: '周老板', sales: '¥3,200', orders: 2, rate: 90 },
                  { name: '钱姐', sales: '¥2,030', orders: 2, rate: 96 },
                ].map((item, i) => (
                  <button key={i} onClick={() => goAgentOrders(item.name)} className="flex w-full items-center gap-2.5 rounded-xl bg-gray-50 p-2 text-left transition-all hover:bg-gray-100 active:scale-[0.99]">
                    <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-black ${i === 0 ? 'bg-[#CCFF00] text-black' : i === 1 ? 'bg-gray-300 text-white' : i === 2 ? 'bg-gray-400 text-white' : 'bg-gray-200 text-gray-600'}`}>
                      {i + 1}
                    </div>
                    <span className="flex-1 text-[11px] font-black text-gray-950">{item.name}</span>
                    <span className="text-[9px] font-bold text-gray-400">{item.orders} 单 · 及时率 {item.rate}%</span>
                    <span className="font-mono text-[11px] font-black text-gray-950">{item.sales}</span>
                  </button>
                ))}
              </div>
              <div className="mt-2 rounded-xl bg-gray-50 p-2 text-[9px] font-bold text-gray-500">点击 TOP 渠道商可直接进入订单管理 · 渠道经营查看其订单明细</div>
            </div>
          </div>
        )}

        {/* 关系链 */}
        {viewMode === 'tree' && (
          <div className="rounded-2xl border border-gray-200 bg-white p-4 mx-4 mb-24 mt-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-[12px] font-black text-gray-950">
                <Database className="h-4 w-4 text-[#CCFF00]" />
                组织关系链
              </h3>
            </div>

            <div className="space-y-3">
              {/* 根节点 */}
              <div className="flex flex-col items-center">
                <div className="relative rounded-2xl border-2 border-[#CCFF00] bg-black p-3 text-[#CCFF00]">
                  <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(rgba(204,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.1)_1px,transparent_1px)] bg-[size:8px_8px]"></div>
                  <div className="relative z-10 flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#CCFF00] text-sm font-black text-black">
                      总
                    </div>
                    <div>
                      <div className="text-xs font-black">平台总部</div>
                      <div className="text-[8px] opacity-70">Platform HQ</div>
                    </div>
                  </div>
                </div>
                <div className="h-6 w-0.5 bg-gradient-to-b from-[#CCFF00] to-gray-200"></div>
              </div>

              {/* 一级渠道 */}
              <div className="flex justify-center gap-4">
                {[
                  { name: '李老板', level: '金牌', team: 45, color: '#CCFF00' },
                  { name: '王经理', level: '银牌', team: 23, color: '#666' },
                  { name: '赵总', level: '青铜', team: 12, color: '#999' },
                ].map((node, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="group rounded-xl border-2 border-gray-200 bg-white p-2 transition-all hover:border-[#CCFF00]">
                      <div className="flex flex-col items-center gap-1">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-xs font-black text-[#CCFF00]">
                          {node.name[0]}
                        </div>
                        <div className="text-[9px] font-black text-gray-950">{node.name}</div>
                        <div className="rounded-full border px-1.5 py-0.5 text-[7px] font-black" style={{ borderColor: node.color, color: node.color, backgroundColor: `${node.color}10` }}>
                          {node.level}
                        </div>
                      </div>
                    </div>
                    <div className="h-4 w-0.5 bg-gray-200"></div>
                    <div className="mt-1 flex gap-2">
                      {[1, 2, 3].map((sub) => (
                        <div key={sub} className="flex h-6 w-6 items-center justify-center rounded-lg border border-gray-200 bg-gray-100">
                          <User className="h-3 w-3 text-gray-400" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="py-4 text-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-gray-50 px-3 py-2 text-[10px] font-bold text-gray-500">
                  <ChevronRight className="h-3 w-3" />
                  点击节点展开下级
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 底部操作栏 */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-gray-100 bg-white/95 p-3 pb-4 backdrop-blur">
        <button onClick={() => setActivePanel('invite')} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-black py-3 text-sm font-black text-[#CCFF00] transition-all hover:shadow-lg active:scale-[0.99]">
          <Plus className="h-4 w-4" />
          邀请新渠道商
        </button>
      </div>

      {/* 渠道商详情 */}
      {activePanel === 'detail' && selectedAgent && (
        <MiniActionSheet title={selectedAgent.name} subtitle={`${selectedAgent.id} · ${selectedAgent.level}`} onClose={() => setActivePanel(null)}>
          <div className="grid grid-cols-2 gap-2">
            {[
              ['手机号', selectedAgent.phone],
              ['微信号', selectedAgent.wechat],
              ['归属', selectedAgent.identity],
              ['城市', selectedAgent.city],
              ['本期销售', selectedAgent.sales],
              ['团队人数', `${selectedAgent.team}人`],
              ['销售订单', `${selectedAgent.orders} 单`],
              ['提交及时率', selectedAgent.rate ? `${selectedAgent.rate}%` : '—'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-[#F7F9FB] p-3">
                <div className="text-[9px] font-black text-gray-400">{label}</div>
                <div className="mt-1 text-[12px] font-black text-gray-950">{value}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button onClick={() => toast.success('跟进提醒已发送')} className="h-11 rounded-2xl bg-gray-100 text-[11px] font-black text-gray-700">提醒跟进</button>
            <button
              onClick={() => { setActivePanel(null); goAgentOrders(selectedAgent.name); }}
              className="h-11 rounded-2xl bg-black text-[11px] font-black text-[#CCFF00]"
            >
              查看订单
            </button>
          </div>
        </MiniActionSheet>
      )}

      {/* 邀请新渠道商 */}
      {activePanel === 'invite' && (
        <MiniActionSheet title="邀请新渠道商" subtitle="创建带归属关系的邀请方式" onClose={() => setActivePanel(null)}>
          <div className="space-y-3">
            <label className="block text-[10px] font-black text-gray-500">渠道等级
              <select className="mt-1 h-11 w-full rounded-2xl border border-gray-200 bg-[#F7F9FB] px-3 text-[12px] font-black outline-none">
                <option>G5 招商专员</option><option>G4 招商经理</option><option>G3 招商主席</option>
              </select>
            </label>
            <button onClick={() => { setActivePanel(null); toast.success('渠道商邀请链接已生成'); }} className="h-12 w-full rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">生成邀请链接</button>
          </div>
        </MiniActionSheet>
      )}
    </div>
  );
}

// 订单处理页面 - 赛博朋克风格
export function MiniOrderProcessing({ onBack, onNavigateToPurchase }: {
  onBack: () => void;
  /** 跳转到进货采购页（CPS→囤货升级入口使用） */
  onNavigateToPurchase?: (params?: { mode?: string; batchIds?: string[] }) => void;
}) {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [activePanel, setActivePanel] = useState<'detail' | 'fulfill' | null>(null);
  const [dismissedCpsBanner, setDismissedCpsBanner] = useState(false);

  // CPS 订单累积推荐升级（规则 ⑨⑩⑪⑫）- 平台端与渠道端均可显示
  const cpsUpgradeCandidates = [
    {
      id: 'S-2025-008',
      name: '深睡护颈记忆棉枕头 P008',
      image: 'https://picsum.photos/seed/p008/160/160',
      cpsOrders: 47,
      commissionPerOrder: 15,
      selfFulfillUnitProfit: 30,
      profitIncrease: 15,
      recommendTier: 500,
    },
    {
      id: 'S-2025-012',
      name: '罗莱家纺 新疆长绒棉四件套',
      image: 'https://picsum.photos/seed/luolai/160/160',
      cpsOrders: 8,
      commissionPerOrder: 33,
      selfFulfillUnitProfit: 50,
      profitIncrease: 17,
      recommendTier: 100,
    },
    {
      id: 'S-2025-021',
      name: 'iPhone 15 Pro Max 钛金属壳',
      image: 'https://picsum.photos/seed/iphone15promax/160/160',
      cpsOrders: 5,
      commissionPerOrder: 22,
      selfFulfillUnitProfit: 48,
      profitIncrease: 26,
      recommendTier: 100,
    },
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 bg-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] rounded-full blur-[80px] opacity-20"></div>
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors relative z-10">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <FileText className="w-5 h-5 text-[#CCFF00]" />
        <h1 className="font-black text-lg relative z-10">订单处理</h1>
        <div className="ml-auto bg-[#CCFF00] text-black text-xs px-2 py-1 rounded-full font-black flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          8 待处理
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">

        {/* CPS → 囤货 升级推荐浮层（核心调度入口，规则 ⑫） */}
        {!dismissedCpsBanner && cpsUpgradeCandidates.length > 0 && (
          <div className="rounded-2xl overflow-hidden border border-purple-200 shadow-[0_4px_0_#F5D9FF] bg-gradient-to-br from-purple-50 via-white to-[#CCFF00]/10">
            <div className="px-4 py-3 bg-gradient-to-r from-purple-600 via-purple-500 to-purple-400 text-white flex items-center gap-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-[#CCFF00]/10"></div>
              <Zap className="w-4 h-4 text-[#CCFF00] relative z-10" />
              <div className="font-black text-[13px] relative z-10">
                CPS 订单累积 → 升级囤货赚更高利润
              </div>
              <span className="ml-auto text-[9px] px-2 py-0.5 rounded-full bg-[#CCFF00] text-black font-black relative z-10">
                共 {cpsUpgradeCandidates.length} 个 SKU 达标
              </span>
              <button
                onClick={() => setDismissedCpsBanner(true)}
                className="text-white/80 hover:text-white relative z-10"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="px-4 py-3 space-y-2">
              <p className="text-[10px] text-purple-700 leading-relaxed">
                <b>已推广有销量</b>的商品建议升级囤货/代发自履约 — 每单多赚的 = 总利润（¥30-50/单）− 已付佣金（¥15-33/单）
              </p>

              {cpsUpgradeCandidates.map((sku, i) => (
                <div key={sku.id} className="flex items-center gap-3 rounded-xl border border-purple-100 bg-white p-2 shadow-sm">
                  <img src={sku.image} alt="" className="w-11 h-11 rounded-lg object-cover shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="text-[12px] font-black text-gray-900 truncate">{sku.name}</span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 flex-wrap">
                      <span className="text-[8px] px-1 py-0.5 rounded bg-purple-100 text-purple-700 font-black">
                        CPS {sku.cpsOrders} 单
                      </span>
                      <span className="text-[8px] px-1 py-0.5 rounded bg-green-100 text-green-700 font-black">
                        每件多赚 +¥{sku.profitIncrease}
                      </span>
                      <span className="text-[8px] text-gray-400 font-bold">
                        建议采 <b className="text-black">{sku.recommendTier}</b> 件
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (onNavigateToPurchase) {
                        onNavigateToPurchase({ mode: 'wholesale_batch', batchIds: [sku.id] });
                      }
                    }}
                    className="shrink-0 px-2.5 py-1.5 rounded-xl bg-black text-[#CCFF00] text-[10px] font-black shadow-[1px_1px_0_#CCFF00] active:scale-95 transition-all"
                  >
                    去囤货
                  </button>
                </div>
              ))}

              <button
                onClick={() => {
                  if (onNavigateToPurchase) {
                    onNavigateToPurchase({
                      mode: 'wholesale_batch',
                      batchIds: cpsUpgradeCandidates.map(c => c.id),
                    });
                  }
                }}
                className="mt-2 w-full h-10 rounded-xl bg-black text-[#CCFF00] text-[12px] font-black shadow-[0_2px_0_#000] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 border border-black hover:bg-gray-900"
              >
                <ShoppingCart className="w-4 h-4" />
                批量去囤货（{cpsUpgradeCandidates.length} 个 SKU）
              </button>
            </div>
          </div>
        )}

        {/* 待处理订单 */}
        {[
          { id: "2026030712345", status: "待发货", amount: "¥299.00", items: 2, statusColor: "#CCFF00" },
          { id: "2026030712346", status: "待发货", amount: "¥458.00", items: 3, statusColor: "#CCFF00" },
          { id: "2026030712347", status: "待确认", amount: "¥189.00", items: 1, statusColor: "#FF6B00" },
        ].map((order, i) => (
          <div key={i} className="bg-white border-2 border-gray-200 rounded-2xl p-4 hover:border-[#CCFF00] transition-all relative overflow-hidden group">
            {/* 装饰 */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#CCFF00] rounded-full blur-3xl opacity-0 group-hover:opacity-5 transition-opacity"></div>
            <div className="absolute bottom-0 left-0 h-0.5 w-32 bg-gradient-to-r from-[#CCFF00]/30 to-transparent"></div>
            
            <div className="flex items-center justify-between mb-3 relative z-10">
              <div className="font-black text-sm flex items-center gap-2">
                <span className="text-[10px] text-gray-500 font-bold">ORDER</span>
                #{order.id}
              </div>
              <div 
                className="px-2 py-1 rounded-full text-[10px] font-black border-2"
                style={{ 
                  borderColor: order.statusColor,
                  color: order.statusColor,
                  backgroundColor: `${order.statusColor}10`
                }}
              >
                {order.status}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-3 relative z-10">
              <div className="bg-gray-50 rounded-xl p-2">
                <span className="text-[10px] text-gray-500 font-bold">商品数量</span>
                <div className="font-black text-sm">{order.items}件</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-2">
                <span className="text-[10px] text-gray-500 font-bold">订单金额</span>
                <div className="font-black text-sm text-black">{order.amount}</div>
              </div>
            </div>
            
            <div className="flex gap-2 relative z-10">
              <button onClick={() => { setSelectedOrder(order); setActivePanel('fulfill'); }} className="flex-1 bg-black text-[#CCFF00] text-xs py-2.5 rounded-xl font-black hover:shadow-lg transition-all">
                {order.status === "待发货" ? "⚡ 立即发货" : "✓ 确认订单"}
              </button>
              <button onClick={() => { setSelectedOrder(order); setActivePanel('detail'); }} className="px-4 bg-gray-100 text-black text-xs py-2.5 rounded-xl font-black hover:bg-gray-200 transition-all">
                详情
              </button>
            </div>
          </div>
        ))}
      </div>

      {activePanel && selectedOrder && (
        <MiniActionSheet title={`订单 #${selectedOrder.id}`} subtitle={`${selectedOrder.items}件商品 · ${selectedOrder.amount}`} onClose={() => setActivePanel(null)}>
          <div className="rounded-2xl bg-[#F7F9FB] p-3">
            {[["订单状态", selectedOrder.status], ["收货方式", "平台统一发货"], ["配送时效", "预计 48 小时内发出"]].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between border-b border-gray-200 py-2 last:border-0">
                <span className="text-[10px] font-bold text-gray-400">{label}</span><span className="text-[11px] font-black text-gray-950">{value}</span>
              </div>
            ))}
          </div>
          <button onClick={() => { setActivePanel(null); toast.success(selectedOrder.status === '待发货' ? '发货任务已创建' : '订单已确认'); }} className="mt-3 h-12 w-full rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">
            {activePanel === 'fulfill' ? (selectedOrder.status === '待发货' ? '确认生成物流单' : '确认订单') : '关闭详情'}
          </button>
        </MiniActionSheet>
      )}
    </div>
  );
}

// 数据分析页面 - 赛博朋克风格
export function MiniDataAnalysis({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 bg-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] rounded-full blur-[80px] opacity-20"></div>
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors relative z-10">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <BarChart3 className="w-5 h-5 text-[#CCFF00]" />
        <h1 className="font-black text-lg relative z-10">数据分析</h1>
        <div className="ml-auto bg-[#CCFF00] text-black text-[10px] px-2 py-1 rounded-full font-black">DATA INSIGHTS</div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* 核心指标 */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <h3 className="font-black text-sm">核心指标</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent"></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "总营收", value: "¥128.5万", trend: "+23%", icon: DollarSign },
              { label: "订单数", value: "3,245", trend: "+15%", icon: FileText },
              { label: "客单价", value: "¥396", trend: "+8%", icon: TrendingUp },
              { label: "转化率", value: "12.3%", trend: "+2.1%", icon: Target },
            ].map((metric, i) => (
              <div key={i} className="bg-white border-2 border-gray-200 rounded-2xl p-3 relative overflow-hidden hover:border-[#CCFF00] transition-all group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#CCFF00] rounded-full blur-2xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <metric.icon className="w-4 h-4 text-gray-400 mb-2 group-hover:text-[#CCFF00] transition-colors" />
                <div className="text-[10px] text-gray-500 mb-1 font-bold">{metric.label}</div>
                <div className="font-black text-lg mb-1">{metric.value}</div>
                <div className="text-[10px] font-black text-[#CCFF00] flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {metric.trend}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 销售趋势图 */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <h3 className="font-black text-sm">7日销售趋势</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent"></div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 relative overflow-hidden">
            {/* 网格背景 */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            </div>
            
            <div className="flex items-end justify-between h-32 gap-2 relative z-10">
              {[45, 67, 58, 89, 75, 92, 108].map((height, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-full bg-gradient-to-t from-black via-[#CCFF00] to-[#CCFF00]/50 rounded-t-lg relative group" style={{ height: `${height}%` }}>
                    <div className="absolute inset-0 bg-[#CCFF00] opacity-0 group-hover:opacity-20 transition-opacity rounded-t-lg"></div>
                  </div>
                  <div className="text-[10px] text-gray-500 font-bold">{i + 1}日</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 热销商品TOP5 */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <h3 className="font-black text-sm">热销商品 TOP 5</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent"></div>
          </div>
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-3 bg-white border-2 border-gray-200 rounded-2xl p-3 hover:border-[#CCFF00] transition-all relative overflow-hidden group">
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-[#CCFF00] rounded-full blur-3xl opacity-0 group-hover:opacity-5 transition-opacity"></div>
                
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black relative z-10 ${
                  i === 1 ? "bg-[#CCFF00] text-black" :
                  i === 2 ? "bg-gray-300 text-white" :
                  i === 3 ? "bg-gray-400 text-white" :
                  "bg-gray-200 text-gray-600"
                }`}>
                  {i}
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-black to-gray-600 rounded-xl relative z-10"></div>
                <div className="flex-1 relative z-10">
                  <div className="font-black text-sm">商品名称 {i}</div>
                  <div className="text-[10px] text-gray-500 font-bold">销量: {500 - i * 50}件</div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 资金结算页面 - 白色背景风格
export function MiniFinancialSettlement({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'pending' | 'completed' | 'audit'>('pending');
  const [activePanel, setActivePanel] = useState<"detail" | "withdraw" | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const records = [
    { title: "渠道佣金结算", user: "G4 招商经理 · 李青", amount: "¥18,600", status: "待确认", type: "commission", cycle: "12月第2期", orders: "32单" },
    { title: "平台招商服务费", user: "温控杯项目", amount: "¥9,800", status: "待入账", type: "income", cycle: "今日", orders: "18单" },
    { title: "提现审核", user: "G5 招商专员 · 王敏", amount: "¥4,200", status: "待审核", type: "withdraw", cycle: "10分钟前", orders: "1笔" },
    { title: "平台服务费入账", user: "运动套装项目", amount: "¥12,400", status: "已完成", type: "income", cycle: "昨日", orders: "24单" },
  ];
  const visibleRecords = records.filter((record) => {
    if (activeTab === "audit") return record.type === "withdraw";
    if (activeTab === "completed") return record.status === "已完成";
    return record.status !== "已完成";
  });
  
  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col">
      <div className="bg-[#CCFF00] relative overflow-hidden rounded-b-[28px] px-4 pt-4 pb-5">
        <div className="absolute right-[-30px] top-[-40px] h-28 w-28 rounded-full bg-white/50 blur-3xl" />
        <div className="relative z-10 flex items-center gap-3">
          <button onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-[#CCFF00] active:bg-gray-900">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[20px] font-black leading-none text-black">资金结算</h1>
            <p className="mt-1 text-[10px] font-black uppercase tracking-[0.12em] text-black/45">Capital Settlement</p>
          </div>
          <button onClick={() => setActivePanel("withdraw")} className="ml-auto rounded-full bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">
            提现审核
          </button>
        </div>
        
        <div className="relative z-10 mt-4 grid grid-cols-3 gap-2">
          {[
            { label: "待结算", value: "¥24.5万" },
            { label: "待审核", value: "9笔" },
            { label: "本月已结", value: "¥86.2万" },
          ].map((item, index) => (
            <div key={item.label} className={`${index === 0 ? "bg-black text-[#CCFF00]" : "bg-white/55 text-black"} rounded-2xl px-3 py-3 shadow-sm`}>
              <div className="text-[9px] font-black opacity-60">{item.label}</div>
              <div className="mt-1 text-[17px] font-black leading-none">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="flex bg-white rounded-2xl p-1 shadow-sm">
          {[
            { id: 'pending', label: '待处理' },
            { id: 'completed', label: '已结算' },
            { id: 'audit', label: '提现审核' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-2.5 rounded-xl font-black text-[11px] transition-all ${
                activeTab === tab.id
                  ? 'bg-black text-[#CCFF00] shadow-sm'
                  : 'text-gray-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-3 no-scrollbar">
        {visibleRecords.map((record) => (
          <div key={record.title} className="bg-white p-4 rounded-[22px] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-[#CCFF00]" />
                </div>
                <div>
                  <div className="text-sm font-black text-gray-900">{record.title}</div>
                  <div className="text-[10px] text-gray-400 font-bold">{record.user}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-black text-black">{record.amount}</div>
                <div className="text-[9px] px-2 py-0.5 rounded-full font-black bg-[#F7FFE8] text-[#6d8a00]">{record.status}</div>
              </div>
            </div>
            <div className="mb-3 grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-[#F7F9FB] px-3 py-2">
                <div className="text-[9px] font-black text-gray-400">账期</div>
                <div className="mt-1 text-[12px] font-black text-gray-950">{record.cycle}</div>
              </div>
              <div className="rounded-2xl bg-[#F7F9FB] px-3 py-2">
                <div className="text-[9px] font-black text-gray-400">关联单据</div>
                <div className="mt-1 text-[12px] font-black text-gray-950">{record.orders}</div>
              </div>
            </div>
            
            <div className="flex gap-2 border-t border-gray-100 pt-3">
              <button
                onClick={() => {
                  setSelectedRecord(record);
                  setActivePanel("detail");
                }}
                className="flex-1 bg-gray-50 text-xs font-bold text-gray-600 py-2.5 rounded-xl"
              >
                查看详情
              </button>
              <button onClick={() => { setSelectedRecord(record); setActivePanel('detail'); }} className="flex-1 bg-black text-xs font-black text-[#CCFF00] py-2.5 rounded-xl">
                {record.type === "withdraw" ? "审核处理" : "确认结算"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {activePanel === "detail" && selectedRecord && (
        <MiniActionSheet title={selectedRecord.title} subtitle={`${selectedRecord.user} · ${selectedRecord.status}`} onClose={() => setActivePanel(null)}>
          <div className="rounded-2xl bg-[#F7F9FB] p-3">
            {[
              ["金额", selectedRecord.amount],
              ["账期", selectedRecord.cycle],
              ["关联单据", selectedRecord.orders],
              ["处理建议", selectedRecord.type === "withdraw" ? "核验实名与账户后审批" : "确认订单无售后后结算"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0">
                <span className="text-[11px] font-bold text-gray-400">{label}</span>
                <span className="text-right text-[12px] font-black text-gray-950">{value}</span>
              </div>
            ))}
          </div>
          <button onClick={() => setActivePanel(null)} className="mt-4 h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">
            确认处理
          </button>
        </MiniActionSheet>
      )}

      {activePanel === "withdraw" && (
        <MiniActionSheet title="提现审核队列" subtitle="渠道商提现与供应商提现统一风控" onClose={() => setActivePanel(null)}>
          <div className="space-y-2">
            {["实名一致", "账户正常", "无异常退款", "金额未超限"].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-2xl bg-[#F7F9FB] px-3 py-3">
                <span className="text-[12px] font-black text-gray-950">{item}</span>
                <Check className="h-4 w-4 text-[#6d8a00]" />
              </div>
            ))}
          </div>
        </MiniActionSheet>
      )}
    </div>
  );
}

function MiniActionSheet({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div className="absolute inset-0 z-50 flex items-end bg-black/45" onClick={onClose}>
      <div
        className="max-h-[78%] w-full overflow-y-auto rounded-t-[28px] bg-white px-4 pb-5 pt-4 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-[18px] font-black text-gray-950">{title}</h3>
            {subtitle && <p className="mt-1 text-[11px] font-bold text-gray-400">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-gray-500 active:bg-gray-200">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// 其他页面组件保持原有实现...
export function MiniMarketingCenter({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'today' | 'campaign' | 'channel'>('today');
  const [activePanel, setActivePanel] = useState<"ai" | "action" | "campaign" | null>(null);
  const [selectedAction, setSelectedAction] = useState<any>(null);
  const [selectedCampaign, setSelectedCampaign] = useState<any>(null);
  const [actionChannel, setActionChannel] = useState('朋友圈');
  const channelStats = [
    { label: "朋友圈", value: "2,480", rate: "18.6%", icon: MessageCircle },
    { label: "社群", value: "1,126", rate: "12.4%", icon: Users },
    { label: "短视频", value: "684", rate: "9.8%", icon: Play },
  ];
  const campaigns = [
    { title: "温控杯爆款冲刺", status: "进行中", time: "今日 20:00", progress: 72, roi: "1:4.8" },
    { title: "运动套装达人种草", status: "待发布", time: "明日 10:30", progress: 36, roi: "1:3.2" },
    { title: "新人首单裂变券", status: "复盘中", time: "本周五", progress: 88, roi: "1:5.1" },
  ];
  const actions = [
    { title: "发布今日朋友圈素材", desc: "3 个高转化商品待推送", icon: ImageIcon, cta: "去发布", primary: "生成发布清单", detail: "优先推温控杯、运动套装、抗衰胶囊，建议配 2 张场景图和 1 条成交话术。" },
    { title: "跟进社群询单", desc: "12 条高意向消息未处理", icon: MessageCircle, cta: "去跟进", primary: "查看询单话术", detail: "系统已按商品和意向等级分组，可先处理 5 条温控杯高意向咨询。" },
    { title: "补充活动预算", desc: "温控杯活动还差 ¥300", icon: Wallet, cta: "去配置", primary: "配置预算", detail: "当前 ROI 1:4.8，建议补充到 ¥800 并保留 20% 给晚间流量。" },
  ];

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col">
      <div className="bg-black text-white relative overflow-hidden rounded-b-[28px] px-4 pt-4 pb-5">
        <div className="absolute right-[-40px] top-[-50px] h-36 w-36 rounded-full bg-[#CCFF00] blur-[80px] opacity-25" />
        <div className="relative z-10 flex items-center gap-3">
          <button onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 active:bg-white/20">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-[20px] font-black leading-none">营销中心</h1>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#CCFF00]">Marketing Command</p>
          </div>
          <button onClick={() => setActivePanel("ai")} className="ml-auto rounded-full bg-[#CCFF00] px-3 py-2 text-[10px] font-black text-black">
            AI建议
          </button>
        </div>

        <div className="relative z-10 mt-4 rounded-[22px] border border-white/10 bg-white/5 p-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[10px] font-black text-white/45">今日营销GMV</div>
              <div className="mt-1 text-[30px] font-black leading-none">¥48,260</div>
            </div>
            <div className="rounded-2xl bg-[#CCFF00] px-3 py-2 text-right text-black">
              <div className="text-[9px] font-black">转化率</div>
              <div className="text-[16px] font-black">12.8%</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: "曝光", value: "3.8w" },
              { label: "线索", value: "326" },
              { label: "订单", value: "84" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-black/35 px-3 py-2">
                <div className="text-[9px] font-bold text-white/45">{item.label}</div>
                <div className="mt-1 text-[14px] font-black">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mb-3 flex rounded-2xl bg-white p-1 shadow-sm">
          {[
            { id: "today", label: "今日作战" },
            { id: "campaign", label: "活动排期" },
            { id: "channel", label: "渠道分析" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 rounded-xl py-2 text-[11px] font-black ${activeTab === tab.id ? "bg-black text-[#CCFF00]" : "text-gray-400"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "today" && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {channelStats.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-2xl bg-white p-3 shadow-sm">
                    <Icon className="mb-2 h-4 w-4 text-[#6d8a00]" />
                    <div className="text-[9px] font-black text-gray-400">{item.label}</div>
                    <div className="mt-0.5 text-[15px] font-black text-black">{item.value}</div>
                    <div className="text-[8px] font-bold text-green-600">转化 {item.rate}</div>
                  </div>
                );
              })}
            </div>
            <div className="rounded-[20px] bg-white p-3 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <div className="text-[14px] font-black text-black">待处理动作</div>
                <span className="rounded-full bg-[#CCFF00] px-2 py-1 text-[9px] font-black text-black">3项</span>
              </div>
              <div className="space-y-2">
                {actions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.title}
                      onClick={() => {
                        setSelectedAction(item);
                        setActivePanel("action");
                      }}
                      className="flex w-full items-center gap-3 rounded-2xl bg-[#F8FAFC] p-3 text-left active:bg-[#F1F5F9]"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-[#CCFF00]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[12px] font-black text-gray-950">{item.title}</div>
                        <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">{item.desc}</div>
                      </div>
                      <span className="rounded-full bg-[#CCFF00] px-2 py-1 text-[9px] font-black text-black">{item.cta}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === "campaign" && (
          <div className="space-y-3">
            {campaigns.map((item, index) => (
              <button
                key={item.title}
                onClick={() => {
                  setSelectedCampaign(item);
                  setActivePanel("campaign");
                }}
                className="w-full rounded-[20px] bg-white p-4 text-left shadow-sm active:bg-[#F8FAFC]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[12px] font-black text-gray-950">{item.title}</div>
                    <div className="mt-1 flex items-center gap-2 text-[9px] font-bold text-gray-400">
                      <Clock className="h-3 w-3" /> {item.time}
                    </div>
                  </div>
                  <span className={`rounded-full px-2 py-1 text-[9px] font-black ${index === 0 ? "bg-[#CCFF00] text-black" : "bg-gray-100 text-gray-500"}`}>{item.status}</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-gray-100">
                  <div className="h-2 rounded-full bg-[#CCFF00]" style={{ width: `${item.progress}%` }} />
                </div>
                <div className="mt-3 flex items-center justify-between text-[10px] font-black">
                  <span className="text-gray-400">进度 {item.progress}%</span>
                  <span className="text-[#6d8a00]">ROI {item.roi}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {activeTab === "channel" && (
          <div className="rounded-[22px] bg-white p-4 shadow-sm">
            <div className="mb-3 text-[14px] font-black text-black">渠道漏斗</div>
            {[
              { label: "曝光", value: 100, count: "38,400" },
              { label: "点击", value: 62, count: "23,808" },
              { label: "留资", value: 28, count: "10,752" },
              { label: "成交", value: 12, count: "4,608" },
            ].map((item) => (
              <div key={item.label} className="mb-3">
                <div className="mb-1 flex justify-between text-[10px] font-black">
                  <span className="text-gray-500">{item.label}</span>
                  <span>{item.count}</span>
                </div>
                <div className="h-8 rounded-xl bg-gray-100 p-1">
                  <div className="flex h-full items-center rounded-lg bg-black px-2 text-[9px] font-black text-[#CCFF00]" style={{ width: `${item.value}%` }}>
                    {item.value}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {activePanel === "ai" && (
        <MiniActionSheet title="今日 AI 营销建议" subtitle="按转化概率排序，适合直接执行" onClose={() => setActivePanel(null)}>
          <div className="space-y-3">
            {[
              { title: "先推温控杯朋友圈", desc: "库存充足，素材点击率比均值高 26%", tag: "预计 +18 单" },
              { title: "社群补一轮 FAQ 话术", desc: "询单集中在温度显示和批发价，可用统一回复", tag: "12 条待跟进" },
              { title: "暂停低 ROI 短视频投放", desc: "运动套装转化偏低，建议等达人素材补齐再推", tag: "节省 ¥180" },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-[#F7F9FB] p-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-black text-[#CCFF00]">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-black text-gray-950">{item.title}</div>
                    <div className="mt-1 text-[10px] font-bold leading-4 text-gray-500">{item.desc}</div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#CCFF00] px-2 py-1 text-[9px] font-black text-black">{item.tag}</span>
                </div>
              </div>
            ))}
            <button
              onClick={() => {
                setActivePanel(null);
                toast.success("已生成今日执行清单");
              }}
              className="mt-1 h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
            >
              生成执行清单
            </button>
          </div>
        </MiniActionSheet>
      )}

      {activePanel === "action" && selectedAction && (
        <MiniActionSheet title={selectedAction.title} subtitle={selectedAction.desc} onClose={() => setActivePanel(null)}>
          <div className="rounded-2xl bg-[#F7F9FB] p-4">
            <div className="text-[11px] font-black text-gray-400">系统建议</div>
            <div className="mt-2 text-[13px] font-bold leading-5 text-gray-800">{selectedAction.detail}</div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {["朋友圈", "社群", "短视频", "私聊"].map((channel) => (
              <button key={channel} onClick={() => setActionChannel(channel)} className={`rounded-2xl px-3 py-3 text-[11px] font-black ${actionChannel === channel ? 'bg-black text-[#CCFF00]' : 'bg-gray-50 text-gray-700'}`}>
                {channel}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setActivePanel(null);
              toast.success(`${selectedAction.primary}已创建`);
            }}
            className="mt-4 h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
          >
            {selectedAction.primary}
          </button>
        </MiniActionSheet>
      )}

      {activePanel === "campaign" && selectedCampaign && (
        <MiniActionSheet title={selectedCampaign.title} subtitle={`${selectedCampaign.status} · ${selectedCampaign.time}`} onClose={() => setActivePanel(null)}>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "进度", value: `${selectedCampaign.progress}%` },
              { label: "ROI", value: selectedCampaign.roi },
              { label: "预算", value: "¥1,200" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-[#F7F9FB] p-3 text-center">
                <div className="text-[9px] font-black text-gray-400">{item.label}</div>
                <div className="mt-1 text-[15px] font-black text-gray-950">{item.value}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-2xl bg-[#F7FFE8] p-3 text-[11px] font-bold leading-5 text-[#4D6400]">
            建议保持当前商品组合，晚间 20:00 前补充 1 条短视频脚本和 2 张成交截图素材。
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button onClick={() => toast.info("已进入素材配置")} className="h-12 rounded-2xl bg-gray-100 text-[12px] font-black text-gray-700">
              配素材
            </button>
            <button onClick={() => toast.success("活动已加入今日排期")} className="h-12 rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">
              加入排期
            </button>
          </div>
        </MiniActionSheet>
      )}
    </div>
  );
}

export function MiniActivityManagement({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'running' | 'upcoming' | 'review'>('running');
  const [activePanel, setActivePanel] = useState<"create" | "detail" | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<any>(null);
  const [activityGoal, setActivityGoal] = useState('冲销量');
  const [activityChannel, setActivityChannel] = useState('朋友圈');
  const activities = [
    { title: "温控杯限时冲刺", status: "进行中", product: "智能温控保温杯", time: "今晚 20:00 截止", progress: 72, budget: "¥1,200", leads: 86, tag: "转化高" },
    { title: "运动套装社群团购", status: "待发布", product: "时尚运动套装", time: "明日 10:30", progress: 28, budget: "¥800", leads: 34, tag: "待素材" },
    { title: "抗衰胶囊复购唤醒", status: "复盘中", product: "NMN抗衰老胶囊", time: "本周五复盘", progress: 88, budget: "¥650", leads: 51, tag: "复盘中" },
  ];
  const visibleActivities = activities.filter((item) => {
    if (activeTab === "running") return item.status === "进行中";
    if (activeTab === "upcoming") return item.status === "待发布";
    return item.status === "复盘中";
  });

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col">
      <div className="bg-[#CCFF00] relative overflow-hidden rounded-b-[28px] px-4 pt-4 pb-5">
        <div className="absolute right-[-30px] top-[-40px] h-28 w-28 rounded-full bg-white/50 blur-3xl" />
        <div className="relative z-10 flex items-center gap-3">
          <button onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-[#CCFF00] active:bg-gray-900">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[20px] font-black leading-none text-black">活动管理</h1>
            <p className="mt-1 text-[10px] font-black uppercase tracking-[0.12em] text-black/45">Campaign Ops</p>
          </div>
          <button onClick={() => setActivePanel("create")} className="ml-auto rounded-full bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">
            新建活动
          </button>
        </div>

        <div className="relative z-10 mt-4 grid grid-cols-3 gap-2">
          {[
            { label: "进行中", value: "3" },
            { label: "待发布", value: "5" },
            { label: "待复盘", value: "2" },
          ].map((item, index) => (
            <div key={item.label} className={`${index === 0 ? "bg-black text-[#CCFF00]" : "bg-white/55 text-black"} rounded-2xl px-3 py-3 shadow-sm`}>
              <div className="text-[9px] font-black opacity-60">{item.label}</div>
              <div className="mt-1 text-[20px] font-black leading-none">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mb-3 flex rounded-2xl bg-white p-1 shadow-sm">
          {[
            { id: "running", label: "进行中" },
            { id: "upcoming", label: "待发布" },
            { id: "review", label: "复盘中" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 rounded-xl py-2 text-[11px] font-black ${activeTab === tab.id ? "bg-black text-[#CCFF00]" : "text-gray-400"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-3 pb-5">
          {visibleActivities.map((item) => (
            <button
              key={item.title}
              onClick={() => {
                setSelectedActivity(item);
                setActivePanel("detail");
              }}
              className="w-full rounded-[22px] bg-white p-4 text-left shadow-sm active:bg-[#F8FAFC]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-[14px] font-black text-gray-950">{item.title}</span>
                    <span className="shrink-0 rounded-full bg-[#F7FFE8] px-2 py-1 text-[9px] font-black text-[#6d8a00]">{item.tag}</span>
                  </div>
                  <div className="mt-1 text-[10px] font-bold text-gray-400">{item.product} · {item.time}</div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-gray-300" />
              </div>

              <div className="mt-4 h-2 rounded-full bg-gray-100">
                <div className="h-2 rounded-full bg-[#CCFF00]" style={{ width: `${item.progress}%` }} />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { label: "进度", value: `${item.progress}%` },
                  { label: "预算", value: item.budget },
                  { label: "线索", value: `${item.leads}` },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl bg-[#F7F9FB] px-3 py-2">
                    <div className="text-[9px] font-black text-gray-400">{stat.label}</div>
                    <div className="mt-1 text-[13px] font-black text-gray-950">{stat.value}</div>
                  </div>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePanel === "create" && (
        <MiniActionSheet title="新建营销活动" subtitle="选择商品、目标和执行渠道" onClose={() => setActivePanel(null)}>
          <div className="space-y-3">
            <div>
              <div className="mb-2 text-[11px] font-black text-gray-500">活动目标</div>
              <div className="grid grid-cols-3 gap-2">
                {["冲销量", "拉新", "复购"].map((item) => (
                  <button key={item} onClick={() => setActivityGoal(item)} className={`rounded-2xl px-2 py-3 text-[11px] font-black ${activityGoal === item ? 'bg-black text-[#CCFF00]' : 'bg-[#F7F9FB] text-gray-700'}`}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-[11px] font-black text-gray-500">执行渠道</div>
              <div className="grid grid-cols-4 gap-2">
                {["朋友圈", "社群", "私聊", "短视频"].map((item) => (
                  <button key={item} onClick={() => setActivityChannel(item)} className={`rounded-2xl px-2 py-3 text-[10px] font-black ${activityChannel === item ? 'bg-black text-[#CCFF00]' : 'bg-[#F7F9FB] text-gray-700'}`}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => {
                setActivePanel(null);
                toast.success("活动草稿已创建");
              }}
              className="h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
            >
              创建活动草稿
            </button>
          </div>
        </MiniActionSheet>
      )}

      {activePanel === "detail" && selectedActivity && (
        <MiniActionSheet title={selectedActivity.title} subtitle={`${selectedActivity.product} · ${selectedActivity.status}`} onClose={() => setActivePanel(null)}>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "预算", value: selectedActivity.budget },
              { label: "线索", value: selectedActivity.leads },
              { label: "进度", value: `${selectedActivity.progress}%` },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-[#F7F9FB] p-3 text-center">
                <div className="text-[9px] font-black text-gray-400">{item.label}</div>
                <div className="mt-1 text-[15px] font-black text-gray-950">{item.value}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-2xl bg-[#F7FFE8] p-3 text-[11px] font-bold leading-5 text-[#4D6400]">
            当前活动建议继续保留预算，优先补齐素材与社群话术，复盘时重点看询单到成交的转化。
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button onClick={() => toast.info("已打开素材配置")} className="h-12 rounded-2xl bg-gray-100 text-[12px] font-black text-gray-700">
              配置素材
            </button>
            <button onClick={() => toast.success("活动排期已更新")} className="h-12 rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">
              更新排期
            </button>
          </div>
        </MiniActionSheet>
      )}
    </div>
  );
}

export function MiniDistribution({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'links' | 'invites' | 'rewards'>('links');
  const [activePanel, setActivePanel] = useState<"create" | "rule" | null>(null);
  const [fissionTarget, setFissionTarget] = useState('卖商品');
  const links = [
    { title: "温控杯裂变海报", channel: "朋友圈", uv: "2,480", orders: "86", reward: "¥1,260" },
    { title: "新人首单邀请码", channel: "社群", uv: "1,126", orders: "42", reward: "¥680" },
    { title: "平台招商长链路", channel: "私聊", uv: "684", orders: "18", reward: "¥420" },
  ];

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col">
      <div className="bg-black text-white relative overflow-hidden rounded-b-[28px] px-4 pt-4 pb-5">
        <div className="absolute right-[-40px] top-[-50px] h-36 w-36 rounded-full bg-[#CCFF00] blur-[80px] opacity-25" />
        <div className="relative z-10 flex items-center gap-3">
          <button onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 active:bg-white/20">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-[20px] font-black leading-none">分销裂变</h1>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#CCFF00]">Fission Growth</p>
          </div>
          <button onClick={() => setActivePanel("create")} className="ml-auto rounded-full bg-[#CCFF00] px-3 py-2 text-[10px] font-black text-black">
            新建链路
          </button>
        </div>

        <div className="relative z-10 mt-4 rounded-[22px] border border-white/10 bg-white/5 p-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[10px] font-black text-white/45">本周裂变成交</div>
              <div className="mt-1 text-[30px] font-black leading-none">146单</div>
            </div>
            <div className="rounded-2xl bg-[#CCFF00] px-3 py-2 text-right text-black">
              <div className="text-[9px] font-black">邀请转化</div>
              <div className="text-[16px] font-black">18.4%</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: "访问", value: "4.2k" },
              { label: "邀请", value: "326" },
              { label: "奖励", value: "¥2.3k" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-black/35 px-3 py-2">
                <div className="text-[9px] font-bold text-white/45">{item.label}</div>
                <div className="mt-1 text-[14px] font-black">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mb-3 flex rounded-2xl bg-white p-1 shadow-sm">
          {[
            { id: "links", label: "裂变链路" },
            { id: "invites", label: "邀请记录" },
            { id: "rewards", label: "奖励规则" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 rounded-xl py-2 text-[11px] font-black ${activeTab === tab.id ? "bg-black text-[#CCFF00]" : "text-gray-400"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "links" && (
          <div className="space-y-3 pb-5">
            {links.map((item) => (
              <div key={item.title} className="rounded-[22px] bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[14px] font-black text-gray-950">{item.title}</div>
                    <div className="mt-1 text-[10px] font-bold text-gray-400">{item.channel} · 自动带追踪参数</div>
                  </div>
                  <button onClick={() => toast.success("裂变链接已复制")} className="rounded-full bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">
                    复制
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    { label: "访问", value: item.uv },
                    { label: "成交", value: item.orders },
                    { label: "奖励", value: item.reward },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-2xl bg-[#F7F9FB] px-3 py-2">
                      <div className="text-[9px] font-black text-gray-400">{stat.label}</div>
                      <div className="mt-1 text-[13px] font-black text-gray-950">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "invites" && (
          <div className="rounded-[22px] bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[14px] font-black text-black">最近邀请</div>
              <span className="rounded-full bg-[#CCFF00] px-2 py-1 text-[9px] font-black text-black">326条</span>
            </div>
            {[
              { name: "李青", source: "温控杯裂变海报", time: "10分钟前", status: "已成交" },
              { name: "张敏", source: "新人首单邀请码", time: "32分钟前", status: "已留资" },
              { name: "王山", source: "平台招商长链路", time: "1小时前", status: "待跟进" },
            ].map((item) => (
              <div key={item.name} className="flex items-center gap-3 border-b border-gray-100 py-3 last:border-b-0">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-[12px] font-black text-[#CCFF00]">{item.name[0]}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-[12px] font-black text-gray-950">{item.name}</div>
                  <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">{item.source} · {item.time}</div>
                </div>
                <span className="rounded-full bg-[#F7FFE8] px-2 py-1 text-[9px] font-black text-[#6d8a00]">{item.status}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "rewards" && (
          <div className="space-y-3">
            {[
              { title: "首单奖励", desc: "邀请客户首单成交后发放", value: "¥20/单" },
              { title: "团队加速", desc: "渠道商邀请渠道商，按等级获得额外奖励", value: "3%-8%" },
              { title: "活动加码", desc: "活动期可临时提高奖励", value: "可配置" },
            ].map((item) => (
              <button key={item.title} onClick={() => setActivePanel("rule")} className="w-full rounded-[22px] bg-white p-4 text-left shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[14px] font-black text-gray-950">{item.title}</div>
                    <div className="mt-1 text-[10px] font-bold text-gray-400">{item.desc}</div>
                  </div>
                  <div className="rounded-2xl bg-[#CCFF00] px-3 py-2 text-[12px] font-black text-black">{item.value}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {activePanel === "create" && (
        <MiniActionSheet title="新建裂变链路" subtitle="选择商品、奖励和投放渠道" onClose={() => setActivePanel(null)}>
          <div className="space-y-3">
            <div>
              <div className="mb-2 text-[11px] font-black text-gray-500">裂变目标</div>
              <div className="grid grid-cols-3 gap-2">
                {["卖商品", "招渠道商", "拉客户"].map((item) => (
                  <button key={item} onClick={() => setFissionTarget(item)} className={`rounded-2xl px-2 py-3 text-[11px] font-black ${fissionTarget === item ? 'bg-black text-[#CCFF00]' : 'bg-[#F7F9FB] text-gray-700'}`}>{item}</button>
                ))}
              </div>
            </div>
            <button
              onClick={() => {
                setActivePanel(null);
                toast.success("裂变链路已生成");
              }}
              className="h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
            >
              生成裂变链路
            </button>
          </div>
        </MiniActionSheet>
      )}

      {activePanel === "rule" && (
        <MiniActionSheet title="奖励规则配置" subtitle="用于控制裂变成本和渠道商激励" onClose={() => setActivePanel(null)}>
          <div className="rounded-2xl bg-[#F7FFE8] p-3 text-[11px] font-bold leading-5 text-[#4D6400]">
            建议把首单奖励控制在单品毛利的 15%-25%，高客单商品可使用阶梯奖励，避免固定补贴过高。
          </div>
          <button onClick={() => setActivePanel(null)} className="mt-4 h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">
            保存规则
          </button>
        </MiniActionSheet>
      )}
    </div>
  );
}

export function MiniMarketingMaterials({ onBack }: { onBack: () => void }) {
  const [activeType, setActiveType] = useState<'all' | 'poster' | 'copy' | 'video'>('all');
  const [selectedPack, setSelectedPack] = useState("温控杯");
  const [activePanel, setActivePanel] = useState<"ai" | "filter" | "material" | "share" | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<any>(null);
  const [channelFilter, setChannelFilter] = useState('朋友圈');
  const packs = ["温控杯", "运动套装", "抗衰胶囊", "企业服务"];
  const materials = [
    { title: "朋友圈九宫格海报", type: "poster", product: "温控杯", stat: "转发 128", tag: "高转化", icon: ImageIcon },
    { title: "私域成交话术", type: "copy", product: "温控杯", stat: "复制 86", tag: "成交", icon: FileText },
    { title: "15秒短视频脚本", type: "video", product: "运动套装", stat: "播放 2.4k", tag: "种草", icon: Play },
    { title: "社群预热文案", type: "copy", product: "抗衰胶囊", stat: "复制 64", tag: "社群", icon: MessageCircle },
    { title: "招商长图说明", type: "poster", product: "企业服务", stat: "下载 42", tag: "招商", icon: ImageIcon },
  ];
  const filteredMaterials = materials.filter((item) => {
    const matchType = activeType === "all" || item.type === activeType;
    const matchPack = selectedPack === "全部" || item.product === selectedPack;
    return matchType && matchPack;
  });

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col">
      <div className="bg-[#CCFF00] relative overflow-hidden rounded-b-[28px] px-4 pt-4 pb-5">
        <div className="absolute right-[-30px] top-[-40px] h-28 w-28 rounded-full bg-white/50 blur-3xl" />
        <div className="relative z-10 flex items-center gap-3">
          <button onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-[#CCFF00] active:bg-gray-900">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[20px] font-black leading-none text-black">推广素材</h1>
            <p className="mt-1 text-[10px] font-black uppercase tracking-[0.12em] text-black/45">Material Studio</p>
          </div>
          <button onClick={() => setActivePanel("ai")} className="ml-auto rounded-full bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">
            AI生成
          </button>
        </div>

        <div className="relative z-10 mt-4 rounded-[22px] bg-black p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-black text-white/45">本周素材转化</div>
              <div className="mt-1 text-[28px] font-black leading-none">18.2%</div>
            </div>
            <Sparkles className="h-8 w-8 text-[#CCFF00]" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: "素材", value: "42" },
              { label: "复制", value: "318" },
              { label: "下载", value: "96" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/10 px-3 py-2">
                <div className="text-[9px] font-bold text-white/45">{item.label}</div>
                <div className="mt-1 text-[14px] font-black">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mb-3 flex items-center gap-2 rounded-2xl bg-white p-2 shadow-sm">
          <Search className="h-4 w-4 text-gray-400" />
          <input className="min-w-0 flex-1 bg-transparent text-[11px] font-bold outline-none placeholder:text-gray-300" placeholder="搜索商品、素材、渠道..." />
          <button onClick={() => setActivePanel("filter")} className="flex h-8 w-8 items-center justify-center rounded-xl bg-black text-[#CCFF00]">
            <Filter className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-3 flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
          {["全部", ...packs].map((pack) => (
            <button
              key={pack}
              onClick={() => setSelectedPack(pack)}
              className={`shrink-0 rounded-full px-3 py-2 text-[10px] font-black ${selectedPack === pack ? "bg-black text-[#CCFF00]" : "bg-white text-gray-500"}`}
            >
              {pack}
            </button>
          ))}
        </div>

        <div className="mb-3 grid grid-cols-4 gap-2">
          {[
            { id: "all", label: "全部", icon: Layers },
            { id: "poster", label: "海报", icon: ImageIcon },
            { id: "copy", label: "文案", icon: FileText },
            { id: "video", label: "视频", icon: Play },
          ].map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setActiveType(type.id as any)}
                className={`rounded-2xl p-2.5 text-center ${activeType === type.id ? "bg-[#CCFF00] text-black" : "bg-white text-gray-500"}`}
              >
                <Icon className="mx-auto mb-1 h-4 w-4" />
                <div className="text-[9px] font-black">{type.label}</div>
              </button>
            );
          })}
        </div>

        <div className="mb-3 rounded-[20px] bg-white p-3 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-[14px] font-black text-black">推荐素材包</div>
            <span className="rounded-full bg-[#F7FFE8] px-2 py-1 text-[9px] font-black text-[#6d8a00]">按商品打包</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {packs.slice(0, 4).map((pack, index) => (
              <button key={pack} onClick={() => setSelectedPack(pack)} className="rounded-2xl bg-[#F8FAFC] p-3 text-left active:bg-[#F1F5F9]">
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-black text-[#CCFF00]">
                  <Package className="h-4 w-4" />
                </div>
                <div className="text-[11px] font-black text-gray-950">{pack}素材包</div>
                <div className="mt-0.5 text-[8px] font-bold text-gray-400">{6 + index} 个素材 · 已审核</div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 pb-4">
          {filteredMaterials.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-[20px] bg-white p-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F5F7F9]">
                    <Icon className="h-7 w-7 text-black" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-[12px] font-black text-gray-950">{item.title}</span>
                      <span className="shrink-0 rounded-full bg-[#CCFF00] px-1.5 py-0.5 text-[8px] font-black text-black">{item.tag}</span>
                    </div>
                    <div className="mt-1 text-[9px] font-bold text-gray-400">{item.product} · {item.stat}</div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-gray-100 pt-3">
                  <button
                    onClick={() => {
                      setSelectedMaterial(item);
                      setActivePanel("material");
                    }}
                    className="rounded-xl bg-gray-50 py-2 text-[10px] font-black text-gray-600"
                  >
                    <Copy className="mx-auto mb-0.5 h-3.5 w-3.5" />复制
                  </button>
                  <button
                    onClick={() => {
                      setSelectedMaterial(item);
                      toast.success(`${item.title}已加入下载队列`);
                    }}
                    className="rounded-xl bg-gray-50 py-2 text-[10px] font-black text-gray-600"
                  >
                    <Download className="mx-auto mb-0.5 h-3.5 w-3.5" />下载
                  </button>
                  <button
                    onClick={() => {
                      setSelectedMaterial(item);
                      setActivePanel("share");
                    }}
                    className="rounded-xl bg-black py-2 text-[10px] font-black text-[#CCFF00]"
                  >
                    <Share2 className="mx-auto mb-0.5 h-3.5 w-3.5" />分享
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activePanel === "ai" && (
        <MiniActionSheet title="AI 生成推广素材" subtitle="选择商品和渠道，生成后进入素材库待审核" onClose={() => setActivePanel(null)}>
          <div className="space-y-3">
            <div>
              <div className="mb-2 text-[11px] font-black text-gray-500">选择商品</div>
              <div className="grid grid-cols-2 gap-2">
                {packs.map((pack) => (
                  <button
                    key={pack}
                    onClick={() => setSelectedPack(pack)}
                    className={`rounded-2xl px-3 py-3 text-left text-[12px] font-black ${selectedPack === pack ? "bg-black text-[#CCFF00]" : "bg-[#F7F9FB] text-gray-700"}`}
                  >
                    {pack}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-[11px] font-black text-gray-500">生成内容</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "poster", label: "海报", icon: ImageIcon },
                  { id: "copy", label: "文案", icon: FileText },
                  { id: "video", label: "脚本", icon: Play },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button key={item.id} onClick={() => setActiveType(item.id as any)} className="rounded-2xl bg-[#F7F9FB] px-2 py-3 text-[11px] font-black text-gray-700">
                      <Icon className="mx-auto mb-1 h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <button
              onClick={() => {
                setActivePanel(null);
                toast.success(`已生成${selectedPack}推广素材草稿`);
              }}
              className="h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
            >
              <Wand2 className="mr-1 inline h-4 w-4" />
              生成素材草稿
            </button>
          </div>
        </MiniActionSheet>
      )}

      {activePanel === "filter" && (
        <MiniActionSheet title="筛选素材" subtitle="按商品、类型和渠道快速定位可用素材" onClose={() => setActivePanel(null)}>
          <div className="space-y-4">
            <div>
              <div className="mb-2 text-[11px] font-black text-gray-500">商品素材包</div>
              <div className="flex flex-wrap gap-2">
                {["全部", ...packs].map((pack) => (
                  <button
                    key={pack}
                    onClick={() => setSelectedPack(pack)}
                    className={`rounded-full px-3 py-2 text-[10px] font-black ${selectedPack === pack ? "bg-black text-[#CCFF00]" : "bg-gray-100 text-gray-500"}`}
                  >
                    {pack}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-[11px] font-black text-gray-500">投放渠道</div>
              <div className="grid grid-cols-3 gap-2">
                {["朋友圈", "社群", "私聊", "短视频", "招商", "复购"].map((channel) => (
                  <button key={channel} onClick={() => setChannelFilter(channel)} className={`rounded-2xl py-3 text-[11px] font-black ${channelFilter === channel ? 'bg-black text-[#CCFF00]' : 'bg-[#F7F9FB] text-gray-700'}`}>
                    {channel}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={() => setActivePanel(null)} className="h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">
              应用筛选
            </button>
          </div>
        </MiniActionSheet>
      )}

      {activePanel === "material" && selectedMaterial && (
        <MiniActionSheet title="复制素材内容" subtitle={`${selectedMaterial.product} · ${selectedMaterial.title}`} onClose={() => setActivePanel(null)}>
          <div className="rounded-2xl bg-[#F7F9FB] p-4">
            <div className="text-[12px] font-black text-gray-950">推荐文案</div>
            <p className="mt-2 text-[12px] font-bold leading-6 text-gray-600">
              今天主推{selectedMaterial.product}，已整理好商品亮点、价格利益点和成交引导。建议搭配一张实拍图，结尾引导客户私聊领取专属方案。
            </p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <button onClick={() => toast.success("已复制短文案")} className="h-12 rounded-2xl bg-gray-100 text-[12px] font-black text-gray-700">
              复制短文案
            </button>
            <button onClick={() => toast.success("已复制完整素材")} className="h-12 rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">
              复制完整素材
            </button>
          </div>
        </MiniActionSheet>
      )}

      {activePanel === "share" && selectedMaterial && (
        <MiniActionSheet title="分享素材" subtitle={`${selectedMaterial.product} · ${selectedMaterial.title}`} onClose={() => setActivePanel(null)}>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "朋友圈", icon: ImageIcon },
              { label: "社群", icon: Users },
              { label: "私聊", icon: MessageCircle },
              { label: "链接", icon: Send },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setActivePanel(null);
                    toast.success(`已分享到${item.label}`);
                  }}
                  className="rounded-2xl bg-[#F7F9FB] px-2 py-3 text-[10px] font-black text-gray-700"
                >
                  <Icon className="mx-auto mb-1 h-5 w-5 text-black" />
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-4 rounded-2xl bg-[#F7FFE8] p-3 text-[11px] font-bold leading-5 text-[#4D6400]">
            分享时会自动带上商品追踪参数，用于统计复制、点击、询单和成交。
          </div>
        </MiniActionSheet>
      )}
    </div>
  );
}

export function MiniPlatformConfig({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'home' | 'theme' | 'modules' | 'cps'>('home');
  const [activeTheme, setActiveTheme] = useState('赛博荧光');
  const [showLayoutPanel, setShowLayoutPanel] = useState(false);
  const [selectedLayoutBlock, setSelectedLayoutBlock] = useState('品牌与搜索');
  const [modules, setModules] = useState([
    { name: "首页运营区", desc: "轮播、推荐商品、活动入口", enabled: true },
    { name: "商品瀑布流", desc: "按平台选品池自动展示", enabled: true },
    { name: "招商入口", desc: "渠道申请、邀请码和规则说明", enabled: true },
    { name: "内容素材区", desc: "推广素材、课程和公告", enabled: false },
  ]);
  const [cpsAccounts, setCpsAccounts] = useState<CpsChannelAccount[]>(() => readCpsChannelAccounts());
  const [bindingIdentity, setBindingIdentity] = useState<CpsIdentityType | null>(null);
  const [bindingName, setBindingName] = useState("");
  const [bindingId, setBindingId] = useState("");

  const bindWechatAccount = () => {
    if (!bindingIdentity || !bindingName.trim() || !bindingId.trim()) {
      toast.error("请填写身份、账号名称和账号 ID");
      return;
    }
    const account: CpsChannelAccount = {
      id: `wechat-${Date.now()}`,
      channel: "wechat_shop",
      identityType: bindingIdentity,
      accountName: bindingName.trim(),
      accountId: bindingId.trim(),
      authorizationStatus: "active",
      relationChainStatus: "valid",
      permissionScopes: ["relation_chain:create", "commission:write", "order:read"],
      expiresAt: "2027-09-03",
      isDefault: !cpsAccounts.some((item) => item.channel === "wechat_shop" && item.isDefault),
    };
    const next = [...cpsAccounts, account];
    setCpsAccounts(next);
    saveCpsChannelAccounts(next);
    setBindingIdentity(null);
    setBindingName("");
    setBindingId("");
    toast.success("微信小店 CPS 账号已绑定，关系链与佣金权限已生效");
  };

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col">
      <div className="bg-[#CCFF00] relative overflow-hidden rounded-b-[28px] px-4 pt-4 pb-5">
        <div className="absolute right-[-30px] top-[-40px] h-28 w-28 rounded-full bg-white/50 blur-3xl" />
        <div className="relative z-10 rounded-[22px] bg-black p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-black text-white/45">当前装修方案</div>
              <div className="mt-1 text-[22px] font-black leading-none">平台标准店铺</div>
            </div>
            <div className="rounded-2xl bg-[#CCFF00] px-3 py-2 text-right text-black">
              <div className="text-[9px] font-black">完成度</div>
              <div className="text-[16px] font-black">86%</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: "页面", value: "5" },
              { label: "模块", value: "12" },
              { label: "素材", value: "38" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/10 px-3 py-2">
                <div className="text-[9px] font-bold text-white/45">{item.label}</div>
                <div className="mt-1 text-[14px] font-black">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mb-3 flex rounded-2xl bg-white p-1 shadow-sm">
          {[
            { id: "home", label: "首页" },
            { id: "theme", label: "主题" },
            { id: "modules", label: "模块" },
            { id: "cps", label: "CPS账号" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 rounded-xl py-2 text-[11px] font-black ${activeTab === tab.id ? "bg-black text-[#CCFF00]" : "text-gray-400"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "home" && (
          <div className="space-y-3">
            <div className="rounded-[22px] bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <div className="text-[14px] font-black text-gray-950">首页预览结构</div>
                  <div className="mt-1 text-[10px] font-bold text-gray-400">用户进入平台后的第一屏</div>
                </div>
                <Monitor className="h-5 w-5 text-gray-400" />
              </div>
              <div className="rounded-[18px] border border-gray-100 bg-[#F7F9FB] p-3">
                {["顶部品牌区", "主推商品区", "招商入口", "活动素材区"].map((item, index) => (
                  <div key={item} className="mb-2 flex items-center gap-2 last:mb-0">
                    <span className={`${index === 1 ? "bg-[#CCFF00]" : "bg-white"} flex h-7 w-7 items-center justify-center rounded-xl text-[10px] font-black text-black`}>{index + 1}</span>
                    <span className="text-[12px] font-black text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={`flex items-center gap-3 rounded-[22px] border p-3 shadow-sm ${cpsAccounts.some((item) => item.channel === "wechat_shop" && item.authorizationStatus === "active" && item.relationChainStatus === "valid") ? "border-[#CCFF00] bg-[#F7FFE8]" : "border-orange-200 bg-white"}`}>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-black text-[10px] font-black text-[#CCFF00]">CPS</div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-black text-gray-950">微信小店 CPS 账号</div>
                <div className="mt-1 text-[10px] font-bold text-gray-500">{cpsAccounts.some((item) => item.channel === "wechat_shop" && item.authorizationStatus === "active" && item.relationChainStatus === "valid") ? "关系链有效 · 可配置佣金与发布" : "未绑定 MCN / 团长账号 · 暂不能发布微信 CPS"}</div>
              </div>
              <button onClick={() => setActiveTab("cps")} className="shrink-0 rounded-full bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">{cpsAccounts.some((item) => item.channel === "wechat_shop") ? "管理" : "去绑定"}</button>
            </div>
            <button onClick={() => setShowLayoutPanel(true)} className="h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">
              调整首页布局
            </button>
          </div>
        )}

        {activeTab === "theme" && (
          <div className="space-y-3">
            {[
              { name: "赛博荧光", color: "#CCFF00" },
              { name: "专业白底", color: "#F8FAFC" },
              { name: "品牌黑金", color: "#111827" },
            ].map((theme) => (
              <button key={theme.name} onClick={() => { setActiveTheme(theme.name); toast.success(`已切换为${theme.name}`); }} className={`flex w-full items-center gap-3 rounded-[22px] bg-white p-4 text-left shadow-sm ${activeTheme === theme.name ? 'ring-2 ring-[#CCFF00]' : ''}`}>
                <span className="h-10 w-10 rounded-2xl border border-gray-200" style={{ backgroundColor: theme.color }} />
                <div className="flex-1">
                  <div className="text-[13px] font-black text-gray-950">{theme.name}</div>
                  <div className="mt-1 text-[10px] font-bold text-gray-400">适配平台端、渠道端和商品页</div>
                </div>
                {activeTheme === theme.name && <Check className="h-5 w-5 text-[#6d8a00]" />}
              </button>
            ))}
          </div>
        )}

        {activeTab === "modules" && (
          <div className="space-y-3">
            {modules.map((item) => (
              <div key={item.name} className="flex items-center gap-3 rounded-[22px] bg-white p-4 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-[#CCFF00]">
                  <Layout className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-black text-gray-950">{item.name}</div>
                  <div className="mt-1 truncate text-[10px] font-bold text-gray-400">{item.desc}</div>
                </div>
                <button type="button" aria-label={`${item.enabled ? '关闭' : '开启'}${item.name}`} onClick={() => setModules(current => current.map(module => module.name === item.name ? { ...module, enabled: !module.enabled } : module))} className={`relative h-6 w-11 rounded-full ${item.enabled ? "bg-[#CCFF00]" : "bg-gray-200"}`}>
                  <span className={`absolute top-1 h-4 w-4 rounded-full bg-black transition-all ${item.enabled ? "left-6" : "left-1"}`} />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "cps" && (
          <div className="space-y-3">
            <div className="rounded-[22px] bg-black p-4 text-white shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[15px] font-black">渠道账号与关系链</div>
                  <div className="mt-1 text-[10px] font-bold text-white/55">平台 CPS 发布前必须绑定有效 MCN 或团长账号</div>
                </div>
                <div className={`rounded-full px-2 py-1 text-[9px] font-black ${cpsAccounts.some((item) => item.channel === "wechat_shop" && item.authorizationStatus === "active" && item.relationChainStatus === "valid") ? "bg-[#CCFF00] text-black" : "bg-white/10 text-white/60"}`}>
                  {cpsAccounts.filter((item) => item.channel === "wechat_shop").length ? "微信已绑定" : "微信未绑定"}
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white/10 p-2"><div className="text-[9px] text-white/45">已绑定账号</div><div className="mt-1 text-[16px] font-black">{cpsAccounts.length}</div></div>
                <div className="rounded-xl bg-white/10 p-2"><div className="text-[9px] text-white/45">有效关系链</div><div className="mt-1 text-[16px] font-black">{cpsAccounts.filter((item) => item.relationChainStatus === "valid").length}</div></div>
                <div className="rounded-xl bg-white/10 p-2"><div className="text-[9px] text-white/45">可配佣金</div><div className="mt-1 text-[16px] font-black">{cpsAccounts.filter((item) => item.permissionScopes.includes("commission:write")).length}</div></div>
              </div>
            </div>

            {cpsAccounts.map((account) => (
              <div key={account.id} className="rounded-[22px] bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2"><div className="text-[14px] font-black text-gray-950">{account.accountName}</div><span className="rounded-full bg-[#F1FFD0] px-2 py-0.5 text-[9px] font-black text-[#557400]">{account.identityType === "mcn" ? "MCN" : "团长"}</span></div>
                    <div className="mt-1 text-[10px] font-bold text-gray-400">{CPS_CHANNEL_LABELS[account.channel]} · {account.accountId}</div>
                  </div>
                  <span className="rounded-full bg-[#CCFF00] px-2 py-1 text-[9px] font-black text-black">关系链有效</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-bold">
                  <div className="rounded-xl bg-[#F7F9FB] p-2"><div className="text-gray-400">账号权限</div><div className="mt-1 text-gray-900">可生成关系链 · 可配佣金</div></div>
                  <div className="rounded-xl bg-[#F7F9FB] p-2"><div className="text-gray-400">授权有效期</div><div className="mt-1 text-gray-900">至 {account.expiresAt}</div></div>
                </div>
              </div>
            ))}

            {bindingIdentity ? (
              <div className="rounded-[22px] border border-[#CCFF00] bg-[#F7FFE8] p-4">
                <div className="text-[13px] font-black text-gray-950">绑定微信小店 CPS 账号</div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[{ id: "mcn" as const, label: "MCN 身份" }, { id: "leader" as const, label: "团长身份" }].map((identity) => <button key={identity.id} onClick={() => setBindingIdentity(identity.id)} className={`h-10 rounded-xl text-[11px] font-black ${bindingIdentity === identity.id ? "bg-black text-[#CCFF00]" : "bg-white text-gray-500 border border-gray-200"}`}>{identity.label}</button>)}
                </div>
                <input value={bindingName} onChange={(event) => setBindingName(event.target.value)} placeholder="账号名称" className="mt-3 h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-[11px] font-bold outline-none" />
                <input value={bindingId} onChange={(event) => setBindingId(event.target.value)} placeholder="MCN/团长账号 ID" className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-[11px] font-bold outline-none" />
                <div className="mt-2 rounded-xl bg-white px-3 py-2 text-[10px] font-bold text-gray-500">模拟授权校验：将开通关系链创建、佣金配置和订单归因权限。</div>
                <button onClick={bindWechatAccount} className="mt-3 h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">完成授权并绑定</button>
              </div>
            ) : (
              <button onClick={() => setBindingIdentity("mcn")} className="h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">绑定微信小店 CPS 账号</button>
            )}
          </div>
        )}
      </div>

      {showLayoutPanel && (
        <MiniActionSheet title="调整首页布局" subtitle="选择首屏重点，保存后同步到平台渠道端" onClose={() => setShowLayoutPanel(false)}>
          <div className="space-y-2">
            {["品牌与搜索", "主推商品", "活动入口", "招商入口", "内容素材"].map((item, index) => (
              <button key={item} onClick={() => setSelectedLayoutBlock(item)} className={`flex h-11 w-full items-center gap-3 rounded-2xl px-3 text-left ${selectedLayoutBlock === item ? 'bg-[#F7FFE8] ring-1 ring-[#CCFF00]' : 'bg-[#F7F9FB]'}`}>
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">{index + 1}</span>
                <span className="flex-1 text-[11px] font-black text-gray-800">{item}</span>
                <Layers className="h-4 w-4 text-gray-300" />
              </button>
            ))}
          </div>
          <button onClick={() => { setShowLayoutPanel(false); toast.success('首页布局已保存'); }} className="mt-3 h-12 w-full rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">保存布局</button>
        </MiniActionSheet>
      )}
    </div>
  );
}

export function MiniOperationSettings({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full bg-white flex flex-col">
      <div className="flex items-center gap-3 p-4 bg-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] rounded-full blur-[80px] opacity-20"></div>
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors relative z-10">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <Layers className="w-5 h-5 text-[#CCFF00]" />
        <h1 className="font-black text-lg relative z-10">运营设置</h1>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <p className="text-center text-gray-500 py-8">运营设置内容...</p>
      </div>
    </div>
  );
}

export function MiniAgentMode({ onBack }: { onBack: () => void }) {
  const [activeMode, setActiveMode] = useState("等级渠道模式");
  const modes = [
    { name: "等级渠道模式", desc: "G1-G5 按等级获得权限、分润和晋升条件", stats: ["5级", "自动晋升", "商品授权"] },
    { name: "区域合伙模式", desc: "按城市/区域分配经营范围和平台经销权益", stats: ["区域保护", "招商池", "业绩考核"] },
    { name: "项目渠道模式", desc: "围绕单个项目或商品线授权渠道商推广", stats: ["项目授权", "短链追踪", "单品分润"] },
  ];

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col">
      <div className="bg-black text-white relative overflow-hidden rounded-b-[28px] px-4 pt-4 pb-5">
        <div className="absolute right-[-40px] top-[-50px] h-36 w-36 rounded-full bg-[#CCFF00] blur-[80px] opacity-25" />
        <div className="relative z-10 flex items-center gap-3">
          <button onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 active:bg-white/20">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[20px] font-black leading-none">渠道模式</h1>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#CCFF00]">Agent Mode Setting</p>
          </div>
          <button onClick={() => toast.success("渠道模式已保存")} className="ml-auto rounded-full bg-[#CCFF00] px-3 py-2 text-[10px] font-black text-black">
            保存
          </button>
        </div>

        <div className="relative z-10 mt-4 rounded-[22px] border border-white/10 bg-white/5 p-4">
          <div className="text-[10px] font-black text-white/45">当前平台模式</div>
          <div className="mt-1 text-[24px] font-black leading-none text-[#CCFF00]">{activeMode}</div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {["G1-G5", "商品授权", "自动晋升"].map((item) => (
              <div key={item} className="rounded-2xl bg-black/35 px-3 py-2 text-[10px] font-black text-white/70">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mb-4 rounded-[22px] bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <div className="text-[14px] font-black text-gray-950">平台渠道商规则</div>
              <div className="mt-1 text-[10px] font-bold text-gray-400">定义渠道身份、授权范围和晋升逻辑</div>
            </div>
            <Layers className="h-5 w-5 text-gray-400" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "等级", value: "5" },
              { label: "角色", value: "3类" },
              { label: "模板", value: "4套" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-[#F7F9FB] px-3 py-2">
                <div className="text-[9px] font-black text-gray-400">{item.label}</div>
                <div className="mt-1 text-[14px] font-black text-gray-950">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {modes.map((mode) => (
            <button
              key={mode.name}
              onClick={() => setActiveMode(mode.name)}
              className={`w-full rounded-[22px] p-4 text-left shadow-sm transition-all ${activeMode === mode.name ? "bg-[#F7FFE8] ring-2 ring-[#CCFF00]" : "bg-white"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[14px] font-black text-gray-950">{mode.name}</div>
                  <div className="mt-1 text-[10px] font-bold leading-4 text-gray-400">{mode.desc}</div>
                </div>
                {activeMode === mode.name && <Check className="h-5 w-5 text-[#6d8a00]" />}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {mode.stats.map((stat) => (
                  <span key={stat} className="rounded-full bg-white px-2 py-1 text-[9px] font-black text-gray-600 shadow-sm">
                    {stat}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        <button onClick={() => toast.info('请在模式配置中编辑 D1-D5 等级与权限')} className="mt-4 h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">
          编辑等级与权限
        </button>
      </div>
    </div>
  );
}

export function MiniProductOperation({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full bg-white flex flex-col">
      <div className="flex items-center gap-3 p-4 bg-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] rounded-full blur-[80px] opacity-20"></div>
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors relative z-10">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <Box className="w-5 h-5 text-[#CCFF00]" />
        <h1 className="font-black text-lg relative z-10">商品运营</h1>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <p className="text-center text-gray-500 py-8">商品运营内容...</p>
      </div>
    </div>
  );
}
