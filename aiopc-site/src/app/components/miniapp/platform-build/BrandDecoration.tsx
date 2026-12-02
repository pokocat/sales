import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronRight, Upload, Image as ImageIcon, Phone, Mail, Clock, Globe,
  Palette, Check, Eye, Smartphone, Monitor, Search, Download, Filter,
  X, Plus, Star, FileText, Video, MessageSquare, Share2
} from "lucide-react";

const spring = { type: "spring", damping: 30, stiffness: 300 };

// ─── 主题数据 ─────────────────────────────────────────────────
const themes = [
  {
    id: "cyberpunk",
    name: "赛博朋克",
    desc: "黄绿+黑，极简酷炫",
    active: true,
    preview: ["#CCFF00", "#000000", "#1a1a1a"],
    gradient: "from-[#CCFF00] to-black",
  },
  {
    id: "dark_minimal",
    name: "暗黑极简",
    desc: "全黑配色，商务感强",
    active: false,
    preview: ["#1a1a1a", "#2d2d2d", "#ffffff"],
    gradient: "from-gray-900 to-gray-700",
  },
  {
    id: "fresh_bright",
    name: "清新明亮",
    desc: "白+蓝绿，年轻活力",
    active: false,
    preview: ["#06b6d4", "#ffffff", "#f0fdf4"],
    gradient: "from-cyan-400 to-green-400",
  },
  {
    id: "gradient_glam",
    name: "渐变炫彩",
    desc: "彩虹渐变，视觉冲击",
    active: false,
    preview: ["#a855f7", "#ec4899", "#f59e0b"],
    gradient: "from-purple-500 via-pink-500 to-amber-500",
  },
  {
    id: "rose_gold",
    name: "玫瑰金",
    desc: "高端奢华，女性偏好",
    active: false,
    preview: ["#f4a261", "#e76f51", "#fdf4f0"],
    gradient: "from-orange-300 to-rose-400",
  },
];

// ─── 素材数据 ─────────────────────────────────────────────────
const materials = [
  { id: "M001", name: "招商宣传主图", category: "图片", level: "全部", size: "2.3MB", date: "2026-05-08", icon: "🖼️" },
  { id: "M002", name: "平台介绍视频", category: "视频", level: "G4+", size: "48MB", date: "2026-05-06", icon: "🎬" },
  { id: "M003", name: "招商话术模板", category: "话术", level: "全部", size: "12KB", date: "2026-05-05", icon: "💬" },
  { id: "M004", name: "产品对比海报", category: "图片", level: "G3+", size: "3.1MB", date: "2026-05-03", icon: "🖼️" },
  { id: "M005", name: "加盟优势PPT", category: "文档", level: "G3+", size: "8.5MB", date: "2026-04-28", icon: "📊" },
  { id: "M006", name: "朋友圈九宫格", category: "图片", level: "全部", size: "5.2MB", date: "2026-04-25", icon: "🖼️" },
  { id: "M007", name: "直播话术脚本", category: "话术", level: "G4+", size: "28KB", date: "2026-04-20", icon: "💬" },
  { id: "M008", name: "品牌故事短片", category: "视频", level: "G2+", size: "120MB", date: "2026-04-15", icon: "🎬" },
];

const matCategories = ["全部", "图片", "视频", "话术", "文档"];

