// 团队管理 - 与进货采购统一UI设计
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronLeft,
  Users,
  UserPlus,
  UserCheck,
  UserX,
  Shield,
  Crown,
  Star,
  TrendingUp,
  Award,
  DollarSign,
  Target,
  Zap,
  Search,
  Filter,
  X,
  MoreVertical,
  Edit3,
  Trash2,
  Lock,
  Unlock,
  Phone,
  Mail,
  MapPin,
  Calendar,
  ShoppingBag,
  Eye,
  CheckCircle2,
} from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  email: string;
  level: number;
  role: "agent" | "supervisor" | "manager";
  status: "active" | "inactive" | "pending";
  joinDate: string;
  totalSales: number;
  teamSize: number;
  commission: number;
  location: string;
  performance: number;
}

interface MiniTeamManagementProps {
  onBack: () => void;
}

export function MiniTeamManagement({ onBack }: MiniTeamManagementProps) {
  const [activeTab, setActiveTab] = useState<"all" | "active" | "pending" | "inactive">("all");
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showActionMenu, setShowActionMenu] = useState<string | null>(null);

  // 模拟团队成员数据
  const teamMembers: TeamMember[] = [
    {
      id: "1",
      name: "张小美",
      avatar: "👩",
      phone: "138****8888",
      email: "zhang@example.com",
      level: 5,
      role: "manager",
      status: "active",
      joinDate: "2025-12-15",
      totalSales: 125000,
      teamSize: 23,
      commission: 12500,
      location: "北京市朝阳区",
      performance: 95,
    },
    {
      id: "2",
      name: "李大壮",
      avatar: "👨",
      phone: "139****6666",
      email: "li@example.com",
      level: 4,
      role: "supervisor",
      status: "active",
      joinDate: "2026-01-10",
      totalSales: 89000,
      teamSize: 15,
      commission: 8900,
      location: "上海市浦东新区",
      performance: 88,
    },
    {
      id: "3",
      name: "王小花",
      avatar: "👧",
      phone: "136****5555",
      email: "wang@example.com",
      level: 3,
      role: "agent",
      status: "active",
      joinDate: "2026-02-05",
      totalSales: 56000,
      teamSize: 8,
      commission: 5600,
      location: "深圳市南山区",
      performance: 82,
    },
    {
      id: "4",
      name: "赵小明",
      avatar: "👦",
      phone: "137****7777",
      email: "zhao@example.com",
      level: 2,
      role: "agent",
      status: "pending",
      joinDate: "2026-04-01",
      totalSales: 12000,
      teamSize: 2,
      commission: 1200,
      location: "广州市天河区",
      performance: 65,
    },
    {
      id: "5",
      name: "孙小红",
      avatar: "👩‍🦰",
      phone: "135****4444",
      email: "sun@example.com",
      level: 1,
      role: "agent",
      status: "inactive",
      joinDate: "2026-03-15",
      totalSales: 3500,
      teamSize: 0,
      commission: 350,
      location: "杭州市西湖区",
      performance: 45,
    },
  ];

  const filteredMembers = teamMembers.filter(member => {
    const matchTab = activeTab === "all" || member.status === activeTab;
    const matchSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       member.phone.includes(searchQuery) ||
                       member.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTab && matchSearch;
  });

  const handleAction = (action: string, memberId: string) => {
    const member = teamMembers.find(m => m.id === memberId);
    switch (action) {
      case "edit":
        toast.success(`编辑 ${member?.name} 的信息`);
        break;
      case "approve":
        toast.success(`已批准 ${member?.name} 加入团队`);
        break;
      case "reject":
        toast.error(`已拒绝 ${member?.name} 的申请`);
        break;
      case "disable":
        toast.info(`已禁用 ${member?.name} 的账号`);
        break;
      case "enable":
        toast.success(`已启用 ${member?.name} 的账号`);
        break;
      case "delete":
        toast.error(`已移除 ${member?.name}`);
        break;
    }
    setShowActionMenu(null);
  };

  // 统计数据
  const totalMembers = teamMembers.length;
  const activeMembers = teamMembers.filter(m => m.status === "active").length;
  const pendingMembers = teamMembers.filter(m => m.status === "pending").length;
  const totalSales = teamMembers.reduce((sum, m) => sum + m.totalSales, 0);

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
              <Users className="w-5 h-5" />
              团队管理
            </h1>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="w-8 h-8 bg-black/10 rounded-full flex items-center justify-center hover:bg-black/20 transition-all"
            >
              {isDarkMode ? "🌙" : "☀️"}
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex bg-black/10 p-1 rounded-[14px] relative">
            {[
              { id: "all", label: "全部", count: totalMembers },
              { id: "active", label: "活跃", count: activeMembers },
              { id: "pending", label: "待审核", count: pendingMembers },
              { id: "inactive", label: "不活跃", count: teamMembers.filter(m => m.status === "inactive").length },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${
                  activeTab === tab.id
                    ? "bg-black text-[#CCFF00] shadow-sm"
                    : "text-black/40 hover:text-black/60"
                }`}
              >
                {tab.label}
                <span className={`text-[10px] ${activeTab === tab.id ? "text-[#CCFF00]" : "text-black/30"}`}>
                  ({tab.count})
                </span>
              </button>
            ))}
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">团队总数</div>
              <div className="text-[16px] font-black font-mono text-black">{totalMembers}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">活跃成员</div>
              <div className="text-[16px] font-black font-mono text-black">{activeMembers}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">待审核</div>
              <div className="text-[16px] font-black font-mono text-black">{pendingMembers}</div>
            </div>
            <div className="bg-white/40 rounded-xl p-2 shadow-sm border border-white/60">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">总业绩</div>
              <div className="text-[16px] font-black font-mono text-black">{(totalSales / 10000).toFixed(0)}W</div>
            </div>
          </div>

          {/* Search and Actions */}
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center bg-white/80 rounded-[12px] px-3 py-2 shadow-sm border border-white">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索成员..."
                className="flex-1 text-[11px] font-bold bg-transparent outline-none text-black placeholder:text-gray-400"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}>
                  <X className="w-3.5 h-3.5 text-gray-400" />
                </button>
              )}
            </div>
            <button
              onClick={() => toast.success("邀请新成员")}
              className="h-9 px-4 bg-black text-[#CCFF00] rounded-[12px] text-[11px] font-black flex items-center gap-1.5 shadow-sm hover:bg-gray-800 transition-all"
            >
              <UserPlus className="w-3.5 h-3.5" />
              邀请
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {filteredMembers.map((member) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${cardBg} rounded-2xl p-4 shadow-sm relative`}
          >
            {/* Header */}
            <div className="flex items-start gap-3 mb-3">
              <div className="w-14 h-14 bg-[#CCFF00]/20 rounded-xl flex items-center justify-center text-3xl relative">
                {member.avatar}
                {member.role === "manager" && (
                  <Crown className="absolute -top-1 -right-1 w-4 h-4 text-yellow-500 fill-yellow-500" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className={`text-sm font-bold ${textColor} truncate`}>{member.name}</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    member.status === "active" ? "bg-green-500/20 text-green-600 border border-green-500/30" :
                    member.status === "pending" ? "bg-yellow-500/20 text-yellow-600 border border-yellow-500/30" :
                    "bg-red-500/20 text-red-600 border border-red-500/30"
                  }`}>
                    {member.status === "active" && "活跃"}
                    {member.status === "pending" && "待审核"}
                    {member.status === "inactive" && "不活跃"}
                  </span>
                  <span className="px-2 py-0.5 bg-[#CCFF00]/10 border border-[#CCFF00]/20 rounded text-[10px] text-black font-bold">
                    Lv.{member.level}
                  </span>
                </div>
                <div className={`text-xs ${textMuted} flex items-center gap-2`}>
                  <MapPin className="w-3 h-3" />
                  {member.location}
                </div>
              </div>
              <button
                onClick={() => setShowActionMenu(showActionMenu === member.id ? null : member.id)}
                className="p-2 hover:bg-black/5 rounded-lg transition-all"
              >
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-2 mb-3">
              <div className={isDarkMode ? "bg-white/5 rounded-lg p-2" : "bg-gray-50 rounded-lg p-2"}>
                <div className="text-[10px] text-gray-500 mb-0.5">业绩</div>
                <div className={`text-sm font-black ${textColor}`}>¥{(member.totalSales / 1000).toFixed(0)}K</div>
              </div>
              <div className={isDarkMode ? "bg-white/5 rounded-lg p-2" : "bg-gray-50 rounded-lg p-2"}>
                <div className="text-[10px] text-gray-500 mb-0.5">团队</div>
                <div className={`text-sm font-black ${textColor}`}>{member.teamSize}人</div>
              </div>
              <div className={isDarkMode ? "bg-white/5 rounded-lg p-2" : "bg-gray-50 rounded-lg p-2"}>
                <div className="text-[10px] text-gray-500 mb-0.5">分佣</div>
                <div className="text-sm font-black text-[#CCFF00]">¥{(member.commission / 1000).toFixed(1)}K</div>
              </div>
              <div className={isDarkMode ? "bg-white/5 rounded-lg p-2" : "bg-gray-50 rounded-lg p-2"}>
                <div className="text-[10px] text-gray-500 mb-0.5">绩效</div>
                <div className="text-sm font-black text-green-500">{member.performance}%</div>
              </div>
            </div>

            {/* Contact Info */}
            <div className={`text-xs ${textMuted} space-y-1`}>
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3" />
                {member.phone}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-3 h-3" />
                加入于 {member.joinDate}
              </div>
            </div>

            {/* Action Menu */}
            {showActionMenu === member.id && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute right-4 top-16 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-10 min-w-[120px]"
              >
                <button
                  onClick={() => handleAction("edit", member.id)}
                  className="w-full px-4 py-2 text-left text-sm font-bold text-black hover:bg-gray-50 flex items-center gap-2"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  编辑
                </button>
                {member.status === "pending" && (
                  <button
                    onClick={() => handleAction("approve", member.id)}
                    className="w-full px-4 py-2 text-left text-sm font-bold text-green-600 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    批准
                  </button>
                )}
                {member.status === "active" ? (
                  <button
                    onClick={() => handleAction("disable", member.id)}
                    className="w-full px-4 py-2 text-left text-sm font-bold text-orange-600 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    禁用
                  </button>
                ) : member.status === "inactive" && (
                  <button
                    onClick={() => handleAction("enable", member.id)}
                    className="w-full px-4 py-2 text-left text-sm font-bold text-green-600 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Unlock className="w-3.5 h-3.5" />
                    启用
                  </button>
                )}
                <button
                  onClick={() => handleAction("delete", member.id)}
                  className="w-full px-4 py-2 text-left text-sm font-bold text-red-600 hover:bg-gray-50 flex items-center gap-2"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  移除
                </button>
              </motion.div>
            )}
          </motion.div>
        ))}

        {filteredMembers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <Users className="w-16 h-16 text-gray-300 mb-4" />
            <p className="text-gray-500 font-bold">暂无团队成员</p>
          </div>
        )}
      </div>
    </div>
  );
}
