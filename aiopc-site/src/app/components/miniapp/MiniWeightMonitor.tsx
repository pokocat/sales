import React from "react";
import { motion } from "motion/react";
import {
  Brain,
  ChevronRight,
  TrendingUp,
  ScanFace,
  Activity,
  Scale,
  Zap,
  Flame
} from "lucide-react";
import {
  AreaChart,
  Area,
  Tooltip,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import { ImageWithFallback } from "../figma/ImageWithFallback";

// Mock Data
const weightData = [
  { day: "Mon", weight: 65.2 },
  { day: "Tue", weight: 64.8 },
  { day: "Wed", weight: 64.5 },
  { day: "Thu", weight: 64.2 },
  { day: "Fri", weight: 63.9 },
  { day: "Sat", weight: 63.5 },
  { day: "Sun", weight: 63.2 },
];

const bodyMetrics = [
  { label: "BMI", value: "21.5", unit: "", status: "正常", color: "text-emerald-500", bg: "bg-emerald-50", icon: Scale },
  { label: "体脂率", value: "24.5", unit: "%", status: "偏高", color: "text-orange-500", bg: "bg-orange-50", icon: Zap },
  { label: "基础代谢", value: "1250", unit: "kcal", status: "达标", color: "text-blue-500", bg: "bg-blue-50", icon: Flame },
  { label: "身体得分", value: "85", unit: "分", status: "良好", color: "text-purple-500", bg: "bg-purple-50", icon: Activity },
];

export function MiniWeightMonitor() {
  return (
    <div className="space-y-6 pb-[0px] pt-[16px] pr-[16px] pl-[16px]">
      {/* Hero Section - AI Body Scan */}
      <div className="bg-black text-white rounded-3xl h-52 relative overflow-hidden shadow-2xl group cursor-pointer border border-gray-800/50">
        {/* Background with Overlay */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1559116315-702b0b4774ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwYm9keSUyMHNjYW4lMjBkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhcmt8ZW58MXx8fHwxNzY5NDk4OTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            className="w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        </div>

        {/* Scanning Effect */}
        <motion.div
          className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-[#CCFF00] to-transparent opacity-30 z-10"
          animate={{ x: [-20, 20, -20], opacity: [0.2, 0.5, 0.2] }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        />

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col justify-center p-6 pl-8">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-full bg-[#CCFF00]/10 backdrop-blur-md flex items-center justify-center border border-[#CCFF00]/20">
              <ScanFace className="w-4 h-4 text-[#CCFF00]" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#CCFF00] uppercase animate-pulse">
              AI Body Scan
            </span>
          </div>

          <h2 className="text-3xl font-bold mb-2 tracking-tight text-white leading-none">
            精准身材管理
          </h2>
          <p className="text-sm text-gray-400 mb-6 max-w-[220px] leading-relaxed">
            立即生成您的<br />专属 3D 人体模型
          </p>

          <button className="w-fit bg-[#CCFF00] hover:bg-[#b3ff00] active:scale-95 text-black px-6 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(204,255,0,0.2)] hover:shadow-[0_0_25px_rgba(204,255,0,0.4)]">
            开始扫描
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* AI Weight Monitor Chart */}
      <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <Brain className="w-4 h-4 text-indigo-500" />
              AI 体重趋势
            </h3>
            <p className="text-[10px] text-gray-400 mt-0.5">
              基于过去 7 天数据预测
            </p>
          </div>
          <div className="flex items-center gap-1 bg-green-50 text-green-600 px-2.5 py-1.5 rounded-full">
            <TrendingUp className="w-3 h-3" />
            <span className="text-xs font-bold">-2.0kg</span>
          </div>
        </div>

        <div className="h-48 w-full -ml-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weightData}>
              <defs>
                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#CCFF00" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#CCFF00" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: '#9ca3af'}} 
                dy={10}
              />
              <YAxis 
                hide 
                domain={['dataMin - 1', 'dataMax + 1']}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#000",
                  borderRadius: "8px",
                  border: "none",
                  fontSize: "12px",
                  color: "#fff",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
                }}
                itemStyle={{ color: "#fff" }}
                cursor={{ stroke: "#e5e7eb", strokeWidth: 1 }}
              />
              <Area
                type="monotone"
                dataKey="weight"
                stroke="#000"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorWeight)"
                activeDot={{ r: 6, fill: "#000", stroke: "#CCFF00", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 flex gap-4">
           <div className="flex-1 bg-gray-50 rounded-xl p-3 text-center">
              <div className="text-[10px] text-gray-500 mb-1">当前体重</div>
              <div className="text-xl font-black font-mono">63.2 <span className="text-xs font-normal text-gray-400">kg</span></div>
           </div>
           <div className="flex-1 bg-gray-50 rounded-xl p-3 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-3 h-3 bg-[#CCFF00] rounded-bl-lg"></div>
              <div className="text-[10px] text-gray-500 mb-1">目标体重</div>
              <div className="text-xl font-black font-mono">55.0 <span className="text-xs font-normal text-gray-400">kg</span></div>
           </div>
        </div>
      </div>

      {/* Body Composition Metrics */}
      <div className="grid grid-cols-2 gap-3">
        {bodyMetrics.map((metric, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col justify-between h-28 relative overflow-hidden group hover:border-gray-200 transition-colors">
             <div className="flex justify-between items-start z-10">
                <span className="text-xs font-bold text-gray-500">{metric.label}</span>
                <div className={`w-6 h-6 rounded-full ${metric.bg} flex items-center justify-center`}>
                   <metric.icon className={`w-3.5 h-3.5 ${metric.color}`} />
                </div>
             </div>
             
             <div className="z-10">
                <div className="flex items-baseline gap-1">
                   <span className="text-2xl font-black font-mono text-gray-900">{metric.value}</span>
                   <span className="text-xs text-gray-400">{metric.unit}</span>
                </div>
                <div className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold ${metric.bg} ${metric.color}`}>
                   {metric.status}
                </div>
             </div>
             
             {/* Decorative Background Icon */}
             <metric.icon className="absolute -bottom-2 -right-2 w-16 h-16 text-gray-50 opacity-50 transform -rotate-12 group-hover:scale-110 transition-transform" />
          </div>
        ))}
      </div>
    </div>
  );
}
