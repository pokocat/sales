import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CalendarDays,
  Plus,
  Settings,
  MessageSquare,
  Image as ImageIcon,
  DollarSign,
  TrendingUp,
  Clock,
  PlayCircle,
  Save,
  CheckCircle2,
  Bell,
  Trash2,
  Users,
  ChevronRight,
  Target
} from "lucide-react";

interface SOPTask {
  id: string;
  day: number;
  time: string;
  title: string;
  type: "message" | "material" | "commission" | "notification";
  targetRole: string;
  content: string;
}

export function SOPRhythmEngine() {
  const [tasks, setTasks] = useState<SOPTask[]>([
    {
      id: "1",
      day: 1,
      time: "10:00",
      title: "首发预热宣发",
      type: "material",
      targetRole: "所有渠道商",
      content: "系统自动下发《新品首发悬念海报》至渠道商素材库",
    },
    {
      id: "2",
      day: 2,
      time: "14:00",
      title: "内测群剧透打样",
      type: "message",
      targetRole: "合伙人及以上",
      content: "推送内部评测文档与话术，引导朋友圈剧透",
    },
    {
      id: "3",
      day: 3,
      time: "20:00",
      title: "正式开售 & 佣金翻倍",
      type: "commission",
      targetRole: "所有渠道商",
      content: "触发限时48小时佣金上浮20%策略",
    },
    {
      id: "4",
      day: 5,
      time: "10:00",
      title: "逼单与喜报轰炸",
      type: "notification",
      targetRole: "所有渠道商",
      content: "AI每小时自动播报大单战报，营造紧迫感",
    }
  ]);

  const [activeTaskId, setActiveTaskId] = useState<string>("3");
  const [campaignName, setCampaignName] = useState("双11核弹级新品首发战役");

  const getTypeIcon = (type: SOPTask["type"]) => {
    switch(type) {
      case "message": return <MessageSquare className="w-4 h-4 text-blue-400" />;
      case "material": return <ImageIcon className="w-4 h-4 text-purple-400" />;
      case "commission": return <DollarSign className="w-4 h-4 text-[#CCFF00]" />;
      case "notification": return <Bell className="w-4 h-4 text-orange-400" />;
    }
  };

  const getTypeColor = (type: SOPTask["type"]) => {
    switch(type) {
      case "message": return "border-blue-500/30 bg-blue-500/10 text-blue-400";
      case "material": return "border-purple-500/30 bg-purple-500/10 text-purple-400";
      case "commission": return "border-[#CCFF00]/30 bg-[#CCFF00]/10 text-[#CCFF00]";
      case "notification": return "border-orange-500/30 bg-orange-500/10 text-orange-400";
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#050505] text-white relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.03)_0%,transparent_70%)] pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 blur-[150px] pointer-events-none rounded-full"></div>

      {/* Header */}
      <div className="flex-shrink-0 flex items-center justify-between px-8 py-5 border-b border-white/10 bg-black/40 backdrop-blur-md relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-transparent border border-blue-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.15)]">
            <CalendarDays className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 flex items-center gap-3">
              操盘 SOP 时间轴引擎
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium tracking-wider uppercase">
                Rhythm Engine
              </span>
            </h1>
            <p className="text-sm text-gray-500 mt-1">配置自动化节点运营打法，让执行如同齿轮般精准</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-all flex items-center gap-2 border border-white/10">
            <Save className="w-4 h-4" />
            保存战役模板
          </button>
          <button className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all flex items-center gap-2">
            <PlayCircle className="w-4 h-4" />
            激活操盘流
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative z-10 p-6 gap-6">
        
        {/* Left: Timeline Configuration */}
        <div className="flex-1 bg-[#111]/80 border border-white/10 rounded-2xl backdrop-blur-xl flex flex-col overflow-hidden">
          {/* Campaign Title Edit */}
          <div className="p-6 border-b border-white/10 flex items-center gap-4 bg-gradient-to-r from-white/5 to-transparent">
            <Target className="w-6 h-6 text-gray-400" />
            <input 
              type="text" 
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              className="text-2xl font-black bg-transparent border-none focus:outline-none focus:ring-0 text-white w-full placeholder-gray-600"
              placeholder="输入战役名称..."
            />
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-8 relative">
            {/* Main Timeline Axis */}
            <div className="absolute left-[88px] top-8 bottom-8 w-1 bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent rounded-full -z-10"></div>

            <div className="space-y-8">
              {tasks.sort((a, b) => a.day - b.day || a.time.localeCompare(b.time)).map((task) => (
                <div key={task.id} className="flex group">
                  {/* Timeline Day/Time Indicator */}
                  <div className="w-[80px] flex flex-col items-end pr-6 pt-3 relative">
                    <span className="text-sm font-bold text-white mb-0.5">Day {task.day}</span>
                    <span className="text-xs text-gray-500 font-mono">{task.time}</span>
                    {/* Node Dot */}
                    <div className={`absolute -right-[6px] top-[18px] w-3 h-3 rounded-full border-2 border-[#111] ${
                      activeTaskId === task.id ? 'bg-[#CCFF00] shadow-[0_0_10px_#CCFF00]' : 'bg-blue-500'
                    }`}></div>
                  </div>

                  {/* Task Card */}
                  <div className="flex-1 pl-6">
                    <div 
                      onClick={() => setActiveTaskId(task.id)}
                      className={`p-5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                        activeTaskId === task.id 
                          ? 'bg-gradient-to-r from-blue-600/10 to-transparent border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.15)] scale-[1.01]' 
                          : 'bg-white/5 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg border ${getTypeColor(task.type)} flex items-center justify-center`}>
                            {getTypeIcon(task.type)}
                          </div>
                          <h3 className={`text-lg font-bold ${activeTaskId === task.id ? 'text-white' : 'text-gray-200'}`}>
                            {task.title}
                          </h3>
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/20 text-gray-500 hover:text-red-400 rounded-lg transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-start gap-4 text-sm">
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 w-fit shrink-0">
                          <Users className="w-3.5 h-3.5" />
                          {task.targetRole}
                        </div>
                        <p className="text-gray-400 leading-relaxed flex-1">
                          {task.content}
                        </p>
                      </div>
                      
                      {activeTaskId === task.id && (
                        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-blue-500/10 to-transparent pointer-events-none"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Add New Node Button */}
              <div className="flex">
                <div className="w-[80px] flex justify-end pr-6 pt-2">
                  <div className="w-3 h-3 rounded-full border-2 border-[#111] bg-gray-600 relative -right-[6px]"></div>
                </div>
                <div className="flex-1 pl-6">
                  <button className="w-full p-4 rounded-xl border border-dashed border-white/20 text-gray-500 hover:text-white hover:border-white/50 hover:bg-white/5 transition-all flex items-center justify-center gap-2 font-medium">
                    <Plus className="w-5 h-5" />
                    添加时间轴节点
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Node Detail Config Panel */}
        <div className="w-[400px] bg-[#111]/80 border border-white/10 rounded-2xl backdrop-blur-xl flex flex-col overflow-hidden flex-shrink-0">
          <div className="p-6 border-b border-white/10 bg-white/5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Settings className="w-5 h-5 text-blue-400" />
              节点动作配置
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
            {tasks.filter(t => t.id === activeTaskId).map(activeTask => (
              <div key={activeTask.id} className="space-y-6">
                
                {/* Trigger Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">触发天数</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold">Day</span>
                      <input 
                        type="number" 
                        value={activeTask.day}
                        onChange={(e) => setTasks(tasks.map(t => t.id === activeTask.id ? {...t, day: Number(e.target.value)} : t))}
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl pl-12 pr-4 py-2.5 text-white focus:outline-none focus:border-blue-500/50 transition-all font-mono"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">具体时间</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input 
                        type="time" 
                        value={activeTask.time}
                        onChange={(e) => setTasks(tasks.map(t => t.id === activeTask.id ? {...t, time: e.target.value} : t))}
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-blue-500/50 transition-all font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Node Title */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">节点名称</label>
                  <input 
                    type="text" 
                    value={activeTask.title}
                    onChange={(e) => setTasks(tasks.map(t => t.id === activeTask.id ? {...t, title: e.target.value} : t))}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500/50 transition-all"
                  />
                </div>

                {/* Action Type */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">执行动作类型</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'message', label: '下发话术', icon: MessageSquare, color: 'blue' },
                      { id: 'material', label: '推送素材', icon: ImageIcon, color: 'purple' },
                      { id: 'commission', label: '佣金策略', icon: DollarSign, color: 'lime' },
                      { id: 'notification', label: '系统通知', icon: Bell, color: 'orange' },
                    ].map(type => {
                      const Icon = type.icon;
                      const isActive = activeTask.type === type.id;
                      return (
                        <button
                          key={type.id}
                          onClick={() => setTasks(tasks.map(t => t.id === activeTask.id ? {...t, type: type.id as any} : t))}
                          className={`flex items-center gap-2 p-3 rounded-xl border transition-all ${
                            isActive 
                              ? `bg-${type.color}-500/10 border-${type.color}-500/50 text-white` 
                              : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isActive ? (type.id==='commission'?'text-[#CCFF00]':`text-${type.color}-400`) : ''}`} />
                          <span className="text-sm font-medium">{type.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Target Role */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">目标人群</label>
                  <select 
                    value={activeTask.targetRole}
                    onChange={(e) => setTasks(tasks.map(t => t.id === activeTask.id ? {...t, targetRole: e.target.value} : t))}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-all appearance-none cursor-pointer"
                  >
                    <option value="所有渠道商">所有渠道商</option>
                    <option value="合伙人及以上">合伙人及以上</option>
                    <option value="联席总裁专享">联席总裁专享</option>
                    <option value="特定标签人群">特定标签人群...</option>
                  </select>
                </div>

                {/* Detail Content / Prompt */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-400">AI 执行指令 / 内容</label>
                    <button className="text-xs text-blue-400 hover:text-blue-300 font-medium">AI 优化</button>
                  </div>
                  <textarea 
                    value={activeTask.content}
                    onChange={(e) => setTasks(tasks.map(t => t.id === activeTask.id ? {...t, content: e.target.value} : t))}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-all h-32 resize-none text-sm leading-relaxed"
                  />
                </div>

              </div>
            ))}
          </div>

          <div className="p-4 border-t border-white/10 bg-white/5">
             <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[#CCFF00] text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>此节点激活后，将在对应时间自动触发执行，执行结果将回传至驾驶舱。</span>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
