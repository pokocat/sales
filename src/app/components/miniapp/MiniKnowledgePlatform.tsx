// 知识付费平台 - 课程中心/我的课程/收益统计
import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  GraduationCap,
  TrendingUp,
  Play,
  Clock,
  Users,
  DollarSign,
  Sparkles,
  ArrowUpDown,
  Filter,
  Star,
  CheckCircle2,
  Award,
  BarChart3,
  Calendar,
  Eye,
  Heart,
  ShoppingCart,
} from "lucide-react";
import { toast } from "sonner";

interface MiniKnowledgePlatformProps {
  onBack: () => void;
}

export function MiniKnowledgePlatform({ onBack }: MiniKnowledgePlatformProps) {
  const [activeTab, setActiveTab] = React.useState<"courses" | "mycourses" | "revenue">("courses");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<"hot" | "new" | "price" | "rating">("hot");
  const [showFilters, setShowFilters] = React.useState(false);

  // 模拟课程数据
  const courses = [
    {
      id: "c1",
      title: "零基础学爆款选品：7天打造月入10W+的选品系统",
      teacher: "李老师",
      price: 299,
      originalPrice: 999,
      rating: 4.9,
      students: 12580,
      duration: "3.5小时",
      lessons: 24,
      cover: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400",
      category: "选品技巧",
      isOwned: false,
      revenue: 0,
    },
    {
      id: "c2",
      title: "短视频带货实战：从0到1搭建视频号橱窗",
      teacher: "王老师",
      price: 199,
      originalPrice: 599,
      rating: 4.8,
      students: 8960,
      duration: "2.8小时",
      lessons: 18,
      cover: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400",
      category: "视频运营",
      isOwned: true,
      revenue: 15680,
    },
    {
      id: "c3",
      title: "社群营销密码：月入50W+的代理招募系统",
      teacher: "张老师",
      price: 399,
      originalPrice: 1299,
      rating: 5.0,
      students: 6780,
      duration: "4.2小时",
      lessons: 32,
      cover: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
      category: "营销推广",
      isOwned: true,
      revenue: 28900,
    },
  ];

  const myCourses = courses.filter((c) => c.isOwned);
  const totalRevenue = myCourses.reduce((sum, c) => sum + c.revenue, 0);

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col relative">
      {/* Fixed Header with Tab Navigation */}
      <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30 px-[16px] pt-[16px] pb-8">
        {/* Decor - 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* Tab Navigation */}
          <div className="flex-1 flex bg-black/10 p-1 rounded-[14px] relative">
            <button
              onClick={() => setActiveTab("courses")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "courses"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <BookOpen className="w-3 h-3" />
              课程中心
            </button>
            <button
              onClick={() => setActiveTab("mycourses")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "mycourses"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <GraduationCap className="w-3 h-3" />
              我的课程
              {myCourses.length > 0 && (
                <span className="ml-1 text-[9px] bg-black/20 px-1.5 rounded-full">
                  {myCourses.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("revenue")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "revenue"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <TrendingUp className="w-3 h-3" />
              收益统计
            </button>
          </div>

          {/* 统计卡片 */}
          {activeTab === "courses" && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">热门课程</div>
                <div className="text-base font-black text-black">{courses.length}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">累计学员</div>
                <div className="text-base font-black text-black">
                  {courses.reduce((sum, c) => sum + c.students, 0).toLocaleString()}
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">平均评分</div>
                <div className="text-base font-black text-orange-600">
                  {(courses.reduce((sum, c) => sum + c.rating, 0) / courses.length).toFixed(1)} ⭐
                </div>
              </div>
            </div>
          )}

          {activeTab === "mycourses" && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">已购课程</div>
                <div className="text-base font-black text-black">{myCourses.length}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">学习进度</div>
                <div className="text-base font-black text-blue-600">68%</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">累计学时</div>
                <div className="text-base font-black text-green-600">24.5h</div>
              </div>
            </div>
          )}

          {activeTab === "revenue" && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">总收益</div>
                <div className="text-base font-black text-black">
                  ¥{totalRevenue.toLocaleString()}
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">本月收益</div>
                <div className="text-base font-black text-green-600">¥12,580</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 shadow-sm">
                <div className="text-[9px] text-gray-500 font-bold mb-0.5">推广课程</div>
                <div className="text-base font-black text-orange-600">{myCourses.length}</div>
              </div>
            </div>
          )}

          {/* Search & Filter Bar */}
          <div className="bg-black/10 p-2 rounded-[14px] flex items-center gap-2">
            <div className="flex-1 bg-white rounded-[8px] h-7 flex items-center shadow-sm px-[12px] py-[0px]">
              <Sparkles className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索课程..."
                className="flex-1 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
              />
            </div>

            <div className="relative bg-white rounded-[8px] h-7 w-7 flex items-center justify-center shadow-sm">
              <ArrowUpDown className="w-2.5 h-2.5 text-gray-600 pointer-events-none absolute" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-transparent w-full h-full opacity-0 cursor-pointer focus:outline-none text-[10px]"
                title="排序方式"
              >
                <option value="hot">热门优先</option>
                <option value="new">最新发布</option>
                <option value="price">价格最低</option>
                <option value="rating">评分最高</option>
              </select>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`h-7 w-7 rounded-[8px] transition-all flex items-center justify-center shadow-sm ${
                showFilters
                  ? "bg-white text-gray-700"
                  : "bg-black text-[#CCFF00] hover:bg-gray-800"
              }`}
            >
              <Filter className="w-2.5 h-2.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === "courses" && (
            <motion.div
              key="courses"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-4 py-4 space-y-3"
            >
              {courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
                >
                  <div className="flex gap-3 p-3">
                    <div className="w-28 h-20 bg-gray-100 rounded-lg overflow-hidden shrink-0 relative">
                      <img src={course.cover} alt={course.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute top-1 left-1 bg-black/80 text-[#CCFF00] px-1.5 py-0.5 rounded text-[8px] font-black">
                        {course.category}
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-gray-900 line-clamp-2 mb-2 leading-tight">
                        {course.title}
                      </h3>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-0.5">
                          <Star className="w-3 h-3 text-orange-500 fill-orange-500" />
                          <span className="text-[10px] font-bold text-gray-900">{course.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-gray-500">
                          <Users className="w-3 h-3" />
                          {course.students.toLocaleString()}人
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-gray-500">
                          <Clock className="w-3 h-3" />
                          {course.duration}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-baseline gap-1">
                          <span className="text-base font-black text-black">¥{course.price}</span>
                          <span className="text-[10px] text-gray-400 line-through">¥{course.originalPrice}</span>
                        </div>
                        <button
                          onClick={() => toast.success("已加入购物车")}
                          className="px-3 py-1.5 bg-black text-[#CCFF00] rounded-lg text-[10px] font-black hover:bg-gray-800 transition-all"
                        >
                          立即购买
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "mycourses" && (
            <motion.div
              key="mycourses"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-4 py-4 space-y-3"
            >
              {myCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
                >
                  <div className="flex gap-3 p-3">
                    <div className="w-28 h-20 bg-gray-100 rounded-lg overflow-hidden shrink-0 relative">
                      <img src={course.cover} alt={course.title} className="w-full h-full object-cover" />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-1">
                        <div className="bg-[#CCFF00] h-1 rounded-full overflow-hidden">
                          <div className="bg-black h-full w-[68%]"></div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-gray-900 line-clamp-2 mb-2 leading-tight">
                        {course.title}
                      </h3>
                      
                      <div className="bg-gray-50 rounded-lg p-2 mb-2">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-gray-500">学习进度:</span>
                          <span className="font-black text-blue-600">68%</span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] mt-1">
                          <span className="text-gray-500">推广收益:</span>
                          <span className="font-black text-green-600">¥{course.revenue.toLocaleString()}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => toast.success("继续学习")}
                        className="w-full py-1.5 bg-black text-[#CCFF00] rounded-lg text-[10px] font-black hover:bg-gray-800 transition-all"
                      >
                        继续学习
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "revenue" && (
            <motion.div
              key="revenue"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-4 py-4 space-y-4"
            >
              {/* 收益趋势图 */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-black text-gray-900">收益趋势</h3>
                  <div className="flex gap-2">
                    <button className="px-2 py-1 bg-black text-[#CCFF00] rounded-lg text-[9px] font-black">
                      7天
                    </button>
                    <button className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-[9px] font-bold">
                      30天
                    </button>
                  </div>
                </div>
                <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-12 h-12 text-gray-300" />
                </div>
              </div>

              {/* 收益明细 */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-black text-gray-900 mb-3">推广明细</h3>
                <div className="space-y-2">
                  {myCourses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <div className="flex-1">
                        <div className="text-[11px] font-bold text-gray-900 line-clamp-1">
                          {course.title}
                        </div>
                        <div className="text-[9px] text-gray-500 mt-0.5">推广人数: 156人</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-black text-green-600">
                          +¥{course.revenue.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
