import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronRight, Plus, X, Bell, BookOpen,
  Play, Pause, Volume2, VolumeX, ChevronDown, ChevronUp,
  Clock, Users, Check, CheckCircle, Star, Copy,
  Pin, Archive, Edit2, Trash2, Lock,
  GraduationCap, FileText, Award
} from "lucide-react";

const spring = { type: "spring", damping: 30, stiffness: 300 };

// ─── 公告数据 ─────────────────────────────────────────────────
const announcements = [
  { id: "AN001", title: "【重要】5月招商政策调整通知", content: "根据市场反馈，平台将于5月15日起调整G4招商经理的分润比例，由原来的15%提升至18%。请所有招商人员知晓并更新话术。详细政策见附件。", date: "2026-05-10", type: "policy", levels: ["G3", "G4", "G5"], pinned: true, read: 1280, total: 2345, status: "published" },
  { id: "AN002", title: "母亲节活动启动通知", content: "母亲节特惠活动将于5月11日正式开启，全品类商品享受8-9折优惠，G5及以上等级招商专员享有额外3%销售提成。", date: "2026-05-09", type: "activity", levels: ["全部"], pinned: false, read: 980, total: 2345, status: "published" },
  { id: "AN003", title: "招商培训课程上线通知", content: "全新「招商精英训练营」课程已上线，共12节课，涵盖话术技巧、客户管理、团队裂变等核心内容。", date: "2026-05-08", type: "training", levels: ["G4", "G5"], pinned: false, read: 456, total: 1200, status: "published" },
  { id: "AN004", title: "系统升级维护通知", content: "平台将于5月12日凌晨2:00-4:00进行系统升级维护，届时服务将短暂中断，请提前做好安排。", date: "2026-05-07", type: "system", levels: ["全部"], pinned: false, read: 0, total: 2345, status: "draft" },
];

const annTypeConfig: Record<string, { bg: string; text: string; label: string; icon: string }> = {
  policy: { bg: "bg-red-100", text: "text-red-700", label: "政策", icon: "📋" },
  activity: { bg: "bg-blue-100", text: "text-blue-700", label: "活动", icon: "🎉" },
  training: { bg: "bg-green-100", text: "text-green-700", label: "培训", icon: "📚" },
  system: { bg: "bg-gray-100", text: "text-gray-600", label: "系统", icon: "⚙️" },
};

