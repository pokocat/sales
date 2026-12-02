import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Video,
  FileText,
  Award,
  Play,
  Download,
  CheckCircle,
  Lock,
  Star,
  TrendingUp,
  Users,
  Target,
  Lightbulb,
  Clock,
} from 'lucide-react';

interface TrainingPageProps {
  onBack: () => void;
}

type CourseCategory = 'beginner' | 'advanced' | 'video' | 'document';

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  completed: boolean;
  locked: boolean;
  rating: number;
  students: number;
  category: CourseCategory;
  icon: any;
  color: string;
}

export function TrainingPage({ onBack }: TrainingPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('beginner');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // 课程数据
  const courses: Course[] = [
    // 新手入门
    {
      id: '1',
      title: 'BOSS养成计划介绍',
      description: '了解BOSS养成计划的核心理念、层级体系和收益模式',
      duration: '15分钟',
      completed: true,
      locked: false,
      rating: 4.9,
      students: 1234,
      category: 'beginner',
      icon: BookOpen,
      color: 'from-blue-500 to-indigo-500',
    },
    {
      id: '2',
      title: '如何邀请下级',
      description: '掌握邀请下级的方法和技巧，快速建立团队',
      duration: '20分钟',
      completed: true,
      locked: false,
      rating: 4.8,
      students: 2156,
      category: 'beginner',
      icon: Users,
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: '3',
      title: '收单渠道配置教程',
      description: '学习如何配置和管理多种收单渠道',
      duration: '25分钟',
      completed: false,
      locked: false,
      rating: 4.7,
      students: 1876,
      category: 'beginner',
      icon: Target,
      color: 'from-purple-500 to-pink-500',
    },
    
    // 进阶课程
    {
      id: '4',
      title: '团队管理技巧',
      description: '掌握团队激励、培训和管理的核心方法',
      duration: '30分钟',
      completed: false,
      locked: false,
      rating: 4.9,
      students: 987,
      category: 'advanced',
      icon: Users,
      color: 'from-orange-500 to-red-500',
    },
    {
      id: '5',
      title: '收益最大化策略',
      description: '学习如何优化收益结构，实现收入倍增',
      duration: '35分钟',
      completed: false,
      locked: false,
      rating: 4.8,
      students: 1543,
      category: 'advanced',
      icon: TrendingUp,
      color: 'from-green-500 to-teal-500',
    },
    {
      id: '6',
      title: '多渠道运营方法',
      description: '深入了解多渠道协同运营的策略',
      duration: '40分钟',
      completed: false,
      locked: true,
      rating: 4.9,
      students: 756,
      category: 'advanced',
      icon: Target,
      color: 'from-indigo-500 to-purple-500',
    },
    
    // 视频教程
    {
      id: '7',
      title: '系统操作演示',
      description: '手把手教你使用系统的每一个功能',
      duration: '45分钟',
      completed: false,
      locked: false,
      rating: 5.0,
      students: 3421,
      category: 'video',
      icon: Video,
      color: 'from-red-500 to-pink-500',
    },
    {
      id: '8',
      title: '成功案例分享',
      description: '学习优秀BOSS的成功经验和方法',
      duration: '50分钟',
      completed: false,
      locked: false,
      rating: 4.9,
      students: 2876,
      category: 'video',
      icon: Award,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      id: '9',
      title: '常见问题解答',
      description: '解答使用过程中的常见疑问',
      duration: '30分钟',
      completed: false,
      locked: false,
      rating: 4.7,
      students: 1987,
      category: 'video',
      icon: Lightbulb,
      color: 'from-cyan-500 to-blue-500',
    },
    
    // 文档资料
    {
      id: '10',
      title: '操作手册',
      description: '详细的系统操作指南',
      duration: '下载',
      completed: false,
      locked: false,
      rating: 4.8,
      students: 4521,
      category: 'document',
      icon: FileText,
      color: 'from-gray-500 to-slate-500',
    },
    {
      id: '11',
      title: '推广素材包',
      description: '海报、文案、图片等推广素材',
      duration: '下载',
      completed: false,
      locked: false,
      rating: 4.9,
      students: 5234,
      category: 'document',
      icon: Download,
      color: 'from-purple-500 to-indigo-500',
    },
    {
      id: '12',
      title: '政策说明文档',
      description: '分润政策、升级规则等说明',
      duration: '下载',
      completed: false,
      locked: false,
      rating: 4.7,
      students: 3876,
      category: 'document',
      icon: FileText,
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  const categories = [
    { id: 'beginner' as CourseCategory, label: '新手入门', icon: BookOpen },
    { id: 'advanced' as CourseCategory, label: '进阶课程', icon: TrendingUp },
    { id: 'video' as CourseCategory, label: '视频教程', icon: Video },
    { id: 'document' as CourseCategory, label: '文档资料', icon: FileText },
  ];

  const filteredCourses = courses.filter(
    (course) => course.category === selectedCategory
  );

  const completedCount = courses.filter((c) => c.completed).length;
  const totalCount = courses.length;
  const progress = Math.round((completedCount / totalCount) * 100);

  const handleCourseClick = (course: Course) => {
    if (course.locked) {
      alert('该课程需要达到更高等级才能解锁');
      return;
    }
    setSelectedCourse(course);
  };

  // 课程详情页
  if (selectedCourse) {
    const Icon = selectedCourse.icon;
    
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className={`bg-gradient-to-br ${selectedCourse.color} px-4 pt-12 pb-6`}>
          <button
            onClick={() => setSelectedCourse(null)}
            className="flex items-center gap-2 text-white mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            返回
          </button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-white text-2xl mb-1">{selectedCourse.title}</h1>
              <div className="flex items-center gap-3 text-white/90 text-sm">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{selectedCourse.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{selectedCourse.students}人学习</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{selectedCourse.rating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 -mt-4">
          {/* 课程简介 */}
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
            <h3 className="font-medium mb-3">课程简介</h3>
            <p className="text-gray-600 leading-relaxed">
              {selectedCourse.description}
            </p>
          </div>

          {/* 课程内容 */}
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
            <h3 className="font-medium mb-4">课程内容</h3>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-sm font-medium">
                      {index}
                    </div>
                    <span className="text-sm">第{index}章节</span>
                  </div>
                  <Play className="w-5 h-5 text-gray-400" />
                </div>
              ))}
            </div>
          </div>

          {/* 学习收获 */}
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
            <h3 className="font-medium mb-4">学习收获</h3>
            <div className="space-y-3">
              {[
                '掌握核心操作技能',
                '了解最佳实践方法',
                '提升运营效率',
                '增加收益来源',
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 开始学习按钮 */}
          <button
            className={`w-full py-4 bg-gradient-to-r ${selectedCourse.color} text-white rounded-xl font-medium text-lg shadow-lg`}
          >
            {selectedCourse.completed ? '复习课程' : '开始学习'}
          </button>
        </div>
      </div>
    );
  }

  // 课程列表页
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-br from-purple-600 to-pink-600 px-4 pt-12 pb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          返回
        </button>
        <h1 className="text-white text-2xl mb-4">培训学习</h1>
        
        {/* 学习进度 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-white/90 text-sm">学习进度</span>
            <span className="text-white font-medium">{progress}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div
              className="bg-white rounded-full h-3 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-3 text-white/90 text-sm">
            <span>已完成 {completedCount} 门课程</span>
            <span>共 {totalCount} 门</span>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4">
        {/* 分类导航 */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
          <div className="grid grid-cols-4 gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
                      : 'bg-gray-50 text-gray-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 课程列表 */}
        <div className="space-y-3">
          {filteredCourses.map((course) => {
            const Icon = course.icon;
            
            return (
              <button
                key={course.id}
                onClick={() => handleCourseClick(course)}
                className="w-full bg-white rounded-2xl shadow-sm p-4 text-left"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${course.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{course.title}</h3>
                      {course.completed && (
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      )}
                      {course.locked && (
                        <Lock className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      )}
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2 line-clamp-1">
                      {course.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{course.students}人</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current text-yellow-500" />
                        <span>{course.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
