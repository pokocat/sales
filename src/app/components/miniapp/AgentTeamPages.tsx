import React from 'react';
import { 
  ArrowLeft, Users, Award, CheckCircle, Target, FileText,
  BarChart3, ChevronRight, MessageSquare, Gift, Share2,
  TrendingUp, Zap, Clock, Crown, Phone
} from 'lucide-react';
import { MiniTeamManagement } from './MiniTeamManagement';

interface AgentTeamPagesProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export const AgentTeamPages: React.FC<AgentTeamPagesProps> = ({ activePage, setActivePage }) => {
  
  // STEP 3: 团队管理相关
  if (activePage === "team_management") {
    return <MiniTeamManagement onBack={() => setActivePage("workspace")} />;
  }

  if (activePage === "team_training") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
            <h1 className="text-lg font-black text-white">团队培训</h1>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 border-2 border-purple-200 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-sm font-bold">培训中心</h2>
                <p className="text-xs text-gray-600">提升团队专业技能</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "已完成", value: "23课时" },
                { label: "学习中", value: "5课时" },
                { label: "团队进度", value: "67%" },
                { label: "通过率", value: "92%" }
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-xl p-2 text-center">
                  <div className="text-xs font-black text-purple-600">{stat.value}</div>
                  <div className="text-[10px] text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 课程分类 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 mb-4">
            <h3 className="text-sm font-bold mb-3">课程分类</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "新手入门", lessons: "12节", icon: "🎓", progress: 100 },
                { name: "销售技巧", lessons: "8节", icon: "💼", progress: 75 },
                { name: "客户管理", lessons: "6节", icon: "👥", progress: 50 },
                { name: "团队建设", lessons: "10节", icon: "🏆", progress: 30 }
              ].map((course, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 active:scale-95 transition-all cursor-pointer">
                  <div className="text-3xl mb-2">{course.icon}</div>
                  <div className="text-xs font-bold text-gray-900 mb-1">{course.name}</div>
                  <div className="text-[10px] text-gray-500 mb-2">{course.lessons}</div>
                  <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 推荐课程 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <h3 className="text-sm font-bold mb-3">推荐课程</h3>
            <div className="space-y-3">
              {[
                { title: "如何快速开单", duration: "15分钟", teacher: "金牌讲师", hot: true },
                { title: "社群运营实战", duration: "25分钟", teacher: "运营总监", hot: false }
              ].map((course, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl">
                    📚
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-xs font-bold text-gray-900">{course.title}</h4>
                      {course.hot && <span className="px-1.5 py-0.5 bg-red-500 text-white text-[8px] font-black rounded">HOT</span>}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{course.duration}</span>
                      <span>•</span>
                      <span>{course.teacher}</span>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 bg-purple-500 text-white text-xs font-bold rounded-full">
                    学习
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activePage === "beginner_tutorial") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-gradient-to-r from-blue-500 to-cyan-500 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
            <h1 className="text-lg font-black text-white">新手教程</h1>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-sm font-bold">快速上手指南</h2>
                <p className="text-xs text-gray-500">5步完成首单销售</p>
              </div>
            </div>
            
            {/* 进度条 */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-gray-600">完成进度</span>
                <span className="font-bold text-blue-600">40%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: '40%' }} />
              </div>
            </div>
            
            {/* 步骤列表 */}
            <div className="space-y-3">
              {[
                { step: 1, title: "选品进货", desc: "从平台选择爆款商品", done: true, icon: "🛍️" },
                { step: 2, title: "开通店铺", desc: "设置店铺信息和支付", done: true, icon: "🏪" },
                { step: 3, title: "发布商品", desc: "上架商品到您的店铺", done: false, icon: "📦", current: true },
                { step: 4, title: "推广营销", desc: "使用AI素材进行推广", done: false, icon: "📣" },
                { step: 5, title: "接单发货", desc: "处理订单并安排发货", done: false, icon: "🚚" }
              ].map((item, i) => (
                <div 
                  key={i} 
                  className={`flex items-center gap-3 p-4 rounded-xl transition-all ${
                    item.done ? "bg-green-50 border-2 border-green-200" : 
                    item.current ? "bg-blue-50 border-2 border-blue-300 shadow-lg" : 
                    "bg-gray-50 border border-gray-100"
                  }`}
                >
                  <div className="text-3xl">{item.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-black text-gray-900">STEP {item.step}</span>
                      <span className="text-xs font-bold text-gray-900">{item.title}</span>
                      {item.done && <CheckCircle className="w-4 h-4 text-green-500" />}
                      {item.current && <span className="px-2 py-0.5 bg-blue-500 text-white text-[9px] font-black rounded-full animate-pulse">进行中</span>}
                    </div>
                    <p className="text-[10px] text-gray-600">{item.desc}</p>
                  </div>
                  {item.current && (
                    <button className="px-4 py-2 bg-blue-500 text-white text-xs font-bold rounded-full hover:bg-blue-600 active:scale-95 transition-all">
                      开始
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* 帮助中心 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <h3 className="text-sm font-bold mb-3">需要帮助？</h3>
            <div className="grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 active:scale-95 transition-all">
                <Phone className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-gray-900">联系客服</span>
              </button>
              <button className="flex items-center justify-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 active:scale-95 transition-all">
                <MessageSquare className="w-4 h-4 text-green-600" />
                <span className="text-xs font-bold text-gray-900">常见问题</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activePage === "marketing_tasks") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-lg font-black">营销任务中心</h1>
          </div>
        </div>
        <div className="p-4">
          {/* 任务进度 */}
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-5 text-white mb-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-xs text-white/70 mb-1">今日任务进度</div>
                <div className="text-3xl font-black">3/5</div>
              </div>
              <Target className="w-12 h-12 text-white/30" />
            </div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span>已获得积分</span>
              <span className="font-bold text-yellow-300">+90积分</span>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-300 rounded-full" style={{ width: '60%' }} />
            </div>
          </div>
          
          {/* 任务列表 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 mb-4">
            <h3 className="text-sm font-bold mb-3">今日任务</h3>
            <div className="space-y-3">
              {[
                { task: "发布1条朋友圈", reward: "+10积分", done: true, icon: "📱" },
                { task: "邀请1位新用户", reward: "+50积分", done: true, icon: "👥" },
                { task: "完成1笔订单", reward: "+30积分", done: true, icon: "💰" },
                { task: "分享3个商品", reward: "+20积分", done: false, icon: "🎁", progress: "1/3" },
                { task: "观看培训视频", reward: "+15积分", done: false, icon: "📺" }
              ].map((item, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-xl transition-all ${item.done ? "bg-green-50" : "bg-gray-50"}`}>
                  <div className="text-2xl">{item.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-gray-900">{item.task}</span>
                      {item.progress && (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[9px] font-bold rounded-full">
                          {item.progress}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-bold text-orange-600">{item.reward}</span>
                  </div>
                  {item.done ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <button className="px-3 py-1.5 bg-orange-500 text-white text-xs font-bold rounded-full hover:bg-orange-600 active:scale-95 transition-all">
                      去完成
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* 周任务 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <h3 className="text-sm font-bold mb-3">本周挑战</h3>
            <div className="space-y-3">
              {[
                { task: "累计销售额达¥5000", reward: "+200积分", progress: 68 },
                { task: "邀请5位新成员", reward: "+300积分", progress: 40 }
              ].map((challenge, i) => (
                <div key={i} className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gray-900">{challenge.task}</span>
                    <span className="text-xs font-bold text-purple-600">{challenge.reward}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${challenge.progress}%` }} />
                    </div>
                    <span className="text-[10px] font-bold text-gray-600">{challenge.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Return null if no matching page
  return null;
};