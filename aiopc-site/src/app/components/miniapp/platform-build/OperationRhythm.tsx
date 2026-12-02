import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronRight, Plus, X, Users, TrendingUp, DollarSign,
  FileText, Zap, Star, Trash2, Edit2, ChevronLeft
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from "recharts";
import {
  format, startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  addDays, addMonths, subMonths, isSameDay, isSameMonth
} from "date-fns";
import { zhCN } from "date-fns/locale/zh-CN";

const spring = { type: "spring", damping: 30, stiffness: 300 };

// ─── 活动数据 ─────────────────────────────────────────────────
const today = new Date(2026, 4, 10);

const activities = [
  { id: "A001", name: "5·18招商大会", date: new Date(2026, 4, 18), type: "recruitment", status: "upcoming", participants: 0, sales: 0, target: "招募50名G4经理", content: "线下+线上双会场，全面展示平台优势", rules: "报名审核制，G3及以上方可参加", rewards: "当场签约享额外5%返点" },
  { id: "A002", name: "周年庆促销", date: new Date(2026, 4, 15), type: "promotion", status: "upcoming", participants: 0, sales: 0, target: "GMV突破1000万", content: "全品类8折优惠+爆款买一送一", rules: "仅限平台注册成员参与", rewards: "销售排名Top10额外奖励" },
  { id: "A003", name: "母亲节特惠", date: new Date(2026, 4, 11), type: "festival", status: "upcoming", participants: 345, sales: 28000, target: "GMV突破50万", content: "母婴+礼品类目专场", rules: "不限等级参与", rewards: "节日礼品+额外积分" },
  { id: "A004", name: "新品发布会", date: new Date(2026, 4, 5), type: "launch", status: "active", participants: 1280, sales: 358000, target: "首日销售2000单", content: "春季新品全线上市", rules: "G4及以上优先购买权", rewards: "首批进货享额外返利3%" },
  { id: "A005", name: "4月清仓特卖", date: new Date(2026, 3, 28), type: "clearance", status: "ended", participants: 2340, sales: 892000, target: "库存清仓率≥80%", content: "尾货5折特卖", rules: "全员参与", rewards: "销量提成加倍" },
];

const typeColors: Record<string, string> = {
  recruitment: "#a855f7",
  promotion: "#ef4444",
  festival: "#f59e0b",
  launch: "#3b82f6",
  clearance: "#6b7280",
};

const typeLabels: Record<string, string> = {
  recruitment: "招商", promotion: "促销", festival: "节日", launch: "新品", clearance: "清仓"
};

const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
  active: { bg: "bg-green-100", text: "text-green-700", label: "进行中" },
  upcoming: { bg: "bg-blue-100", text: "text-blue-700", label: "未开始" },
  ended: { bg: "bg-gray-100", text: "text-gray-500", label: "已结束" },
};

const templates = [
  { id: "T001", name: "招商冲刺活动", type: "recruitment", uses: 12, icon: "🚀", desc: "适合季度冲刺，招募大量招商经理" },
  { id: "T002", name: "节假日促销模板", type: "festival", uses: 28, icon: "🎉", desc: "标准节假日活动配置，含奖励机制" },
  { id: "T003", name: "新品发布模板", type: "launch", uses: 7, icon: "✨", desc: "新品上市标准流程，含预热+发布+收尾" },
  { id: "T004", name: "季末清仓模板", type: "clearance", uses: 5, icon: "🏷️", desc: "库存清仓通用配置" },
  { id: "T005", name: "日常促销模板", type: "promotion", uses: 34, icon: "💰", desc: "日常满减/折扣活动快速创建" },
];

const monthlyData = [
  { month: "1月", activities: 4, sales: 128 },
  { month: "2月", activities: 3, sales: 89 },
  { month: "3月", activities: 6, sales: 234 },
  { month: "4月", activities: 5, sales: 198 },
  { month: "5月", activities: 3, sales: 145 },
];

const roiData = [
  { name: "招商大会", roi: 380 },
  { name: "周年庆", roi: 520 },
  { name: "母亲节", roi: 290 },
  { name: "新品发布", roi: 440 },
  { name: "清仓特卖", roi: 210 },
];

