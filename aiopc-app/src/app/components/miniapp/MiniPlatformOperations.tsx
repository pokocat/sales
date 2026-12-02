/**
 * MiniPlatformOperations.tsx
 * 平台运营子页面集合 - 赛博朋克黄绿黑风格
 * 包含：用户管理、团队结构、用户画像、会员体系、客户服务
 */
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronRight, Search, X, Users, Crown, Star, TrendingUp,
  MessageSquare, Check, Filter, Shield, Zap, DollarSign,
  Clock, CheckCircle, AlertCircle, ChevronDown, ChevronUp,
  Phone, Mail, BarChart3, PieChart, Globe, Calendar,
  Award, Lock, Gift, Edit2, Trash2, Plus, Send, User
} from "lucide-react";
import {
  ResponsiveContainer, PieChart as RePieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line
} from "recharts";

const spring = { type: "spring", damping: 30, stiffness: 300 };

// ────────────────────────────────────────────────────────────
// 共用 Header 组件
// ────────────────────────────────────────────────────────────
function PageHeader({
  title, subtitle, onBack, badge, children
}: {
  title: string; subtitle: string; onBack: () => void;
  badge?: string; children?: React.ReactNode;
}) {
  return (
    <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-5 flex-shrink-0 relative overflow-hidden shadow-sm">
      <div className="absolute top-0 right-0 w-44 h-44 bg-white/20 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center active:scale-90">
            <ChevronRight className="w-4 h-4 rotate-180 text-black" />
          </button>
          <div className="flex-1">
            <h1 className="text-[16px] font-black text-black">{title}</h1>
            <p className="text-[10px] text-black/60">{subtitle}</p>
          </div>
          {badge && <span className="bg-black text-[#CCFF00] text-[10px] px-3 py-1.5 rounded-full font-black">{badge}</span>}
        </div>
        {children}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 1. 用户管理 (user_management)
// ════════════════════════════════════════════════════════════
const usersData = [
  { id: "U001", name: "陈志强", avatar: "👨‍💼", level: "G3", levelColor: "#3b82f6", joinDate: "2025-08", gmv: "128.5万", teamSize: 45, status: "active", phone: "138****8888" },
  { id: "U002", name: "林小燕", avatar: "👩‍💼", level: "G4", levelColor: "#f59e0b", joinDate: "2025-10", gmv: "38.2万", teamSize: 12, status: "active", phone: "151****6666" },
  { id: "U003", name: "王大明", avatar: "👨‍💻", level: "G4", levelColor: "#f59e0b", joinDate: "2025-11", gmv: "22.1万", teamSize: 8, status: "active", phone: "185****3333" },
  { id: "U004", name: "张丽华", avatar: "👩‍🎓", level: "G5", levelColor: "#6b7280", joinDate: "2026-01", gmv: "8.6万", teamSize: 0, status: "inactive", phone: "177****1111" },
  { id: "U005", name: "刘强国", avatar: "👨‍🏫", level: "G5", levelColor: "#6b7280", joinDate: "2026-02", gmv: "5.3万", teamSize: 0, status: "active", phone: "139****4444" },
  { id: "U006", name: "赵美丽", avatar: "👩‍💃", level: "G5", levelColor: "#6b7280", joinDate: "2026-03", gmv: "3.8万", teamSize: 0, status: "pending", phone: "180****9999" },
];

export function MiniUserManagement({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState("");
  const [filterLevel, setFilterLevel] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showFilter, setShowFilter] = useState(false);
  const [selectedUser, setSelectedUser] = useState<typeof usersData[0] | null>(null);

  const levels = ["all", "G2", "G3", "G4", "G5"];
  const statuses = [
    { id: "all", label: "全部" },
    { id: "active", label: "活跃" },
    { id: "inactive", label: "休眠" },
    { id: "pending", label: "待激活" },
  ];

  const filtered = usersData.filter(u => {
    const matchSearch = u.name.includes(search) || u.id.includes(search);
    const matchLevel = filterLevel === "all" || u.level === filterLevel;
    const matchStatus = filterStatus === "all" || u.status === filterStatus;
    return matchSearch && matchLevel && matchStatus;
  });

  const stats = [
    { label: "总用户", value: "24,785", color: "#CCFF00" },
    { label: "活跃", value: "19,240", color: "#10b981" },
    { label: "本月新增", value: "+1,280", color: "#3b82f6" },
    { label: "流失率", value: "3.2%", color: "#f59e0b" },
  ];

  const statusConfig: Record<string, { label: string; cls: string }> = {
    active: { label: "活跃", cls: "bg-green-100 text-green-700" },
    inactive: { label: "休眠", cls: "bg-gray-100 text-gray-500" },
    pending: { label: "待激活", cls: "bg-amber-100 text-amber-700" },
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <PageHeader title="用户管理" subtitle="平台成员注册·等级·状态管理" onBack={onBack} badge="24,785人">
        {/* 4项统计 */}
        <div className="grid grid-cols-4 gap-1.5">
          {stats.map((s, i) => (
            <div key={i} className="bg-black/10 rounded-xl p-2 text-center">
              <div className="text-[11px] font-black text-black">{s.value}</div>
              <div className="text-[9px] text-black/60">{s.label}</div>
            </div>
          ))}
        </div>
      </PageHeader>

      <div className="flex-1 overflow-y-auto px-4 pt-4 space-y-3 pb-6 no-scrollbar">
        {/* 搜索栏 */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="搜索姓名 / 用户ID"
              className="w-full bg-white pl-9 pr-3 py-2.5 rounded-xl border border-gray-100 text-[13px] outline-none shadow-sm"
            />
          </div>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${showFilter ? "bg-black text-[#CCFF00]" : "bg-white border border-gray-100"}`}
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>

        {/* 筛选展开 */}
        <AnimatePresence>
          {showFilter && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-white rounded-2xl p-3 border border-gray-100 space-y-2">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold mb-1.5">等级筛选</p>
                  <div className="flex gap-1.5 flex-wrap">
                    {levels.map(l => (
                      <button key={l} onClick={() => setFilterLevel(l)} className={`px-3 py-1 rounded-full text-[11px] font-black transition-all ${filterLevel === l ? "bg-black text-[#CCFF00]" : "bg-gray-100 text-gray-600"}`}>
                        {l === "all" ? "全部" : l}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold mb-1.5">状态筛选</p>
                  <div className="flex gap-1.5 flex-wrap">
                    {statuses.map(s => (
                      <button key={s.id} onClick={() => setFilterStatus(s.id)} className={`px-3 py-1 rounded-full text-[11px] font-black transition-all ${filterStatus === s.id ? "bg-black text-[#CCFF00]" : "bg-gray-100 text-gray-600"}`}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 结果数 */}
        <p className="text-[11px] text-gray-400 px-1">共 {filtered.length} 条结果</p>

        {/* 用户列表 */}
        <div className="space-y-2">
          {filtered.map((u, i) => (
            <motion.button
              key={u.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedUser(u)}
              className="w-full bg-white rounded-2xl p-3.5 flex items-center gap-3 text-left border border-gray-100 shadow-sm"
            >
              <div className="w-11 h-11 rounded-xl bg-gray-50 flex items-center justify-center text-2xl flex-shrink-0">
                {u.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[14px] font-black text-black">{u.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-black" style={{ background: u.levelColor + "20", color: u.levelColor }}>{u.level}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${statusConfig[u.status].cls}`}>{statusConfig[u.status].label}</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-gray-400">
                  <span>GMV {u.gmv}</span>
                  {u.teamSize > 0 && <span>团队 {u.teamSize}人</span>}
                  <span>加入 {u.joinDate}</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
            </motion.button>
          ))}
        </div>

        {/* 新增用户按钮 */}
        <button
          onClick={() => toast.success("打开新增用户表单")}
          className="w-full py-4 bg-black text-[#CCFF00] rounded-2xl text-[13px] font-black flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" /> 邀请新用户加入
        </button>
      </div>

      {/* 用户详情抽屉 */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div className="fixed inset-0 z-50 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedUser(null)} />
            <motion.div className="relative w-full bg-white rounded-t-3xl max-h-[70vh] overflow-y-auto" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={spring}>
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-3xl">{selectedUser.avatar}</div>
                    <div>
                      <h3 className="font-black text-black text-[16px]">{selectedUser.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] px-2 py-0.5 rounded-full font-black" style={{ background: selectedUser.levelColor + "20", color: selectedUser.levelColor }}>{selectedUser.level}</span>
                        <span className="text-[10px] text-gray-400">{selectedUser.id}</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setSelectedUser(null)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label: "累计GMV", value: selectedUser.gmv },
                    { label: "团队人数", value: selectedUser.teamSize + "人" },
                    { label: "加入时间", value: selectedUser.joinDate },
                    { label: "联系电话", value: selectedUser.phone },
                  ].map((item, i) => (
                    <div key={i} className="bg-gray-50 rounded-xl p-3">
                      <div className="text-[10px] text-gray-400 mb-0.5">{item.label}</div>
                      <div className="text-[13px] font-black text-black">{item.value}</div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setSelectedUser(null); toast.info(`发送消息给 ${selectedUser.name}`); }} className="flex-1 py-3 bg-gray-100 rounded-xl text-[13px] font-bold text-gray-700 flex items-center justify-center gap-1">
                    <MessageSquare className="w-4 h-4" /> 发消息
                  </button>
                  <button onClick={() => { setSelectedUser(null); toast.success("等级调整面板"); }} className="flex-1 py-3 bg-black text-[#CCFF00] rounded-xl text-[13px] font-black flex items-center justify-center gap-1">
                    <Crown className="w-4 h-4" /> 调整等级
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 2. 团队结构 (team_structure)
// ════════════════════════════════════════════════════════════
const teamNodes = [
  {
    id: "G1", name: "平台总裁", badge: "👑", color: "#CCFF00", textColor: "text-black", count: 1,
    gmv: "1,285万", growth: "+18%",
    children: [
      {
        id: "G2", name: "选品总监", badge: "💎", color: "#a855f7", textColor: "text-white", count: 8,
        gmv: "856万", growth: "+14%",
        children: [
          {
            id: "G3", name: "招商主席", badge: "🏆", color: "#3b82f6", textColor: "text-white", count: 45,
            gmv: "428万", growth: "+22%",
            children: [
              {
                id: "G4", name: "招商经理", badge: "⭐", color: "#f59e0b", textColor: "text-white", count: 1280,
                gmv: "185万", growth: "+31%", children: []
              },
            ]
          }
        ]
      }
    ]
  }
];

