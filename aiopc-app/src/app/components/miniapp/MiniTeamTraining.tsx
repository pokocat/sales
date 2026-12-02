// 团队培训 - 与进货采购统一UI设计
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronLeft,
  GraduationCap,
  BookOpen,
  Video,
  FileText,
  Award,
  Clock,
  Users,
  Star,
  PlayCircle,
  CheckCircle2,
  Lock,
  TrendingUp,
  Target,
  Zap,
  Search,
  Filter,
  X,
  Download,
  Share2,
  Eye,
  ThumbsUp,
  MessageSquare,
} from "lucide-react";

interface TrainingCourse {
  id: string;
  title: string;
  type: "video" | "document" | "live" | "test";
  category: "basic" | "advanced" | "sales" | "product";
  instructor: string;
  duration: number;
  students: number;
  rating: number;
  progress: number;
  thumbnail: string;
  description: string;
  isCompleted: boolean;
  isLocked: boolean;
  tags: string[];
}

interface MiniTeamTrainingProps {
  onBack: () => void;
}

export function MiniTeamTraining({ onBack }: MiniTeamTrainingProps) {
  const [activeTab, setActiveTab] = useState<"all" | "video" | "document" | "live" | "test">("all");
  const [selectedCourse, setSelectedCourse] = useState<TrainingCourse | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 模拟培训课程数据
  const courses: TrainingCourse[] = [
    {
      id: "1",
      title: "新人入门指南：快速上手渠道商系统",
      type: "video",
      category: "basic",
      instructor: "王导师",
      duration: 45,
      students: 328,
      rating: 4.8,
      progress: 100,
      thumbnail: "🎓",
      description: "完整的新手入门教程，从注册到首单成交",
      isCompleted: true,
      isLocked: false,
      tags: ["必修", "新手"],
    },
    {
      id: "2",
      title: "高效销售技巧：提升成交率200%",
      type: "video",
      category: "sales",
      instructor: "李老师",
      duration: 60,
      students: 256,
      rating: 4.9,
      progress: 65,
      thumbnail: "💼",
      description: "实战销售技巧，让你的成交率翻倍",
      isCompleted: false,
      isLocked: false,
      tags: ["热门", "实战"],
    },
    {
      id: "3",
      title: "产品知识大全：精选商品解析",
      type: "document",
      category: "product",
      instructor: "张专家",
      duration: 30,
      students: 189,
      rating: 4.7,
      progress: 0,
      thumbnail: "📦",
      description: "深入了解平台热销产品的卖点和优势",
      isCompleted: false,
      isLocked: false,
      tags: ["产品", "必读"],
    },
    {
      id: "4",
      title: "直播带货实战训练营",
      type: "live",
      category: "advanced",
      instructor: "刘导师",
      duration: 120,
      students: 456,
      rating: 4.9,
      progress: 0,
      thumbnail: "📺",
      description: "直播带货全流程实战训练",
      isCompleted: false,
      isLocked: false,
      tags: ["直播", "高级"],
    },
    {
      id: "5",
      title: "渠道等级考核测试",
      type: "test",
      category: "basic",
      instructor: "系统",
      duration: 60,
      students: 523,
      rating: 4.6,
      progress: 0,
      thumbnail: "✅",
      description: "通过测试可升级渠道等级",
      isCompleted: false,
      isLocked: true,
      tags: ["考核", "必考"],
    },
    {
      id: "6",
      title: "社群运营与客户维护",
      type: "video",
      category: "sales",
      instructor: "陈老师",
      duration: 50,
      students: 312,
      rating: 4.8,
      progress: 30,
      thumbnail: "👥",
      description: "打造高粘性社群，提升复购率",
      isCompleted: false,
      isLocked: false,
      tags: ["社群", "运营"],
    },
  ];

  const filteredCourses = courses.filter(course => {
    const matchTab = activeTab === "all" || course.type === activeTab;
    const matchSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTab && matchSearch;
  });

  const handleStartCourse = (course: TrainingCourse) => {
    if (course.isLocked) {
      toast.error("请先完成前置课程");
      return;
    }
    toast.success(`开始学习：${course.title}`);
    setSelectedCourse(null);
  };

  // 统计数据
  const totalCourses = courses.length;
  const completedCourses = courses.filter(c => c.isCompleted).length;
  const inProgressCourses = courses.filter(c => c.progress > 0 && !c.isCompleted).length;
  const totalStudyTime = courses.reduce((sum, c) => sum + (c.duration * c.progress / 100), 0);

  const bgColor = isDarkMode ? "bg-gradient-to-br from-gray-900 via-black to-gray-900" : "bg-[#F5F7F9]";
  const cardBg = isDarkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100";
  const textColor = isDarkMode ? "text-white" : "text-black";
  const textMuted = isDarkMode ? "text-white/60" : "text-gray-600";

  return (
    <div className={`h-full ${bgColor} flex flex-col relative`}>
      {/* Fixed Header */}
      <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30 p-[16px]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-black/70 hover:text-black transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-bold">返回</span>
            </button>
            <h1 className="text-lg font-black text-black flex items-center gap-2">
              <GraduationCap className="w-5 h-5" />
              团队培训
            </h1>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="w-8 h-8 bg-black/10 rounded-full flex items-center justify-center hover:bg-black/20 transition-all"
            >
              {isDarkMode ? "🌙" : "☀️"}
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex bg-black/10 p-1 rounded-[14px] relative overflow-x-auto scrollbar-hide">
            {[
              { id: "all", label: "全部", icon: BookOpen },
              { id: "video", label: "视频", icon: Video },
              { id: "document", label: "文档", icon: FileText },
              { id: "live", label: "直播", icon: PlayCircle },
              { id: "test", label: "测试", icon: Award },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[11px] font-black transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-black text-[#CCFF00] shadow-sm"
                    : "text-black/40 hover:text-black/60"
                }`}
              >
                <tab.icon className="w-3 h-3" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">总课程</div>
              <div className="text-[16px] font-black font-mono text-black">{totalCourses}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">已完成</div>
              <div className="text-[16px] font-black font-mono text-black">{completedCourses}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">学习中</div>
              <div className="text-[16px] font-black font-mono text-black">{inProgressCourses}</div>
            </div>
            <div className="bg-white/40 rounded-xl p-2 shadow-sm border border-white/60">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">学习时长</div>
              <div className="text-[16px] font-black font-mono text-black">{Math.round(totalStudyTime)}m</div>
            </div>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center bg-white/80 rounded-[12px] px-3 py-2 shadow-sm border border-white">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索课程..."
                className="flex-1 text-[11px] font-bold bg-transparent outline-none text-black placeholder:text-gray-400"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}>
                  <X className="w-3.5 h-3.5 text-gray-400" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {filteredCourses.map((course) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setSelectedCourse(course)}
            className={`${cardBg} rounded-2xl overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-all`}
          >
            <div className="p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-4xl ${
                  course.isLocked ? "bg-gray-200" : "bg-[#CCFF00]/20"
                }`}>
                  {course.isLocked ? <Lock className="w-8 h-8 text-gray-400" /> : course.thumbnail}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`text-sm font-bold ${textColor} line-clamp-1`}>{course.title}</h3>
                  </div>
                  <p className={`text-xs ${textMuted} line-clamp-2 mb-2`}>{course.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {course.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-[#CCFF00]/10 border border-[#CCFF00]/20 rounded text-[10px] text-black font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              {course.progress > 0 && (
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs ${textMuted}`}>学习进度</span>
                    <span className="text-xs font-bold text-black">{course.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#CCFF00] to-green-400"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span>{course.duration}分钟</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-400">
                    <Users className="w-3 h-3" />
                    <span>{course.students}人</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#CCFF00]">
                    <Star className="w-3 h-3 fill-[#CCFF00]" />
                    <span className="text-black font-bold">{course.rating}</span>
                  </div>
                </div>
                {course.isCompleted && (
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {filteredCourses.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <GraduationCap className="w-16 h-16 text-gray-300 mb-4" />
            <p className="text-gray-500 font-bold">暂无课程</p>
          </div>
        )}
      </div>

      {/* Course Detail Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
            onClick={() => setSelectedCourse(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
              
              <div className="flex items-start gap-4 mb-6">
                <div className="text-6xl">{selectedCourse.thumbnail}</div>
                <div className="flex-1">
                  <h2 className="text-xl font-black text-black mb-2">{selectedCourse.title}</h2>
                  <p className="text-sm text-gray-600 mb-3">{selectedCourse.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {selectedCourse.instructor}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {selectedCourse.duration}分钟
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleStartCourse(selectedCourse)}
                disabled={selectedCourse.isLocked}
                className={`w-full py-4 rounded-xl font-black text-base transition-all ${
                  selectedCourse.isLocked
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black shadow-lg"
                }`}
              >
                {selectedCourse.isLocked ? "🔒 课程已锁定" : 
                 selectedCourse.isCompleted ? "重新学习" :
                 selectedCourse.progress > 0 ? "继续学习" : "开始学习"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