// ─── 自定义迷你日历 ────────────────────────────────────────────
function MiniCalendar({ onSelectDay }: { onSelectDay: (date: Date, evts: typeof activities) => void }) {
  const [currentMonth, setCurrentMonth] = useState(today);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const weeks: Date[][] = [];
  let day = startDate;
  while (day <= endDate) {
    const week: Date[] = [];
    for (let i = 0; i < 7; i++) {
      week.push(day);
      day = addDays(day, 1);
    }
    weeks.push(week);
  }

  const getEventsForDay = (d: Date) =>
    activities.filter(a => isSameDay(a.date, d));

  const weekDays = ["一", "二", "三", "四", "五", "六", "日"];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* 月份导航 */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
        <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center active:scale-90">
          <ChevronLeft className="w-4 h-4 text-gray-500" />
        </button>
        <span className="text-[13px] font-black text-black">
          {format(currentMonth, "yyyy年 M月")}
        </span>
        <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center active:scale-90">
          <ChevronRight className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* 星期头 */}
      <div className="grid grid-cols-7 px-2 py-1">
        {weekDays.map(d => (
          <div key={d} className="text-center text-[10px] font-bold text-gray-400 py-1">{d}</div>
        ))}
      </div>

      {/* 日期格子 */}
      <div className="px-2 pb-3">
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-0.5 mb-0.5">
            {week.map((d, di) => {
              const evts = getEventsForDay(d);
              const isToday = isSameDay(d, today);
              const inMonth = isSameMonth(d, currentMonth);
              const hasEvts = evts.length > 0;
              return (
                <button key={di} onClick={() => hasEvts && onSelectDay(d, evts)}
                  className={`relative flex flex-col items-center py-1.5 rounded-xl transition-all ${!inMonth ? "opacity-30" : ""} ${hasEvts ? "cursor-pointer hover:bg-gray-50 active:scale-95" : "cursor-default"}`}>
                  <span className={`text-[11px] font-bold w-6 h-6 flex items-center justify-center rounded-full ${isToday ? "bg-black text-[#CCFF00]" : "text-gray-700"}`}>
                    {format(d, "d")}
                  </span>
                  {hasEvts && inMonth && (
                    <div className="flex gap-0.5 mt-0.5">
                      {evts.slice(0, 3).map((e, i) => (
                        <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: typeColors[e.type] }} />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 活动详情抽屉 ──────────────────────────────────────────────
function ActivityDrawer({ activity, onClose }: { activity: typeof activities[0]; onClose: () => void }) {
  const s = statusConfig[activity.status];
  const color = typeColors[activity.type];
  return (
    <motion.div className="fixed inset-0 z-50 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <motion.div className="relative w-full bg-white rounded-t-3xl max-h-[80vh] overflow-y-auto" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={spring}>
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className={`text-[11px] px-2 py-0.5 rounded-full font-black ${s.bg} ${s.text}`}>{s.label}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full font-black text-white" style={{ background: color }}>{typeLabels[activity.type]}</span>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><X className="w-4 h-4" /></button>
          </div>
          <h2 className="font-black text-black text-[16px] mb-1">{activity.name}</h2>
          <p className="text-[11px] text-gray-400 mb-4">📅 {format(activity.date, "yyyy-MM-dd")}</p>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              { label: "参与人数", value: activity.participants.toLocaleString(), icon: Users },
              { label: "销售额", value: `¥${(activity.sales / 10000).toFixed(1)}万`, icon: DollarSign },
              { label: "转化率", value: activity.status === "ended" ? "18.5%" : "-", icon: TrendingUp },
            ].map((d, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-3 text-center">
                <d.icon className="w-4 h-4 mx-auto mb-1 text-gray-400" />
                <div className="text-[13px] font-black text-black">{d.value}</div>
                <div className="text-[10px] text-gray-400">{d.label}</div>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            {[
              { label: "活动目标", content: activity.target },
              { label: "活动内容", content: activity.content },
              { label: "活动规则", content: activity.rules },
              { label: "奖励机制", content: activity.rewards },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-3">
                <span className="text-[10px] text-gray-400 font-bold">{item.label}</span>
                <p className="text-[12px] text-black mt-1">{item.content}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={() => { onClose(); toast.info("编辑活动"); }} className="flex-1 py-3 border border-gray-200 rounded-xl text-[13px] font-bold flex items-center justify-center gap-1">
              <Edit2 className="w-3.5 h-3.5" /> 编辑
            </button>
            <button onClick={() => { onClose(); toast.error("活动已删除"); }} className="flex-1 py-3 border border-red-100 rounded-xl text-[13px] font-bold text-red-500 flex items-center justify-center gap-1">
              <Trash2 className="w-3.5 h-3.5" /> 删除
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── 创建活动弹层 ──────────────────────────────────────────────
function CreateActivityModal({ onClose, prefill }: { onClose: () => void; prefill?: typeof templates[0] }) {
  const [form, setForm] = useState({
    name: prefill ? `基于「${prefill.name}」的新活动` : "",
    date: "2026-05-20",
    type: prefill?.type || "promotion",
    target: "", content: "", rules: "", rewards: "",
  });
  return (
    <motion.div className="fixed inset-0 z-50 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <motion.div className="relative w-full bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={spring}>
        <div className="p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-black text-black">{prefill ? "使用模板创建活动" : "新建活动"}</h3>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><X className="w-4 h-4" /></button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-[11px] font-bold text-gray-500 mb-1 block">活动名称</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black" placeholder="输入活动名称" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-gray-500 mb-1 block">活动日期</label>
                <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black" />
              </div>
              <div>
                <label className="text-[11px] font-bold text-gray-500 mb-1 block">活动类型</label>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black bg-white">
                  {Object.entries(typeLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
            </div>
            {(["target", "content", "rules", "rewards"] as const).map((field) => (
              <div key={field}>
                <label className="text-[11px] font-bold text-gray-500 mb-1 block">
                  {{ target: "活动目标", content: "活动内容", rules: "活动规则", rewards: "奖励机制" }[field]}
                </label>
                <textarea value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black resize-none" rows={2} placeholder="请输入..." />
              </div>
            ))}
          </div>
          <button onClick={() => { onClose(); toast.success("活动创建成功"); }} className="w-full mt-5 py-3.5 bg-black text-[#CCFF00] rounded-xl font-black text-[13px] active:scale-95">创建活动</button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── 日历视图面板 ──────────────────────────────────────────────
function CalendarPanel({ onSelectActivity }: { onSelectActivity: (a: typeof activities[0]) => void }) {
  const [dayActivities, setDayActivities] = useState<typeof activities | null>(null);

  return (
    <div className="space-y-3 pb-4">
      {/* 图例 */}
      <div className="flex flex-wrap gap-3">
        {Object.entries(typeLabels).map(([type, label]) => (
          <div key={type} className="flex items-center gap-1">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: typeColors[type] }} />
            <span className="text-[10px] text-gray-500">{label}</span>
          </div>
        ))}
      </div>

      {/* 自定义日历 */}
      <MiniCalendar onSelectDay={(d, evts) => setDayActivities(evts)} />

      {/* 点击日期弹出活动 */}
      <AnimatePresence>
        {dayActivities && (
          <motion.div className="fixed inset-0 z-50 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/40" onClick={() => setDayActivities(null)} />
            <motion.div className="relative w-full bg-white rounded-t-3xl p-5 max-h-[60vh] overflow-y-auto" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={spring}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-black">当日活动</h3>
                <button onClick={() => setDayActivities(null)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><X className="w-4 h-4" /></button>
              </div>
              <div className="space-y-3">
                {dayActivities.map(a => {
                  const s = statusConfig[a.status];
                  return (
                    <button key={a.id} onClick={() => { setDayActivities(null); onSelectActivity(a); }}
                      className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-xl text-left active:scale-[0.98]">
                      <div className="w-2 h-10 rounded-full flex-shrink-0" style={{ background: typeColors[a.type] }} />
                      <div>
                        <p className="text-[13px] font-black text-black">{a.name}</p>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full ${s.bg} ${s.text}`}>{s.label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300 ml-auto" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 本月活动快览 */}
      <h3 className="text-[12px] font-black text-black px-1">本月活动 ({activities.filter(a => a.date.getMonth() === 4).length})</h3>
      {activities.filter(a => a.date.getMonth() === 4).map((a, i) => {
        const s = statusConfig[a.status];
        return (
          <motion.button key={a.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            onClick={() => onSelectActivity(a)}
            className="w-full bg-white rounded-xl p-3 border border-gray-100 flex items-center gap-3 text-left active:scale-[0.98]">
            <div className="w-1.5 h-10 rounded-full flex-shrink-0" style={{ background: typeColors[a.type] }} />
            <div className="flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[13px] font-black text-black">{a.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${s.bg} ${s.text}`}>{s.label}</span>
              </div>
              <span className="text-[10px] text-gray-400">{format(a.date, "MM月dd日")}</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
          </motion.button>
        );
      })}
    </div>
  );
}

// ─── 活动管理面板 ──────────────────────────────────────────────
function ActivityPanel({ onSelectActivity }: { onSelectActivity: (a: typeof activities[0]) => void }) {
  const [filter, setFilter] = useState<"all" | "active" | "upcoming" | "ended">("all");
  const [showCreate, setShowCreate] = useState(false);
  const filtered = filter === "all" ? activities : activities.filter(a => a.status === filter);

  return (
    <div className="space-y-3 pb-4">
      <div className="flex items-center gap-2">
        <div className="flex-1 flex gap-1.5 overflow-x-auto no-scrollbar">
          {(["all", "upcoming", "active", "ended"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-black whitespace-nowrap transition-all ${filter === f ? "bg-black text-[#CCFF00]" : "bg-white text-gray-500 border border-gray-200"}`}>
              {{ all: "全部", upcoming: "未开始", active: "进行中", ended: "已结束" }[f]}
            </button>
          ))}
        </div>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-1 px-3 py-1.5 bg-black text-[#CCFF00] rounded-full text-[11px] font-black active:scale-95 flex-shrink-0">
          <Plus className="w-3 h-3" /> 新建
        </button>
      </div>
      {filtered.map((a, i) => {
        const s = statusConfig[a.status];
        return (
          <motion.button key={a.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            onClick={() => onSelectActivity(a)}
            className="w-full bg-white rounded-2xl p-4 border border-gray-100 text-left active:scale-[0.98] shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${s.bg} ${s.text}`}>{s.label}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-black text-white" style={{ background: typeColors[a.type] }}>{typeLabels[a.type]}</span>
              </div>
              <span className="text-[10px] text-gray-400">{format(a.date, "MM/dd")}</span>
            </div>
            <h3 className="text-[14px] font-black text-black mb-2">{a.name}</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-1 text-[11px] text-gray-500"><Users className="w-3 h-3" />{a.participants.toLocaleString()}人</div>
              <div className="flex items-center gap-1 text-[11px] text-gray-500"><DollarSign className="w-3 h-3" />¥{(a.sales / 10000).toFixed(1)}万</div>
            </div>
          </motion.button>
        );
      })}
      <AnimatePresence>
        {showCreate && <CreateActivityModal onClose={() => setShowCreate(false)} />}
      </AnimatePresence>
    </div>
  );
}

// ─── 模板库面板 ────────────────────────────────────────────────
function TemplatePanel() {
  const [usingTemplate, setUsingTemplate] = useState<typeof templates[0] | null>(null);

  return (
    <div className="space-y-3 pb-4">
      <p className="text-[11px] text-gray-500 px-1">选择模板快速创建活动，也可保存自定义配置</p>
      {templates.map((t, i) => (
        <motion.div key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
          className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="text-2xl">{t.icon}</span>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[13px] font-black text-black">{t.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-black text-white" style={{ background: typeColors[t.type] }}>{typeLabels[t.type]}</span>
              </div>
              <p className="text-[11px] text-gray-500 mb-2">{t.desc}</p>
              <div className="flex items-center gap-1 text-[10px] text-gray-400"><Star className="w-3 h-3" />已使用 {t.uses} 次</div>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={() => setUsingTemplate(t)} className="flex-1 py-2 bg-black text-[#CCFF00] rounded-xl text-[11px] font-black flex items-center justify-center gap-1 active:scale-95">
              <Zap className="w-3 h-3" /> 使用模板
            </button>
            <button onClick={() => toast.info("查看详情")} className="flex-1 py-2 border border-gray-200 rounded-xl text-[11px] font-bold text-gray-600 flex items-center justify-center gap-1 active:scale-95">
              <FileText className="w-3 h-3" /> 详情
            </button>
          </div>
        </motion.div>
      ))}
      <button onClick={() => toast.info("保存自定义模板")} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-2xl text-[12px] font-bold text-gray-400 flex items-center justify-center gap-2 hover:border-black hover:text-black transition-all">
        <Plus className="w-4 h-4" /> 保存自定义模板
      </button>
      <AnimatePresence>
        {usingTemplate && <CreateActivityModal onClose={() => setUsingTemplate(null)} prefill={usingTemplate} />}
      </AnimatePresence>
    </div>
  );
}

// ─── 数据分析面板 ──────────────────────────────────────────────
function AnalyticsPanel() {
  const totalSales = activities.reduce((acc, a) => acc + a.sales, 0);
  const avgROI = Math.round(roiData.reduce((acc, r) => acc + r.roi, 0) / roiData.length);

  return (
    <div className="space-y-4 pb-4">
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "活动总数", value: activities.length, trend: "+2" },
          { label: "累计销售额", value: `${(totalSales / 10000).toFixed(0)}万`, trend: "+18.5%" },
          { label: "平均ROI", value: `${avgROI}%`, trend: "+12%" },
        ].map((k, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100">
            <div className="text-[14px] font-black text-black">{k.value}</div>
            <div className="text-[10px] text-gray-400">{k.label}</div>
            <div className="text-[10px] text-green-600 font-bold mt-1">{k.trend}</div>
          </motion.div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <h3 className="text-[12px] font-black text-black mb-3">月度销售额趋势（万元）</h3>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Line type="monotone" dataKey="sales" stroke="#CCFF00" strokeWidth={2.5} dot={{ fill: "#000", r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <h3 className="text-[12px] font-black text-black mb-3">活动ROI排行</h3>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={roiData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis type="number" tick={{ fontSize: 10 }} unit="%" />
            <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} width={55} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Bar dataKey="roi" fill="#CCFF00" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── 主组件 ──────────────────────────────────────────────────────
export function OperationRhythm({ onBack }: { onBack: () => void }) {
  const [subTab, setSubTab] = useState<"calendar" | "activity" | "template" | "analytics">("calendar");
  const [selectedActivity, setSelectedActivity] = useState<typeof activities[0] | null>(null);

  const subTabs = [
    { id: "calendar", label: "日历" },
    { id: "activity", label: "活动" },
    { id: "template", label: "模板库" },
    { id: "analytics", label: "分析" },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-5 flex-shrink-0 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <button onClick={onBack} className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center active:scale-90">
              <ChevronRight className="w-4 h-4 rotate-180 text-black" />
            </button>
            <div>
              <h1 className="text-[16px] font-black text-black">操盘节奏</h1>
              <p className="text-[10px] text-black/60">活动日历与营销节奏规划</p>
            </div>
          </div>
          <div className="flex gap-2">
            {subTabs.map(t => (
              <button key={t.id} onClick={() => setSubTab(t.id as any)}
                className={`px-4 py-1.5 rounded-full text-[11px] font-black transition-all ${subTab === t.id ? "bg-black text-[#CCFF00]" : "bg-black/10 text-black/70"}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pt-4 no-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div key={subTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
            {subTab === "calendar" && <CalendarPanel onSelectActivity={setSelectedActivity} />}
            {subTab === "activity" && <ActivityPanel onSelectActivity={setSelectedActivity} />}
            {subTab === "template" && <TemplatePanel />}
            {subTab === "analytics" && <AnalyticsPanel />}
          </motion.div>
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {selectedActivity && <ActivityDrawer activity={selectedActivity} onClose={() => setSelectedActivity(null)} />}
      </AnimatePresence>
    </div>
  );
}