const flatLevels = [
  { id: "G1", name: "平台总裁", badge: "👑", color: "#CCFF00", textOnColor: "text-black", count: 1, gmv: "1,285万", growth: "+18%", avgGmv: "1285万" },
  { id: "G2", name: "选品总监", badge: "💎", color: "#a855f7", textOnColor: "text-white", count: 8, gmv: "856万", growth: "+14%", avgGmv: "107万" },
  { id: "G3", name: "招商主席", badge: "🏆", color: "#3b82f6", textOnColor: "text-white", count: 45, gmv: "428万", growth: "+22%", avgGmv: "9.5万" },
  { id: "G4", name: "招商经理", badge: "⭐", color: "#f59e0b", textOnColor: "text-white", count: 1280, gmv: "185万", growth: "+31%", avgGmv: "1,445" },
  { id: "G5", name: "招商专员", badge: "🌱", color: "#6b7280", textOnColor: "text-white", count: 23450, gmv: "97万", growth: "+45%", avgGmv: "414" },
];

const pieData = flatLevels.map(l => ({ name: l.name, value: l.count, color: l.color }));

export function MiniTeamStructure({ onBack }: { onBack: () => void }) {
  const [viewMode, setViewMode] = useState<"pyramid" | "list">("pyramid");
  const [expandedLevel, setExpandedLevel] = useState<string | null>(null);

  const totalMembers = flatLevels.reduce((a, l) => a + l.count, 0);

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <PageHeader title="团队结构" subtitle="G1-G5 等级人员分布与绩效" onBack={onBack} badge={`${totalMembers.toLocaleString()}人`}>
        {/* 切换 */}
        <div className="flex bg-black/20 rounded-full p-0.5 w-fit">
          {(["pyramid", "list"] as const).map(m => (
            <button key={m} onClick={() => setViewMode(m)} className={`px-4 py-1.5 rounded-full text-[11px] font-black transition-all ${viewMode === m ? "bg-black text-[#CCFF00]" : "text-black/70"}`}>
              {m === "pyramid" ? "金字塔" : "列表视图"}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 no-scrollbar space-y-4">
        {viewMode === "pyramid" ? (
          <>
            {/* 金字塔图 */}
            <div className="bg-black rounded-2xl p-4">
              <h3 className="text-[#CCFF00] text-[12px] font-black mb-3">等级金字塔</h3>
              <div className="flex flex-col items-center gap-1.5">
                {flatLevels.map((level, i) => {
                  const maxCount = 23450;
                  const barPct = Math.max(15, (Math.log(level.count + 1) / Math.log(maxCount + 1)) * 100);
                  return (
                    <motion.div
                      key={level.id}
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="relative flex items-center justify-center rounded-xl text-center cursor-pointer"
                      style={{ width: `${barPct}%`, minWidth: "120px", background: level.color, padding: "8px 12px" }}
                      onClick={() => setExpandedLevel(expandedLevel === level.id ? null : level.id)}
                    >
                      <span className="text-[9px] font-black" style={{ color: level.color === "#CCFF00" ? "#000" : "#fff" }}>
                        {level.badge} {level.id} {level.name} · {level.count.toLocaleString()}人
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* 饼图 */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <h3 className="text-[12px] font-black text-black mb-3">人员占比</h3>
              <div className="flex items-center gap-4">
                <div style={{ width: 120, height: 120 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RePieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={30} outerRadius={55} dataKey="value" paddingAngle={2}>
                        {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                      </Pie>
                    </RePieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 space-y-1.5">
                  {flatLevels.map(l => (
                    <div key={l.id} className="flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                        <span className="text-gray-600">{l.name}</span>
                      </div>
                      <span className="font-black text-black">{((l.count / totalMembers) * 100).toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-2">
            {flatLevels.map((level, i) => (
              <motion.div key={level.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
              >
                <div
                  className="h-1 w-full"
                  style={{ background: level.color }}
                />
                <button
                  className="w-full p-4 flex items-center gap-3 text-left"
                  onClick={() => setExpandedLevel(expandedLevel === level.id ? null : level.id)}
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 shadow-sm" style={{ background: level.color + "25" }}>
                    {level.badge}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-black text-black">{level.name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full font-black" style={{ background: level.color + "20", color: level.color === "#CCFF00" ? "#555" : level.color }}>{level.id}</span>
                    </div>
                    <div className="text-[10px] text-gray-400">{level.count.toLocaleString()}人 · GMV {level.gmv} · 人均 {level.avgGmv}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-[11px] font-black text-green-600">{level.growth}</span>
                    {expandedLevel === level.id ? <ChevronUp className="w-4 h-4 text-gray-300" /> : <ChevronDown className="w-4 h-4 text-gray-300" />}
                  </div>
                </button>
                <AnimatePresence>
                  {expandedLevel === level.id && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="px-4 pb-4 grid grid-cols-3 gap-2">
                        {[
                          { label: "总人数", value: level.count.toLocaleString() + "人" },
                          { label: "月GMV", value: level.gmv },
                          { label: "人均GMV", value: level.avgGmv },
                          { label: "环比增长", value: level.growth },
                          { label: "活跃率", value: "82.4%" },
                          { label: "达标率", value: "68.1%" },
                        ].map((item, i) => (
                          <div key={i} className="bg-gray-50 rounded-xl p-2 text-center">
                            <div className="text-[11px] font-black text-black">{item.value}</div>
                            <div className="text-[9px] text-gray-400">{item.label}</div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}

        {/* 增长趋势 */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <h3 className="text-[12px] font-black text-black mb-3">近6月团队增长</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={[
              { month: "12月", G4: 980, G5: 18200 },
              { month: "1月", G4: 1050, G5: 19800 },
              { month: "2月", G4: 1100, G5: 20500 },
              { month: "3月", G4: 1150, G5: 21200 },
              { month: "4月", G4: 1210, G5: 22100 },
              { month: "5月", G4: 1280, G5: 23450 },
            ]} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="G4" fill="#f59e0b" name="G4经理" radius={[4, 4, 0, 0]} />
              <Bar dataKey="G5" fill="#CCFF00" name="G5专员" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 3. 用户画像 (user_profile)
// ════════════════════════════════════════════════════════════
const ageData = [
  { age: "18-24", pct: 12 }, { age: "25-30", pct: 28 },
  { age: "31-35", pct: 35 }, { age: "36-40", pct: 18 }, { age: "40+", pct: 7 },
];
const cityData = [
  { city: "上海", pct: 22 }, { city: "北京", pct: 18 }, { city: "深圳", pct: 15 },
  { city: "广州", pct: 12 }, { city: "杭州", pct: 8 }, { city: "其他", pct: 25 },
];
const behaviorData = [
  { month: "12月", repurchase: 38, newUser: 28 }, { month: "1月", repurchase: 40, newUser: 32 },
  { month: "2月", repurchase: 42, newUser: 25 }, { month: "3月", repurchase: 45, newUser: 38 },
  { month: "4月", repurchase: 48, newUser: 41 }, { month: "5月", repurchase: 51, newUser: 44 },
];

export function MiniUserProfile({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<"demo" | "behavior" | "purchase">("demo");
  const tabs = [
    { id: "demo" as const, label: "人口属性" },
    { id: "behavior" as const, label: "行为分析" },
    { id: "purchase" as const, label: "消费画像" },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <PageHeader title="用户画像" subtitle="平台用户行为·消费·人口特征分析" onBack={onBack} badge="AI分析">
        {/* Tab 切换 */}
        <div className="flex bg-black/20 rounded-full p-0.5 w-fit">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} className={`px-4 py-1.5 rounded-full text-[11px] font-black transition-all ${activeTab === t.id ? "bg-black text-[#CCFF00]" : "text-black/70"}`}>
              {t.label}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 no-scrollbar space-y-4">
        {/* 核心指标 */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "用户留存率", value: "73.2%", sub: "+5.1% vs 上月", icon: Shield, color: "#CCFF00" },
            { label: "复购率", value: "51.4%", sub: "+3.2% vs 上月", icon: TrendingUp, color: "#10b981" },
            { label: "平均客单价", value: "¥285", sub: "+12% vs 上月", icon: DollarSign, color: "#3b82f6" },
            { label: "月活用户", value: "19,240", sub: "+1,280 新增", icon: Users, color: "#f59e0b" },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: item.color + "20" }}>
                  <item.icon className="w-4 h-4" style={{ color: item.color === "#CCFF00" ? "#555" : item.color }} />
                </div>
                <TrendingUp className="w-3.5 h-3.5 text-green-400" />
              </div>
              <div className="text-[18px] font-black text-black">{item.value}</div>
              <div className="text-[9px] text-gray-400">{item.label}</div>
              <div className="text-[9px] text-green-600 font-bold mt-0.5">{item.sub}</div>
            </motion.div>
          ))}
        </div>

        {activeTab === "demo" && (
          <>
            {/* 年龄分布 */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <h3 className="text-[12px] font-black text-black mb-3">年龄分布</h3>
              <div className="space-y-2">
                {ageData.map((a, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-[11px] text-gray-500 w-12 flex-shrink-0">{a.age}</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div className="h-full bg-[#CCFF00] rounded-full" initial={{ width: 0 }} animate={{ width: `${a.pct}%` }} transition={{ delay: i * 0.1, duration: 0.6 }} />
                    </div>
                    <span className="text-[11px] font-black text-black w-8 text-right">{a.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 性别比例 */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <h3 className="text-[12px] font-black text-black mb-3">性别比例</h3>
              <div className="flex items-center gap-4">
                <div className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden flex">
                  <motion.div className="h-full bg-[#3b82f6] rounded-full" initial={{ width: 0 }} animate={{ width: "62%" }} transition={{ duration: 0.8 }} />
                  <motion.div className="h-full bg-pink-400 flex-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} />
                </div>
              </div>
              <div className="flex justify-between text-[11px] mt-2">
                <span className="text-blue-600 font-black">👨 男性 62%</span>
                <span className="text-pink-500 font-black">👩 女性 38%</span>
              </div>
            </div>

            {/* 城市分布 */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <h3 className="text-[12px] font-black text-black mb-3 flex items-center gap-2"><Globe className="w-4 h-4" />城市分布</h3>
              <div className="space-y-2">
                {cityData.map((c, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-[11px] text-gray-500 w-12 flex-shrink-0">{c.city}</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div className="h-full rounded-full" style={{ background: i === 0 ? "#CCFF00" : "#e5e7eb" }} initial={{ width: 0 }} animate={{ width: `${c.pct}%` }} transition={{ delay: i * 0.08 }} />
                    </div>
                    <span className="text-[11px] font-black text-black w-8 text-right">{c.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === "behavior" && (
          <>
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <h3 className="text-[12px] font-black text-black mb-3">复购率 vs 新用户率</h3>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={behaviorData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} unit="%" />
                  <Tooltip formatter={(val) => `${val}%`} />
                  <Line type="monotone" dataKey="repurchase" stroke="#CCFF00" strokeWidth={2.5} dot={{ fill: "#CCFF00", r: 3 }} name="复购率" />
                  <Line type="monotone" dataKey="newUser" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: "#3b82f6", r: 3 }} name="新用户率" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "平均访问频率", value: "4.2次/周", icon: Calendar },
                { label: "平均停留时长", value: "8.5分钟", icon: Clock },
                { label: "功能使用TOP1", value: "进货采购", icon: BarChart3 },
                { label: "活跃时段", value: "20:00-22:00", icon: Zap },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-3 border border-gray-100">
                  <item.icon className="w-4 h-4 text-gray-400 mb-1" />
                  <div className="text-[12px] font-black text-black">{item.value}</div>
                  <div className="text-[9px] text-gray-400">{item.label}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "purchase" && (
          <>
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <h3 className="text-[12px] font-black text-black mb-3">消费金额分布</h3>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={[
                  { range: "<100", users: 4200 }, { range: "100-500", users: 8900 },
                  { range: "500-2k", users: 6500 }, { range: "2k-5k", users: 2800 }, { range: "5k+", users: 850 },
                ]} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="range" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="users" fill="#CCFF00" name="用户数" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-black rounded-2xl p-4 space-y-2">
              <h4 className="text-[#CCFF00] text-[12px] font-black">AI洞察建议</h4>
              <p className="text-gray-300 text-[11px]">• 100-500元区间用户占比最高(38%)，建议重点推爆款套餐</p>
              <p className="text-gray-300 text-[11px]">• 5k+高价值用户转化率提升空间大，可设计VIP专属权益</p>
              <p className="text-gray-300 text-[11px]">• 周末购买频率比工作日高42%，建议周末加大推广力度</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 4. 会员体系 (membership)
// ════════════════════════════════════════════════════════════
const memberTiers = [
  {
    id: "VIP1", name: "普通会员", icon: "🌱", color: "#6b7280",
    count: 18420, monthlyFee: 0, condition: "注册即可",
    benefits: ["基础折扣5%", "生日优惠券", "积分累计"],
    badge: "FREE",
  },
  {
    id: "VIP2", name: "银卡会员", icon: "🥈", color: "#94a3b8",
    count: 4280, monthlyFee: 30, condition: "累计消费满500元",
    benefits: ["基础折扣8%", "专属客服通道", "双倍积分", "每月礼品券×1"],
    badge: "¥30/月",
  },
  {
    id: "VIP3", name: "金卡会员", icon: "🥇", color: "#f59e0b",
    count: 1560, monthlyFee: 99, condition: "累计消费满3000元",
    benefits: ["专属折扣12%", "优先备货权", "月度专属礼包", "3倍积分", "专属活动资格"],
    badge: "¥99/月",
  },
  {
    id: "VIP4", name: "钻石会员", icon: "💎", color: "#3b82f6",
    count: 380, monthlyFee: 299, condition: "累计消费满10000元",
    benefits: ["专属折扣18%", "1对1顾问服务", "新品优先体验", "5倍积分", "年度峰会席位", "定制礼品"],
    badge: "¥299/月",
  },
];

export function MiniMembership({ onBack }: { onBack: () => void }) {
  const [editing, setEditing] = useState<string | null>(null);

  const totalMembers = memberTiers.reduce((a, t) => a + t.count, 0);
  const totalRevenue = memberTiers.reduce((a, t) => a + t.count * t.monthlyFee, 0);

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <PageHeader title="会员体系" subtitle="会员等级 · 权益配置 · 订阅收入" onBack={onBack} badge="4个等级">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "总会员数", value: totalMembers.toLocaleString() },
            { label: "付费会员", value: (memberTiers.slice(1).reduce((a, t) => a + t.count, 0)).toLocaleString() },
            { label: "月会费收入", value: "¥" + (totalRevenue / 10000).toFixed(1) + "万" },
          ].map((s, i) => (
            <div key={i} className="bg-black/10 rounded-xl p-2 text-center">
              <div className="text-[12px] font-black text-black">{s.value}</div>
              <div className="text-[9px] text-black/60">{s.label}</div>
            </div>
          ))}
        </div>
      </PageHeader>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 no-scrollbar space-y-3">
        {memberTiers.map((tier, i) => (
          <motion.div key={tier.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
          >
            <div className="h-1.5 w-full" style={{ background: tier.color }} />
            <div className="p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-sm" style={{ background: tier.color + "20" }}>
                  {tier.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[14px] font-black text-black">{tier.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-black" style={{ background: tier.color + "20", color: tier.color === "#6b7280" ? tier.color : tier.color }}>
                      {tier.badge}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-gray-400">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{tier.count.toLocaleString()}人</span>
                    <span>{tier.condition}</span>
                  </div>
                </div>
                <button
                  onClick={() => setEditing(editing === tier.id ? null : tier.id)}
                  className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center"
                >
                  <Edit2 className="w-3.5 h-3.5 text-gray-500" />
                </button>
              </div>

              {/* 权益列表 */}
              <div className="grid grid-cols-2 gap-1.5 mb-3">
                {tier.benefits.map((b, j) => (
                  <div key={j} className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 py-1.5">
                    <Check className="w-3 h-3 flex-shrink-0" style={{ color: tier.color }} />
                    <span className="text-[10px] text-gray-600">{b}</span>
                  </div>
                ))}
              </div>

              {/* 会员占比条 */}
              <div>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-gray-400">会员占比</span>
                  <span className="font-black text-black">{((tier.count / totalMembers) * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div className="h-full rounded-full" style={{ background: tier.color }}
                    initial={{ width: 0 }} animate={{ width: `${(tier.count / totalMembers) * 100}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }} />
                </div>
              </div>

              {/* 编辑面板 */}
              <AnimatePresence>
                {editing === tier.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
                      <button onClick={() => { setEditing(null); toast.success("权益设置已保存"); }} className="flex-1 py-2.5 bg-black text-[#CCFF00] rounded-xl text-[12px] font-black">保存修改</button>
                      <button onClick={() => setEditing(null)} className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-[12px] font-bold">取消</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}

        <button onClick={() => toast.info("新增会员等级")} className="w-full py-4 bg-black text-[#CCFF00] rounded-2xl text-[13px] font-black flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> 新增会员等级
        </button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 5. 客户服务 (customer_service)
// ════════════════════════════════════════════════════════════
const tickets = [
  { id: "T001", user: "林小燕", avatar: "👩‍💼", issue: "G4晋升申请审核进度查询", category: "晋升问题", status: "pending", priority: "high", time: "10分钟前", level: "G4" },
  { id: "T002", user: "王大明", avatar: "👨‍💻", issue: "分润未到账，金额¥1,280", category: "财务问题", status: "processing", priority: "urgent", time: "25分钟前", level: "G4" },
  { id: "T003", user: "张丽华", avatar: "👩‍🎓", issue: "进货采购页面无法筛选", category: "功能问题", status: "pending", priority: "medium", time: "1小时前", level: "G5" },
  { id: "T004", user: "刘强国", avatar: "👨‍🏫", issue: "修改收款账号申请", category: "账号问题", status: "resolved", priority: "low", time: "2小时前", level: "G5" },
  { id: "T005", user: "赵美丽", avatar: "👩‍💃", issue: "邀请海报生成失败", category: "功能问题", status: "resolved", priority: "medium", time: "3小时前", level: "G5" },
];

const quickReplies = [
  "您好，感谢您联系平台客服，我们将在30分钟内处理您的问题。",
  "您的晋升申请已提交，预计3个工作日内完成审核。",
  "分润金额在每月5日前完成结算，请耐心等待。",
  "已为您重置功能权限，请退出后重新登录尝试。",
];

const faqList = [
  { q: "如何申请G4晋升？", a: "满足直招3人+月GMV≥10万即可提交晋升申请" },
  { q: "分润什么时候结算？", a: "每月1日核算，5日前完成打款" },
  { q: "进货采购最低订量？", a: "根据商品不同，最低1件起采" },
  { q: "如何修改收款账号？", a: "进入个人中心→财务设置→修改收款信息" },
];

export function MiniCustomerService({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<"tickets" | "faq">("tickets");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState<typeof tickets[0] | null>(null);
  const [replyText, setReplyText] = useState("");

  const statusConfig: Record<string, { label: string; cls: string; dot: string }> = {
    pending: { label: "待处理", cls: "bg-amber-100 text-amber-700", dot: "bg-amber-400" },
    processing: { label: "处理中", cls: "bg-blue-100 text-blue-700", dot: "bg-blue-400" },
    resolved: { label: "已解决", cls: "bg-green-100 text-green-700", dot: "bg-green-400" },
  };
  const priorityConfig: Record<string, { label: string; cls: string }> = {
    urgent: { label: "紧急", cls: "bg-red-100 text-red-600" },
    high: { label: "高", cls: "bg-orange-100 text-orange-600" },
    medium: { label: "中", cls: "bg-blue-100 text-blue-600" },
    low: { label: "低", cls: "bg-gray-100 text-gray-500" },
  };

  const pendingCount = tickets.filter(t => t.status === "pending").length;
  const processingCount = tickets.filter(t => t.status === "processing").length;
  const resolvedCount = tickets.filter(t => t.status === "resolved").length;

  const filtered = filterStatus === "all" ? tickets : tickets.filter(t => t.status === filterStatus);

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      <PageHeader title="客户服务" subtitle="工单管理 · 快捷回复 · FAQ配置" onBack={onBack} badge={`${pendingCount}待处理`}>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "待处理", value: pendingCount, color: "bg-amber-400/20 text-black" },
            { label: "处理中", value: processingCount, color: "bg-blue-400/20 text-black" },
            { label: "今日解决", value: resolvedCount, color: "bg-black/15 text-black" },
          ].map((s, i) => (
            <div key={i} className={`rounded-xl p-2 text-center ${s.color}`}>
              <div className="text-[16px] font-black">{s.value}</div>
              <div className="text-[9px] opacity-70">{s.label}</div>
            </div>
          ))}
        </div>
      </PageHeader>

      <div className="px-4 pt-3 flex-shrink-0">
        <div className="flex bg-gray-100 rounded-full p-0.5 w-fit">
          {(["tickets", "faq"] as const).map(t => (
            <button key={t} onClick={() => setActiveTab(t)} className={`px-5 py-1.5 rounded-full text-[11px] font-black transition-all ${activeTab === t ? "bg-white text-black shadow-sm" : "text-gray-500"}`}>
              {t === "tickets" ? "工单列表" : "FAQ管理"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-6 no-scrollbar space-y-3">
        {activeTab === "tickets" ? (
          <>
            {/* 状态筛选 */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {[
                { id: "all", label: "全部" },
                { id: "pending", label: "待处理" },
                { id: "processing", label: "处理中" },
                { id: "resolved", label: "已解决" },
              ].map(s => (
                <button key={s.id} onClick={() => setFilterStatus(s.id)} className={`px-3 py-1.5 rounded-full text-[11px] font-black whitespace-nowrap flex-shrink-0 ${filterStatus === s.id ? "bg-black text-[#CCFF00]" : "bg-white border border-gray-100 text-gray-600"}`}>
                  {s.label}
                </button>
              ))}
            </div>

            {/* 工单列表 */}
            <div className="space-y-2">
              {filtered.map((ticket, i) => (
                <motion.button key={ticket.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedTicket(ticket)}
                  className="w-full bg-white rounded-2xl p-3.5 text-left border border-gray-100 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-xl flex-shrink-0">{ticket.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[13px] font-black text-black">{ticket.user}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${statusConfig[ticket.status].cls}`}>
                          {statusConfig[ticket.status].label}
                        </span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${priorityConfig[ticket.priority].cls}`}>
                          {priorityConfig[ticket.priority].label}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-600 mb-1 truncate">{ticket.issue}</p>
                      <div className="flex items-center gap-2 text-[10px] text-gray-400">
                        <span className="bg-gray-100 px-1.5 py-0.5 rounded">{ticket.category}</span>
                        <span>{ticket.time}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0 mt-1" />
                  </div>
                </motion.button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* FAQ列表 */}
            <div className="space-y-2">
              {faqList.map((faq, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl p-4 border border-gray-100"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-[13px] font-black text-black mb-1">Q: {faq.q}</p>
                      <p className="text-[11px] text-gray-500">A: {faq.a}</p>
                    </div>
                    <div className="flex gap-1.5 flex-shrink-0">
                      <button onClick={() => toast.info("编辑FAQ")} className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Edit2 className="w-3.5 h-3.5 text-gray-500" />
                      </button>
                      <button onClick={() => toast.error("删除FAQ")} className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center">
                        <Trash2 className="w-3.5 h-3.5 text-red-400" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <button onClick={() => toast.success("新增FAQ")} className="w-full py-4 bg-black text-[#CCFF00] rounded-2xl text-[13px] font-black flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> 新增FAQ
            </button>
          </>
        )}
      </div>

      {/* 工单详情 / 快捷回复 */}
      <AnimatePresence>
        {selectedTicket && (
          <motion.div className="fixed inset-0 z-50 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedTicket(null)} />
            <motion.div className="relative w-full bg-white rounded-t-3xl max-h-[80vh] overflow-y-auto" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={spring}>
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-black text-black text-[15px]">{selectedTicket.issue}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${statusConfig[selectedTicket.status].cls}`}>{statusConfig[selectedTicket.status].label}</span>
                      <span className="text-[10px] text-gray-400">{selectedTicket.user} · {selectedTicket.time}</span>
                    </div>
                  </div>
                  <button onClick={() => setSelectedTicket(null)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* 快捷回复 */}
                <h4 className="text-[12px] font-black text-gray-700 mb-2">快捷回复</h4>
                <div className="space-y-1.5 mb-4">
                  {quickReplies.map((r, i) => (
                    <button key={i} onClick={() => setReplyText(r)} className={`w-full text-left p-2.5 rounded-xl text-[11px] transition-all ${replyText === r ? "bg-[#CCFF00] text-black font-bold" : "bg-gray-50 text-gray-600"}`}>
                      {r}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <div className="flex-1 bg-gray-100 rounded-xl px-3 py-2 text-[12px] text-gray-600">{replyText || "输入回复内容..."}</div>
                  <button onClick={() => { setSelectedTicket(null); toast.success("回复已发送"); setReplyText(""); }} className="w-10 h-10 rounded-xl bg-black flex items-center justify-center flex-shrink-0">
                    <Send className="w-4 h-4 text-[#CCFF00]" />
                  </button>
                </div>

                <div className="flex gap-2 mt-3">
                  <button onClick={() => { setSelectedTicket(null); toast.success("工单已标记为处理中"); }} className="flex-1 py-3 bg-blue-50 text-blue-700 rounded-xl text-[12px] font-bold">标记处理中</button>
                  <button onClick={() => { setSelectedTicket(null); toast.success("工单已解决"); }} className="flex-1 py-3 bg-green-50 text-green-700 rounded-xl text-[12px] font-bold flex items-center justify-center gap-1">
                    <CheckCircle className="w-4 h-4" /> 标记解决
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