// ─── 课程数据 ─────────────────────────────────────────────────
const courses = [
  {
    id: "C001", title: "招商精英入门必修课", level: "G5", chapters: 8, duration: "4h 20min", progress: 75, enrolled: 8920,
    desc: "从零开始学招商，掌握基础话术与客户开发技巧",
    chapters_list: [
      { id: 1, title: "平台介绍与商业模式", duration: "32min", type: "video", completed: true },
      { id: 2, title: "G5招商专员权益解读", duration: "28min", type: "video", completed: true },
      { id: 3, title: "客户开发基础话术", duration: "45min", type: "video", completed: true },
      { id: 4, title: "朋友圈营销方法论", duration: "38min", type: "video", completed: false },
      { id: 5, title: "第一章测验", duration: "15min", type: "quiz", completed: false },
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    badge: "🌱", color: "from-green-400 to-emerald-600",
  },
  {
    id: "C002", title: "团队裂变与晋升攻略", level: "G4", chapters: 10, duration: "5h 45min", progress: 30, enrolled: 3456,
    desc: "学会建团队、带团队，快速晋升招商经理",
    chapters_list: [
      { id: 1, title: "团队裂变底层逻辑", duration: "42min", type: "video", completed: true },
      { id: 2, title: "如何激励团队成员", duration: "35min", type: "video", completed: false },
      { id: 3, title: "数据分析与复盘", duration: "50min", type: "video", completed: false },
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    badge: "🚀", color: "from-blue-400 to-indigo-600",
  },
  {
    id: "C003", title: "高阶选品与供应链管理", level: "G3", chapters: 12, duration: "7h 10min", progress: 0, enrolled: 1280,
    desc: "掌握选品方法论，建立稳定供应链体系",
    chapters_list: [
      { id: 1, title: "市场需求分析方法", duration: "55min", type: "video", completed: false },
      { id: 2, title: "供应商筛选标准", duration: "48min", type: "video", completed: false },
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    badge: "👑", color: "from-purple-400 to-violet-600",
    locked: true,
  },
];

// ─── 话术模板数据 ─────────────────────────────────────────────
const scriptTemplates = [
  { id: "ST001", scene: "招商邀约", name: "首次接触话术", uses: 3245, content: "您好，我是[平台名称]的招商经理，看到您在[渠道]很活跃，我们平台目前正在扩展合作伙伴，有一个非常适合您的机会，方便聊一下吗？" },
  { id: "ST002", scene: "招商邀约", name: "二次跟进话术", uses: 2180, content: "您好，上次和您聊过关于我们招商机会的事，最近看到平台又出了几个新政策，对您这种[背景描述]的人来说非常有利，我来给您介绍一下..." },
  { id: "ST003", scene: "朋友圈", name: "成功案例发圈文案", uses: 1890, content: "上个月[名字]加入我们团队，第一个月就做到了[金额]的业绩！秘诀就是三点：1️⃣好产品 2️⃣好平台 3️⃣好团队。现在还有几个名额，私信我了解详情～" },
  { id: "ST004", scene: "异议处理", name: "价格异议处理", uses: 1560, content: "您说的价格问题我完全理解。其实大多数人开始也有同样的顾虑。我来算一下：如果按照平台当前的分润配置，您只需要[X]个月就能回本，之后全是利润。" },
  { id: "ST005", scene: "私信", name: "微信开场白", uses: 4320, content: "您好！我是来自[平台]的[姓名]，在[渠道]看到您很关注[领域]，我们有一个项目正好契合，可以给您发一份资料看看吗？" },
  { id: "ST006", scene: "异议处理", name: "时间异议处理", uses: 890, content: "我明白您现在很忙。实际上，我们的招商模式设计就是为了兼职人群的，每天只需要花1-2小时，就能建立起自己的被动收入体系..." },
];

const scenes = ["全部", "招商邀约", "朋友圈", "私信", "异议处理"];

// ─── 视频播放器 ────────────────────────────────────────────────
function VideoPlayer({ videoUrl, title }: { videoUrl: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) { videoRef.current.pause(); } else { videoRef.current.play(); }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pct = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pct * videoRef.current.duration;
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  return (
    <div className="bg-black rounded-2xl overflow-hidden">
      <div className="relative bg-black aspect-video">
        <video
          ref={videoRef}
          src={videoUrl}
          className="w-full h-full object-cover"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => setIsPlaying(false)}
          muted={isMuted}
          playsInline
        />
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <button onClick={togglePlay} className="w-14 h-14 rounded-full bg-[#CCFF00] flex items-center justify-center shadow-xl active:scale-90">
              <Play className="w-6 h-6 text-black ml-1" />
            </button>
          </div>
        )}
      </div>
      {/* 控制栏 */}
      <div className="p-3 bg-gray-900">
        <p className="text-[11px] text-white font-bold mb-2 truncate">{title}</p>
        {/* 进度条 */}
        <div className="w-full h-1.5 bg-gray-700 rounded-full mb-2 cursor-pointer" onClick={handleSeek}>
          <div className="h-full bg-[#CCFF00] rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={togglePlay} className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center active:scale-90">
              {isPlaying ? <Pause className="w-3.5 h-3.5 text-white" /> : <Play className="w-3.5 h-3.5 text-white ml-0.5" />}
            </button>
            <button onClick={() => { setIsMuted(!isMuted); if (videoRef.current) videoRef.current.muted = !isMuted; }}
              className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center active:scale-90">
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-white" /> : <Volume2 className="w-3.5 h-3.5 text-white" />}
            </button>
          </div>
          <span className="text-[10px] text-gray-400">{formatTime(progress * duration / 100)} / {formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}

// ─── 课程详情弹层 ──────────────────────────────────────────────
function CourseDetailDrawer({ course, onClose }: { course: typeof courses[0]; onClose: () => void }) {
  const [activeChapter, setActiveChapter] = useState(course.chapters_list[0]);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <motion.div className="relative w-full bg-white rounded-t-3xl max-h-[92vh] overflow-y-auto" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={spring}>
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{course.badge}</span>
              <div>
                <h2 className="font-black text-black text-[15px]">{course.title}</h2>
                <span className="text-[10px] text-gray-400">{course.level}权限 · {course.chapters}章节 · {course.duration}</span>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 进度条 */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="text-gray-500">学习进度</span>
              <span className="font-black text-black">{course.progress}%</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div className={`h-full bg-gradient-to-r ${course.color} rounded-full`} initial={{ width: 0 }} animate={{ width: `${course.progress}%` }} transition={{ duration: 0.8 }} />
            </div>
          </div>

          {/* 当前播放视频 */}
          {showVideo && <div className="mb-4"><VideoPlayer videoUrl={course.videoUrl} title={activeChapter.title} /></div>}

          {/* 章节列表 */}
          <h3 className="text-[12px] font-black text-black mb-3">课程章节</h3>
          <div className="space-y-2">
            {course.chapters_list.map((ch) => (
              <button key={ch.id} onClick={() => { setActiveChapter(ch); setShowVideo(ch.type === "video"); toast.info(ch.type === "quiz" ? "开始测验" : `播放：${ch.title}`); }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all active:scale-[0.98] ${activeChapter.id === ch.id ? "border-black bg-gray-50" : "border-gray-100 bg-white"}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${ch.completed ? "bg-[#CCFF00]" : ch.type === "quiz" ? "bg-purple-100" : "bg-gray-100"}`}>
                  {ch.completed ? <CheckCircle className="w-4 h-4 text-black" /> : ch.type === "quiz" ? <FileText className="w-4 h-4 text-purple-600" /> : <Play className="w-4 h-4 text-gray-500" />}
                </div>
                <div className="flex-1">
                  <p className={`text-[12px] font-bold ${ch.completed ? "text-gray-400 line-through" : "text-black"}`}>{ch.title}</p>
                  <span className="text-[10px] text-gray-400">{ch.type === "quiz" ? "📝 测验" : `▶ ${ch.duration}`}</span>
                </div>
                {ch.completed && <Check className="w-4 h-4 text-[#CCFF00]" />}
              </button>
            ))}
          </div>

          <button onClick={() => { onClose(); toast.success("课程进度已同步"); }} className="w-full mt-4 py-3.5 bg-black text-[#CCFF00] rounded-xl font-black text-[13px] active:scale-95">
            继续学习
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── 公告管理面板 ──────────────────────────────────────────────
function AnnouncementPanel() {
  const [items, setItems] = useState(announcements);
  const [showCreate, setShowCreate] = useState(false);
  const [newAnn, setNewAnn] = useState({ title: "", content: "", type: "policy", levels: ["全部"] });

  return (
    <div className="space-y-3 pb-4">
      {/* 新建按钮 */}
      <button onClick={() => setShowCreate(true)} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-2xl text-[12px] font-bold text-gray-400 flex items-center justify-center gap-2 hover:border-black hover:text-black transition-all">
        <Plus className="w-4 h-4" /> 发布新公告
      </button>

      {/* 公告列表 */}
      {items.map((ann, i) => {
        const tc = annTypeConfig[ann.type];
        const readPct = Math.round((ann.read / ann.total) * 100);
        return (
          <motion.div key={ann.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-start gap-2 mb-2">
              <span className="text-base">{tc.icon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${tc.bg} ${tc.text}`}>{tc.label}</span>
                  {ann.pinned && <span className="text-[10px] px-2 py-0.5 bg-[#CCFF00] text-black rounded-full font-black flex items-center gap-0.5"><Pin className="w-2.5 h-2.5" />置顶</span>}
                  {ann.status === "draft" && <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full font-black">草稿</span>}
                  <span className="text-[10px] text-gray-400 ml-auto">{ann.date}</span>
                </div>
                <h3 className="text-[13px] font-black text-black">{ann.title}</h3>
                <p className="text-[11px] text-gray-400 mt-1 line-clamp-2">{ann.content}</p>
              </div>
            </div>

            {ann.status === "published" && (
              <div className="mt-2">
                <div className="flex items-center justify-between text-[10px] text-gray-400 mb-1">
                  <span>已读率</span>
                  <span className="font-bold text-black">{ann.read.toLocaleString()}/{ann.total.toLocaleString()}</span>
                </div>
                <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-[#CCFF00] rounded-full" initial={{ width: 0 }} animate={{ width: `${readPct}%` }} transition={{ duration: 0.6, delay: i * 0.05 }} />
                </div>
              </div>
            )}

            <div className="flex gap-2 mt-3">
              {ann.status === "draft" && (
                <button onClick={() => { setItems(items.map(a => a.id === ann.id ? { ...a, status: "published" } : a)); toast.success("公告已发布"); }}
                  className="flex-1 py-2 bg-black text-[#CCFF00] rounded-xl text-[11px] font-black flex items-center justify-center gap-1 active:scale-95">
                  <Bell className="w-3 h-3" /> 发布
                </button>
              )}
              <button onClick={() => toast.info("编辑公告")} className="flex-1 py-2 border border-gray-200 rounded-xl text-[11px] font-bold text-gray-600 flex items-center justify-center gap-1 active:scale-95">
                <Edit2 className="w-3 h-3" /> 编辑
              </button>
              <button onClick={() => setItems(items.filter(a => a.id !== ann.id))} className="flex-1 py-2 border border-red-100 rounded-xl text-[11px] font-bold text-red-500 flex items-center justify-center gap-1 active:scale-95">
                <Archive className="w-3 h-3" /> 归档
              </button>
            </div>
          </motion.div>
        );
      })}

      {/* 创建公告弹层 */}
      <AnimatePresence>
        {showCreate && (
          <motion.div className="fixed inset-0 z-50 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowCreate(false)} />
            <motion.div className="relative w-full bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={spring}>
              <div className="p-5">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-black text-black">发布新公告</h3>
                  <button onClick={() => setShowCreate(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><X className="w-4 h-4" /></button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-[11px] font-bold text-gray-500 mb-1 block">公告标题</label>
                    <input value={newAnn.title} onChange={e => setNewAnn({ ...newAnn, title: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black" placeholder="输入公告标题" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-gray-500 mb-1 block">公告类型</label>
                    <div className="flex gap-2 flex-wrap">
                      {Object.entries(annTypeConfig).map(([k, v]) => (
                        <button key={k} onClick={() => setNewAnn({ ...newAnn, type: k })}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all ${newAnn.type === k ? "bg-black text-[#CCFF00]" : "bg-gray-100 text-gray-600"}`}>
                          {v.icon} {v.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-gray-500 mb-1 block">目标等级</label>
                    <div className="flex gap-2 flex-wrap">
                      {["全部", "G1", "G2", "G3", "G4", "G5"].map(l => {
                        const isSelected = newAnn.levels.includes(l);
                        return (
                          <button key={l} onClick={() => setNewAnn({ ...newAnn, levels: isSelected ? newAnn.levels.filter(x => x !== l) : [...newAnn.levels, l] })}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all ${isSelected ? "bg-black text-[#CCFF00]" : "bg-gray-100 text-gray-600"}`}>
                            {l}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-gray-500 mb-1 block">公告内容</label>
                    <textarea value={newAnn.content} onChange={e => setNewAnn({ ...newAnn, content: e.target.value })} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-black resize-none" rows={4} placeholder="输入公告内容..." />
                  </div>
                </div>
                <div className="flex gap-2 mt-5">
                  <button onClick={() => { setShowCreate(false); toast.info("已保存为草稿"); }} className="flex-1 py-3 border border-gray-200 rounded-xl text-[13px] font-bold text-gray-600">存草稿</button>
                  <button onClick={() => { setShowCreate(false); toast.success("公告已发布"); }} className="flex-1 py-3 bg-black text-[#CCFF00] rounded-xl text-[13px] font-black">立即发布</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── 培训课程面板 ──────────────────────────────────────────────
function TrainingPanel() {
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);

  return (
    <div className="space-y-3 pb-4">
      {/* 统计栏 */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "课程总数", value: courses.length, icon: BookOpen },
          { label: "总学员", value: "13,656", icon: Users },
          { label: "平均完成率", value: "68%", icon: Award },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
            <s.icon className="w-4 h-4 mx-auto mb-1 text-gray-400" />
            <div className="text-[14px] font-black text-black">{s.value}</div>
            <div className="text-[10px] text-gray-400">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* 课程卡片 */}
      {courses.map((c, i) => (
        <motion.div key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
          className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
          {/* 封面 */}
          <div className={`h-16 bg-gradient-to-r ${c.color} flex items-end px-4 pb-2 relative`}>
            <span className="text-2xl">{c.badge}</span>
            <div className="ml-2 flex-1">
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${c.locked ? "bg-gray-600 text-white" : "bg-white text-black"}`}>
                {c.locked ? <span className="flex items-center gap-1"><Lock className="w-2.5 h-2.5" />{c.level}解锁</span> : `${c.level}权限`}
              </span>
            </div>
            {c.locked && (
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <Lock className="w-8 h-8 text-white/80" />
              </div>
            )}
          </div>
          <div className="p-4">
            <h3 className="text-[13px] font-black text-black mb-1">{c.title}</h3>
            <p className="text-[11px] text-gray-500 mb-3">{c.desc}</p>
            <div className="flex items-center gap-3 text-[10px] text-gray-400 mb-3">
              <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{c.chapters}章节</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{c.duration}</span>
              <span className="flex items-center gap-1"><Users className="w-3 h-3" />{c.enrolled.toLocaleString()}人</span>
            </div>
            {!c.locked && (
              <div className="mb-3">
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span className="text-gray-400">学习进度</span>
                  <span className="font-black text-black">{c.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div className={`h-full bg-gradient-to-r ${c.color} rounded-full`} initial={{ width: 0 }} animate={{ width: `${c.progress}%` }} transition={{ duration: 0.8, delay: i * 0.1 }} />
                </div>
              </div>
            )}
            <button
              onClick={() => c.locked ? toast.error("需要达到对应等级才能解锁") : setSelectedCourse(c)}
              className={`w-full py-2.5 rounded-xl text-[12px] font-black flex items-center justify-center gap-2 active:scale-95 transition-all ${c.locked ? "bg-gray-100 text-gray-400" : "bg-black text-[#CCFF00]"}`}>
              {c.locked ? <><Lock className="w-3.5 h-3.5" />需要{c.level}解锁</> : c.progress > 0 ? <><Play className="w-3.5 h-3.5" />继续学习</> : <><GraduationCap className="w-3.5 h-3.5" />开始学习</>}
            </button>
          </div>
        </motion.div>
      ))}

      <AnimatePresence>
        {selectedCourse && <CourseDetailDrawer course={selectedCourse} onClose={() => setSelectedCourse(null)} />}
      </AnimatePresence>
    </div>
  );
}

// ─── 话术模板面板 ──────────────────────────────────────────────
function ScriptTemplatePanel() {
  const [sceneFilter, setSceneFilter] = useState("全部");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = sceneFilter === "全部" ? scriptTemplates : scriptTemplates.filter(s => s.scene === sceneFilter);

  return (
    <div className="space-y-3 pb-4">
      {/* 场景筛选 */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {scenes.map(s => (
          <button key={s} onClick={() => setSceneFilter(s)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-black whitespace-nowrap flex-shrink-0 transition-all ${sceneFilter === s ? "bg-black text-[#CCFF00]" : "bg-white text-gray-500 border border-gray-200"}`}>
            {s}
          </button>
        ))}
      </div>

      {/* 新增模板 */}
      <button onClick={() => toast.info("创建话术模板")} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-2xl text-[12px] font-bold text-gray-400 flex items-center justify-center gap-2 hover:border-black hover:text-black transition-all">
        <Plus className="w-4 h-4" /> 新增话术模板
      </button>

      {/* 模板列表 */}
      {filtered.map((s, i) => (
        <motion.div key={s.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <button className="w-full flex items-center gap-3 p-4 text-left" onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}>
            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-lg flex-shrink-0">
              {{ "招商邀约": "📞", "朋友圈": "📱", "私信": "💬", "异议处理": "🛡️" }[s.scene] || "💬"}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[13px] font-black text-black">{s.name}</span>
                <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">{s.scene}</span>
              </div>
              <span className="text-[10px] text-gray-400 flex items-center gap-1"><Star className="w-3 h-3" />{s.uses.toLocaleString()}次使用</span>
            </div>
            {expandedId === s.id ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
          </button>
          <AnimatePresence>
            {expandedId === s.id && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="px-4 pb-4 border-t border-gray-50">
                  <div className="bg-gray-50 rounded-xl p-3 mt-3 mb-3">
                    <p className="text-[12px] text-gray-700 leading-relaxed">{s.content}</p>
                  </div>
                  <button
                    onClick={() => { navigator.clipboard.writeText(s.content); toast.success("话术已复制到剪贴板"); }}
                    className="w-full py-2.5 bg-black text-[#CCFF00] rounded-xl text-[12px] font-black flex items-center justify-center gap-2 active:scale-95">
                    <Copy className="w-3.5 h-3.5" /> 一键复制
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}

// ─── 主组件 ──────────────────────────────────────────────────────
export function ContentEmpower({ onBack }: { onBack: () => void }) {
  const [subTab, setSubTab] = useState<"announce" | "training" | "script">("announce");

  const subTabs = [
    { id: "announce", label: "公告管理" },
    { id: "training", label: "培训课程" },
    { id: "script", label: "话术模板" },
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
              <h1 className="text-[16px] font-black text-black">内容赋能</h1>
              <p className="text-[10px] text-black/60">公告·培训·话术，全面赋能招商团队</p>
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
            {subTab === "announce" && <AnnouncementPanel />}
            {subTab === "training" && <TrainingPanel />}
            {subTab === "script" && <ScriptTemplatePanel />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}