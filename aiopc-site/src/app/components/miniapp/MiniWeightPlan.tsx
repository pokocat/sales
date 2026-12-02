import React from "react";
import { 
  Calendar, 
  CheckCircle, 
  Clock, 
  Utensils, 
  Dumbbell, 
  Moon,
  ChevronRight
} from "lucide-react";

const days = [
  { day: "Mon", date: "12", active: false },
  { day: "Tue", date: "13", active: false },
  { day: "Wed", date: "14", active: true }, // Today
  { day: "Thu", date: "15", active: false },
  { day: "Fri", date: "16", active: false },
  { day: "Sat", date: "17", active: false },
  { day: "Sun", date: "18", active: false },
];

const tasks = [
  {
    time: "08:00",
    title: "高蛋白早餐",
    subtitle: "2个水煮蛋 + 全麦面包 + 黑咖啡",
    type: "meal",
    icon: Utensils,
    color: "bg-orange-50 text-orange-500",
    status: "completed"
  },
  {
    time: "10:30",
    title: "内服补剂",
    subtitle: "排毒养颜饮 1 包",
    type: "supplement",
    icon: Clock,
    color: "bg-blue-50 text-blue-500",
    status: "completed"
  },
  {
    time: "12:00",
    title: "低卡午餐",
    subtitle: "鸡胸肉沙拉 (油醋汁)",
    type: "meal",
    icon: Utensils,
    color: "bg-green-50 text-green-500",
    status: "pending"
  },
  {
    time: "15:00",
    title: "ONDA 腹部治疗",
    subtitle: "预约时间 15:00 - 16:00",
    type: "treatment",
    icon: Calendar,
    color: "bg-purple-50 text-purple-500",
    status: "pending",
    highlight: true
  },
  {
    time: "20:00",
    title: "有氧运动",
    subtitle: "慢跑 30 分钟 / 帕梅拉",
    type: "exercise",
    icon: Dumbbell,
    color: "bg-red-50 text-red-500",
    status: "pending"
  },
];

export function MiniWeightPlan() {
  return (
    <div className="p-4 space-y-6 pb-24">
      {/* Calendar Strip */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-900">2023年 10月</h3>
          <button className="text-xs bg-black text-white px-3 py-1 rounded-full flex items-center gap-1">
             今日方案 <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="flex justify-between">
          {days.map((d, i) => (
            <div key={i} className={`flex flex-col items-center gap-1 ${d.active ? 'opacity-100' : 'opacity-60'}`}>
              <span className="text-[10px] text-gray-400 font-medium">{d.day}</span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
                ${d.active ? 'bg-[#CCFF00] text-black shadow-lg shadow-[#CCFF00]/40 scale-110' : 'bg-gray-50 text-gray-700'}`}>
                {d.date}
              </div>
              {d.active && <div className="w-1 h-1 bg-black rounded-full mt-1"></div>}
            </div>
          ))}
        </div>
      </div>

      {/* Daily Progress */}
      <div className="flex items-center justify-between px-2">
         <div>
            <h2 className="text-xl font-bold text-gray-900">今日计划</h2>
            <p className="text-xs text-gray-400">已完成 2/5 项</p>
         </div>
         <div className="w-12 h-12 relative flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
               <circle cx="24" cy="24" r="20" fill="none" stroke="#f3f4f6" strokeWidth="4" />
               <circle cx="24" cy="24" r="20" fill="none" stroke="#CCFF00" strokeWidth="4" strokeDasharray="126" strokeDashoffset="75" strokeLinecap="round" />
            </svg>
            <span className="absolute text-[10px] font-bold">40%</span>
         </div>
      </div>

      {/* Timeline */}
      <div className="relative pl-4 space-y-6">
        <div className="absolute left-[19px] top-2 bottom-2 w-[2px] bg-gray-100"></div>
        
        {tasks.map((task, index) => (
          <div key={index} className="relative flex gap-4 group">
             {/* Timeline Dot */}
             <div className={`w-3 h-3 rounded-full border-2 border-white shadow-sm z-10 mt-1.5 flex-shrink-0
                ${task.status === 'completed' ? 'bg-green-500 ring-4 ring-green-100' : 
                  task.status === 'pending' && task.highlight ? 'bg-purple-500 ring-4 ring-purple-100' : 'bg-gray-300'}`}>
             </div>
             
             {/* Card */}
             <div className={`flex-1 rounded-2xl p-4 border transition-all hover:scale-[1.02] active:scale-95 cursor-pointer
                ${task.highlight ? 'bg-gradient-to-r from-purple-50 to-white border-purple-100 shadow-sm' : 'bg-white border-gray-50 shadow-sm'}`}>
                <div className="flex justify-between items-start mb-2">
                   <span className="text-xs font-bold text-gray-400 font-mono">{task.time}</span>
                   {task.status === 'completed' && <CheckCircle className="w-4 h-4 text-green-500" />}
                </div>
                <div className="flex items-start gap-3">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center ${task.color}`}>
                      <task.icon className="w-5 h-5" />
                   </div>
                   <div>
                      <h4 className="font-bold text-sm text-gray-900">{task.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">{task.subtitle}</p>
                   </div>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}