// ─── 主题应用抽屉 ──────────────────────────────────────────────
function ThemeApplyDrawer({ theme, onClose }: { theme: typeof themes[0]; onClose: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-50 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <motion.div className="relative w-full bg-white rounded-t-3xl" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={spring}>
        <div className="p-5">
          <h3 className="font-black text-black mb-2 text-center">应用主题</h3>
          {/* 主题预览 */}
          <div className={`h-24 rounded-2xl bg-gradient-to-r ${theme.gradient} mb-4 flex items-center justify-center`}>
            <span className="text-white font-black text-lg shadow-sm">{theme.name}</span>
          </div>
          <div className="bg-gray-50 rounded-2xl p-3 mb-5">
            <p className="text-[12px] text-gray-500 text-center">{theme.desc}</p>
            <div className="flex justify-center gap-2 mt-2">
              {theme.preview.map((color, i) => (
                <div key={i} className="w-6 h-6 rounded-full border border-gray-200" style={{ background: color }} />
              ))}
            </div>
          </div>
          <p className="text-[11px] text-gray-400 text-center mb-4">应用后全平台配色将立即更新，请确认操作</p>
          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 py-3 border border-gray-200 rounded-xl text-[13px] font-bold">取消</button>
            <button onClick={() => { onClose(); toast.success(`「${theme.name}」主题已应用`); }} className="flex-1 py-3 bg-black text-[#CCFF00] rounded-xl text-[13px] font-black active:scale-95">
              确认应用
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── 品牌信息面板 ──────────────────────────────────────────────
function BrandInfoPanel() {
  const [form, setForm] = useState({
    name: "鑫亿招商平台",
    tagline: "让每一个人都能成为招商精英",
    phone: "400-888-8888",
    email: "bd@xinyi.com",
    hours: "周一至周五 9:00-18:00",
    intro: "鑫亿招商平台是专注于多级招商分润的一站式服务平台，已服务超过10万名招商专员。",
    icp: "粤ICP备20241234号",
    copyright: "© 2026 鑫亿招商平台 All Rights Reserved",
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    toast.success("品牌信息已保存");
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Logo上传区 */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-[12px] font-black text-black mb-3">品牌Logo</h3>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#CCFF00] flex items-center justify-center text-2xl font-black text-black shadow-sm">
            鑫
          </div>
          <div className="flex-1">
            <button onClick={() => toast.info("上传Logo图片")} className="w-full py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-[11px] font-bold text-gray-400 flex items-center justify-center gap-2 hover:border-black hover:text-black transition-all">
              <Upload className="w-4 h-4" /> 上传图片
            </button>
            <p className="text-[10px] text-gray-400 mt-1 text-center">建议尺寸 200×200px，支持PNG/JPG</p>
          </div>
        </div>
      </div>

      {/* Banner上传 */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-[12px] font-black text-black mb-3">主视觉Banner</h3>
        <div className="w-full h-24 rounded-xl bg-gradient-to-r from-[#CCFF00] to-black flex items-center justify-center text-white text-[12px] font-bold mb-2">
          当前Banner预览
        </div>
        <button onClick={() => toast.info("上传Banner")} className="w-full py-2 border-2 border-dashed border-gray-200 rounded-xl text-[11px] font-bold text-gray-400 flex items-center justify-center gap-2 hover:border-black hover:text-black transition-all">
          <Upload className="w-4 h-4" /> 上传新Banner
        </button>
      </div>

      {/* 基本信息 */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3">
        <h3 className="text-[12px] font-black text-black">基本信息</h3>
        {[
          { key: "name", label: "平台名称", icon: Globe, placeholder: "输入平台名称" },
          { key: "tagline", label: "宣传语", icon: Star, placeholder: "输入品牌Slogan" },
          { key: "phone", label: "客服电话", icon: Phone, placeholder: "400-xxx-xxxx" },
          { key: "email", label: "客服邮箱", icon: Mail, placeholder: "xxx@example.com" },
          { key: "hours", label: "营业时间", icon: Clock, placeholder: "如：周一至周五 9:00-18:00" },
        ].map(field => (
          <div key={field.key}>
            <label className="text-[10px] font-bold text-gray-400 mb-1 block flex items-center gap-1">
              <field.icon className="w-3 h-3" /> {field.label}
            </label>
            <input
              value={(form as any)[field.key]}
              onChange={e => setForm({ ...form, [field.key]: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black"
              placeholder={field.placeholder}
            />
          </div>
        ))}
        <div>
          <label className="text-[10px] font-bold text-gray-400 mb-1 block">平台简介</label>
          <textarea
            value={form.intro}
            onChange={e => setForm({ ...form, intro: e.target.value })}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black resize-none"
            rows={3}
          />
        </div>
        <div>
          <label className="text-[10px] font-bold text-gray-400 mb-1 block">ICP备案号</label>
          <input value={form.icp} onChange={e => setForm({ ...form, icp: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black" />
        </div>
        <div>
          <label className="text-[10px] font-bold text-gray-400 mb-1 block">版权信息</label>
          <input value={form.copyright} onChange={e => setForm({ ...form, copyright: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black" />
        </div>
      </div>

      {/* 保存按钮 */}
      <button onClick={handleSave} className={`w-full py-3.5 rounded-xl font-black text-[13px] active:scale-95 transition-all flex items-center justify-center gap-2 ${saved ? "bg-green-500 text-white" : "bg-black text-[#CCFF00]"}`}>
        {saved ? <><Check className="w-4 h-4" /> 已保存</> : "保存品牌信息"}
      </button>
    </div>
  );
}

// ─── 主题配色面板 ──────────────────────────────────────────────
function ThemeColorPanel() {
  const [activeTheme, setActiveTheme] = useState("cyberpunk");
  const [applyTarget, setApplyTarget] = useState<typeof themes[0] | null>(null);

  return (
    <div className="space-y-3 pb-4">
      <p className="text-[11px] text-gray-500 px-1">选择并应用主题配色，影响全平台视觉风格</p>
      {themes.map((t, i) => {
        const isActive = activeTheme === t.id;
        return (
          <motion.div key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className={`bg-white rounded-2xl border-2 overflow-hidden shadow-sm transition-all ${isActive ? "border-black" : "border-gray-100"}`}>
            {/* 预览条 */}
            <div className={`h-10 bg-gradient-to-r ${t.gradient}`} />
            <div className="p-3 flex items-center gap-3">
              <div className="flex gap-1.5">
                {t.preview.map((c, ci) => (
                  <div key={ci} className="w-5 h-5 rounded-full border border-gray-200" style={{ background: c }} />
                ))}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-black text-black">{t.name}</span>
                  {isActive && <span className="text-[10px] px-2 py-0.5 bg-[#CCFF00] text-black rounded-full font-black">使用中</span>}
                </div>
                <p className="text-[10px] text-gray-400">{t.desc}</p>
              </div>
              <button
                onClick={() => setApplyTarget(t)}
                className={`px-4 py-2 rounded-xl text-[11px] font-black active:scale-95 transition-all ${isActive ? "bg-gray-100 text-gray-400" : "bg-black text-[#CCFF00]"}`}
                disabled={isActive}
              >
                {isActive ? "当前" : "应用"}
              </button>
            </div>
          </motion.div>
        );
      })}

      <button onClick={() => toast.info("创建自定义主题")} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-2xl text-[12px] font-bold text-gray-400 flex items-center justify-center gap-2 hover:border-black hover:text-black transition-all">
        <Palette className="w-4 h-4" /> 自定义主题
      </button>

      <AnimatePresence>
        {applyTarget && (
          <ThemeApplyDrawer theme={applyTarget} onClose={() => { setApplyTarget(null); if (applyTarget) setActiveTheme(applyTarget.id); }} />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── 素材中心面板 ──────────────────────────────────────────────
function MaterialCenterPanel() {
  const [catFilter, setCatFilter] = useState("全部");
  const [search, setSearch] = useState("");

  const filtered = materials.filter(m =>
    (catFilter === "全部" || m.category === catFilter) &&
    (search === "" || m.name.includes(search))
  );

  const catIcons: Record<string, string> = { 图片: "🖼️", 视频: "🎬", 话术: "💬", 文档: "📊" };

  return (
    <div className="space-y-3 pb-4">
      {/* 搜索框 */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-[13px] focus:outline-none focus:border-black"
          placeholder="搜索素材..."
        />
      </div>

      {/* 分类筛选 */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {matCategories.map(c => (
          <button key={c} onClick={() => setCatFilter(c)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-black whitespace-nowrap flex-shrink-0 transition-all ${catFilter === c ? "bg-black text-[#CCFF00]" : "bg-white text-gray-500 border border-gray-200"}`}>
            {c !== "全部" && catIcons[c]} {c}
          </button>
        ))}
      </div>

      {/* 上传按钮 */}
      <button onClick={() => toast.info("上传新素材")} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-2xl text-[12px] font-bold text-gray-400 flex items-center justify-center gap-2 hover:border-black hover:text-black transition-all">
        <Upload className="w-4 h-4" /> 上传素材
      </button>

      {/* 素材列表 */}
      {filtered.map((m, i) => (
        <motion.div key={m.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
          className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-2xl flex-shrink-0">
            {m.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-black text-black truncate">{m.name}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] text-gray-400">{m.category}</span>
              <span className="text-[10px] text-gray-300">·</span>
              <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded-full font-bold">{m.level}</span>
              <span className="text-[10px] text-gray-300">·</span>
              <span className="text-[10px] text-gray-400">{m.size}</span>
            </div>
          </div>
          <div className="flex gap-1.5">
            <button onClick={() => toast.info(`预览：${m.name}`)} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center active:scale-90">
              <Eye className="w-3.5 h-3.5 text-gray-500" />
            </button>
            <button onClick={() => toast.success(`已下载：${m.name}`)} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center active:scale-90">
              <Download className="w-3.5 h-3.5 text-gray-500" />
            </button>
          </div>
        </motion.div>
      ))}

      {filtered.length === 0 && (
        <div className="py-12 text-center text-gray-400 text-[12px]">暂无相关素材</div>
      )}
    </div>
  );
}

// ─── 效果预览面板 ──────────────────────────────────────────────
function PreviewPanel() {
  const [device, setDevice] = useState<"mobile" | "pc">("mobile");

  return (
    <div className="space-y-3 pb-4">
      {/* 设备切换 */}
      <div className="flex gap-2 justify-center">
        {[
          { id: "mobile", icon: Smartphone, label: "移动端" },
          { id: "pc", icon: Monitor, label: "PC端" },
        ].map(d => (
          <button key={d.id} onClick={() => setDevice(d.id as any)}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-[12px] font-bold transition-all ${device === d.id ? "bg-black text-[#CCFF00]" : "bg-white border border-gray-200 text-gray-500"}`}>
            <d.icon className="w-4 h-4" /> {d.label}
          </button>
        ))}
      </div>

      <p className="text-[11px] text-gray-400 text-center">以下为平台主页效果预览</p>

      {/* 移动端预览框 */}
      {device === "mobile" && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center">
          <div className="w-56 rounded-[32px] border-4 border-gray-800 bg-white overflow-hidden shadow-2xl">
            {/* 模拟状态栏 */}
            <div className="h-6 bg-gray-900 flex items-center justify-center">
              <div className="w-12 h-1.5 bg-gray-600 rounded-full" />
            </div>
            {/* 模拟页面内容 */}
            <div className="h-[420px] bg-[#F5F7F9] overflow-hidden">
              <div className="bg-[#CCFF00] rounded-b-[20px] px-3 pt-3 pb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-xl bg-black flex items-center justify-center">
                    <span className="text-[#CCFF00] text-[8px] font-black">鑫</span>
                  </div>
                  <span className="text-[11px] font-black text-black">鑫亿招商平台</span>
                </div>
                <p className="text-[8px] text-black/60">让每一个人都能成为招商精英</p>
              </div>
              <div className="px-2 pt-2 space-y-2">
                <div className="grid grid-cols-3 gap-1">
                  {["招商", "选品", "数据", "分润", "订单", "团队"].map((l, i) => (
                    <div key={i} className="bg-white rounded-lg p-2 text-center shadow-sm">
                      <div className="w-5 h-5 rounded-lg bg-[#CCFF00] mx-auto mb-1" />
                      <span className="text-[8px] font-bold text-gray-600">{l}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-black rounded-xl p-2">
                  <span className="text-[#CCFF00] text-[9px] font-black">G1平台总裁 · 鑫亿招商</span>
                  <div className="flex gap-1 mt-1">
                    {["¥128.5万", "2,345人", "98.5%"].map((v, i) => (
                      <div key={i} className="flex-1 text-center">
                        <div className="text-[9px] font-black text-white">{v}</div>
                        <div className="text-[7px] text-gray-400">{["月GMV", "团队", "满意度"][i]}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {device === "pc" && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="w-full rounded-2xl border-4 border-gray-800 bg-white overflow-hidden shadow-xl">
            <div className="h-6 bg-gray-800 flex items-center px-3 gap-1.5">
              {["#ef4444", "#f59e0b", "#22c55e"].map((c, i) => <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />)}
            </div>
            <div className="flex h-48">
              <div className="w-28 bg-black p-3 space-y-2">
                {["首页", "招商管理", "分润配置", "数据分析", "系统设置"].map((n, i) => (
                  <div key={i} className={`px-2 py-1.5 rounded-lg text-[9px] font-bold ${i === 0 ? "bg-[#CCFF00] text-black" : "text-gray-400"}`}>{n}</div>
                ))}
              </div>
              <div className="flex-1 bg-[#F5F7F9] p-3">
                <div className="h-8 bg-[#CCFF00] rounded-xl mb-2 flex items-center px-3">
                  <span className="text-[9px] font-black text-black">鑫亿招商平台 管理后台</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {["128.5万", "2,345", "98.5%"].map((v, i) => (
                    <div key={i} className="bg-white rounded-xl p-2 shadow-sm">
                      <div className="text-[11px] font-black text-black">{v}</div>
                      <div className="text-[8px] text-gray-400">{["月GMV", "成员数", "活跃率"][i]}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ─── 主组件 ──────────────────────────────────────────────────────
export function BrandDecoration({ onBack }: { onBack: () => void }) {
  const [subTab, setSubTab] = useState<"brand" | "theme" | "material" | "preview">("brand");

  const subTabs = [
    { id: "brand", label: "品牌信息" },
    { id: "theme", label: "主题配色" },
    { id: "material", label: "素材中心" },
    { id: "preview", label: "效果预览" },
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
              <h1 className="text-[16px] font-black text-black">品牌装修</h1>
              <p className="text-[10px] text-black/60">打造平台品牌形象与视觉风格</p>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {subTabs.map(t => (
              <button key={t.id} onClick={() => setSubTab(t.id as any)}
                className={`px-4 py-1.5 rounded-full text-[11px] font-black whitespace-nowrap transition-all ${subTab === t.id ? "bg-black text-[#CCFF00]" : "bg-black/10 text-black/70"}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 no-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div key={subTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
            {subTab === "brand" && <BrandInfoPanel />}
            {subTab === "theme" && <ThemeColorPanel />}
            {subTab === "material" && <MaterialCenterPanel />}
            {subTab === "preview" && <PreviewPanel />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
