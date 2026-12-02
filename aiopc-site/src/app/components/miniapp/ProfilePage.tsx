import { useState } from "react";
import {
  Bell,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  HelpCircle,
  Phone,
  Settings,
  Shield,
  Store,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";
import { toast } from "sonner";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ProfilePageProps {
  workspaceRole: "agent" | "supplier" | "platform";
  robotImage: string;
}

type MenuItem = {
  icon: typeof Store;
  label: string;
  desc?: string;
  value?: string;
  badge?: string;
};

export function ProfilePage({ workspaceRole, robotImage }: ProfilePageProps) {
  const [showFullPhone, setShowFullPhone] = useState(false);
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [showLevelRoadmap, setShowLevelRoadmap] = useState(false);

  const userData = {
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&h=240&q=80",
    wechatName: "赛博Boss_888",
    phone: "13812345678",
    phoneDisplay: "138****5678",
    inviteCode: "ABC888",
    levelName: "见习创客",
    realm: "觉醒境·初阶",
    totalEarnings: "¥128,500",
    pendingEarnings: "¥12,050",
    balance: "¥8,620",
    wCoin: 100,
    rankNumber: 1234,
    nextLevelProgress: 5,
  };

  const currentBossLevel = 1;
  const totalBossLevels = 18;
  const nextBossLevel = "Lv.2 觉醒新星";

  const levelRoadmap = [
    { level: 1, name: "见习创客", realm: "觉醒境·初阶", requirement: "完成新手任务", benefit: "基础身份徽章" },
    { level: 2, name: "觉醒新星", realm: "觉醒境·进阶", requirement: "2000 W-Coin", benefit: "成长档案" },
    { level: 3, name: "破冰行者", realm: "觉醒境·突破", requirement: "完成首批成交", benefit: "素材权限提升" },
    { level: 4, name: "探路先锋", realm: "破局境·开拓", requirement: "连续运营 7 天", benefit: "AI建议增强" },
    { level: 5, name: "商业新星", realm: "破局境·崛起", requirement: "收益达到目标", benefit: "高级数据视图" },
    { level: 6, name: "增长队长", realm: "破局境·组织", requirement: "团队协同达标", benefit: "团队工具扩展" },
    { level: 7, name: "流量舵手", realm: "增长境·引流", requirement: "线索增长达标", benefit: "渠道分析" },
    { level: 8, name: "成交专家", realm: "增长境·转化", requirement: "成交单量达标", benefit: "转化看板" },
    { level: 9, name: "组织领航", realm: "增长境·裂变", requirement: "邀请伙伴达标", benefit: "裂变工具" },
    { level: 10, name: "商业操盘手", realm: "操盘境·策略", requirement: "经营指数达标", benefit: "策略模板" },
    { level: 11, name: "生态指挥官", realm: "操盘境·协同", requirement: "协同任务达标", benefit: "协同权限" },
    { level: 12, name: "系统架构师", realm: "操盘境·系统", requirement: "流程配置达标", benefit: "系统能力卡" },
    { level: 13, name: "平台合伙人", realm: "平台境·共创", requirement: "生态贡献达标", benefit: "共创身份" },
    { level: 14, name: "生态调度官", realm: "平台境·调度", requirement: "调度效率达标", benefit: "调度工具" },
    { level: 15, name: "增长总设计师", realm: "平台境·增长", requirement: "增长方案达标", benefit: "增长实验室" },
    { level: 16, name: "商业主理人", realm: "主理境·统筹", requirement: "经营规模达标", benefit: "主理权限" },
    { level: 17, name: "生态主理人", realm: "主理境·生态", requirement: "生态影响达标", benefit: "生态席位" },
    { level: 18, name: "终局Boss", realm: "主理境·巅峰", requirement: "全维能力达标", benefit: "巅峰徽章" },
  ];

  const abilityItems =
    workspaceRole === "platform"
      ? [
          { label: "架构力", value: 18, max: 100 },
          { label: "判断力", value: 16, max: 100 },
          { label: "调度力", value: 12, max: 100 },
          { label: "风控力", value: 14, max: 100 },
        ]
      : workspaceRole === "supplier"
        ? [
            { label: "履约力", value: 20, max: 100 },
            { label: "供给力", value: 18, max: 100 },
            { label: "信任值", value: 15, max: 100 },
            { label: "协作力", value: 12, max: 100 },
          ]
        : [
            { label: "商业变现", value: 20, max: 100 },
            { label: "执行力", value: 18, max: 100 },
            { label: "组织力", value: 12, max: 100 },
            { label: "创造力", value: 10, max: 100 },
          ];

  const wealthScore = 68;
  const scoreItems = [
    { label: "财富力", value: wealthScore, max: 100 },
    ...abilityItems,
  ];

  const abilityRadarData = scoreItems.map((item) => ({
    subject: item.label,
    value: item.value,
    fullMark: item.max,
  }));

  const renderRadarTick = ({ payload, x, y, textAnchor }: any) => {
    const current = scoreItems.find((item) => item.label === payload.value);

    return (
      <g transform={`translate(${x},${y})`}>
        <text
          textAnchor={textAnchor}
          className="fill-white/60 text-[6px] font-black"
          dy={payload.value === "组织力" ? 10 : -1}
        >
          {payload.value}
        </text>
        <text
          textAnchor={textAnchor}
          className="fill-[#CCFF00] text-[8px] font-black"
          dy={payload.value === "组织力" ? 20 : 10}
        >
          {current?.value}
        </text>
      </g>
    );
  };

  const accountStats = [
    { label: "可用资产", value: userData.balance },
    { label: "累计收益", value: userData.totalEarnings },
    { label: "待结算", value: userData.pendingEarnings },
  ];

  const settingItems: MenuItem[] = [
    { icon: Bell, label: "消息通知", badge: "3" },
    { icon: Shield, label: "账号与安全" },
    { icon: Settings, label: "系统设置" },
    { icon: HelpCircle, label: "帮助反馈" },
  ];

  const handleCopyInvite = () => {
    navigator.clipboard.writeText(userData.inviteCode);
    toast.success("邀请码已复制");
  };

  const renderMenuRow = (item: MenuItem) => {
    const Icon = item.icon;

    return (
      <button
        key={item.label}
        onClick={() => setActiveItem(item)}
        className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3.5 text-left last:border-0 active:bg-gray-50"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F5F7F9] text-gray-950">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-black text-gray-950">{item.label}</span>
            {item.badge && (
              <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[9px] font-black leading-none text-white">
                {item.badge}
              </span>
            )}
          </div>
          {item.desc && <div className="mt-0.5 truncate text-[10px] font-bold text-gray-400">{item.desc}</div>}
        </div>
        {item.value && <span className="shrink-0 text-[11px] font-black text-gray-700">{item.value}</span>}
        <ChevronRight className="h-4 w-4 shrink-0 text-gray-300" />
      </button>
    );
  };

  return (
    <div className="relative flex-1 overflow-y-auto bg-[#F5F7F9] px-4 pb-40 pt-4">
      <section className="rounded-[26px] bg-black p-3 text-white shadow-[0_18px_36px_rgba(15,23,42,0.18)]">
        <div className="flex items-start gap-2.5">
          <div className="h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full border-2 border-[#CCFF00] bg-white">
            <ImageWithFallback src={userData.avatar} className="h-full w-full object-cover" alt="User Avatar" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex min-w-0 items-center gap-2">
              <h2 className="truncate text-[16px] font-black leading-none">{userData.wechatName}</h2>
              <span className="shrink-0 rounded-full bg-[#CCFF00] px-2 py-0.5 text-[9px] font-black text-black">
                Lv.{currentBossLevel} {userData.levelName}
              </span>
            </div>
            <button
              onClick={() => setShowFullPhone(!showFullPhone)}
              className="mt-1 flex items-center gap-1.5 text-[10px] font-bold text-white/60"
            >
              <Phone className="h-3 w-3" />
              <span className="font-mono">{showFullPhone ? userData.phone : userData.phoneDisplay}</span>
              {showFullPhone ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            </button>
            <div className="mt-1 flex items-center gap-1.5 text-[10px] font-bold text-white/60">
              <span className="text-white/35">邀请码</span>
              <span className="font-mono tracking-[0.04em] text-[#CCFF00]">{userData.inviteCode}</span>
              <button
                onClick={handleCopyInvite}
                className="ml-1 flex h-5 w-5 items-center justify-center rounded-md bg-white/10 text-[#CCFF00]"
                aria-label="复制邀请码"
              >
                <Copy className="h-3 w-3" />
              </button>
            </div>
          </div>

          <button
            onClick={() => setShowLevelRoadmap(true)}
            className="shrink-0 rounded-2xl bg-white/10 px-2.5 py-1.5 text-right active:scale-[0.98]"
          >
            <div className="font-mono text-[10px] font-black leading-none text-[#CCFF00]">{userData.wCoin}/2000</div>
            <div className="mt-0.5 text-[8px] font-black leading-none text-white/40">规则</div>
          </button>
        </div>

        <div className="mt-2 grid grid-cols-[1fr_104px] gap-2">
          <div className="rounded-2xl bg-white/8 p-2">
            <div className="mb-1 flex items-center justify-between">
              <h3 className="text-[11px] font-black text-white/75">能力指数</h3>
              <span className="text-[9px] font-black text-white/35">含财富力</span>
            </div>
            <button
              onClick={() =>
                setActiveItem({
                  icon: TrendingUp,
                  label: "能力雷达",
                  desc: "能力雷达包含财富力和当前身份能力，具体任务仍在任务专区处理。",
                  value: `${scoreItems.reduce((sum, item) => sum + item.value, 0)}/${scoreItems.length * 100}`,
                })
              }
              className="relative h-[98px] w-full overflow-hidden rounded-xl bg-black/20 p-1 active:scale-[0.99]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  data={abilityRadarData}
                  outerRadius={28}
                  margin={{ top: 14, right: 22, bottom: 14, left: 22 }}
                >
                  <PolarGrid gridType="polygon" stroke="rgba(255,255,255,0.16)" radialLines />
                  <PolarAngleAxis dataKey="subject" tick={renderRadarTick} />
                  <Radar
                    dataKey="value"
                    stroke="#CCFF00"
                    fill="#CCFF00"
                    fillOpacity={0.32}
                    strokeWidth={2}
                    isAnimationActive={false}
                  />
                </RadarChart>
              </ResponsiveContainer>
              <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/60 px-2 py-0.5 text-[8px] font-black text-[#CCFF00]">
                能力
              </span>
            </button>
          </div>

          <div className="grid grid-rows-3 gap-1.5">
            {accountStats.map((item) => (
              <button
                key={item.label}
                onClick={() => setActiveItem({ icon: Wallet, label: item.label, desc: "资产、积分与收益参数概览", value: item.value })}
                className="rounded-xl bg-white/8 px-2.5 py-1.5 text-left"
              >
                <div className="text-[8px] font-black text-white/35">{item.label}</div>
                <div className="mt-0.5 truncate font-mono text-[11px] font-black leading-none text-white">{item.value}</div>
              </button>
            ))}
          </div>
        </div>

      </section>

      <section className="mt-3 overflow-hidden rounded-[24px] bg-white shadow-sm">
        {settingItems.map(renderMenuRow)}
      </section>

      {activeItem && (
        <div className="absolute inset-0 z-50 flex items-end bg-black/45" onClick={() => setActiveItem(null)}>
          <div
            className="w-full rounded-t-[28px] bg-white px-4 pb-5 pt-4 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black text-[#CCFF00]">
                <activeItem.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[18px] font-black text-gray-950">{activeItem.label}</h3>
                <p className="mt-1 text-[11px] font-bold leading-4 text-gray-400">
                  {activeItem.desc || "进入后可查看和管理相关配置。"}
                </p>
              </div>
              <button onClick={() => setActiveItem(null)} className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-100 text-gray-500">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "当前状态", value: activeItem.value || "正常" },
                { label: "待处理", value: activeItem.badge || "0" },
                { label: "更新时间", value: "今日" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-[#F7F9FB] p-3 text-center">
                  <div className="text-[9px] font-black text-gray-400">{item.label}</div>
                  <div className="mt-1 truncate text-[13px] font-black text-gray-950">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button onClick={() => setActiveItem(null)} className="h-12 rounded-2xl bg-gray-100 text-[13px] font-black text-gray-600">
                稍后处理
              </button>
              <button
                onClick={() => {
                  toast.success(`已进入${activeItem.label}`);
                  setActiveItem(null);
                }}
                className="h-12 rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
              >
                进入管理
              </button>
            </div>
          </div>
        </div>
      )}

      {showLevelRoadmap && (
        <div className="absolute inset-0 z-50 flex items-end bg-black/45" onClick={() => setShowLevelRoadmap(false)}>
          <div
            className="max-h-[76%] w-full overflow-y-auto rounded-t-[28px] bg-white px-4 pb-5 pt-4 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black text-[#CCFF00]">
                <span className="text-[15px] font-black">{currentBossLevel}/{totalBossLevels}</span>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[18px] font-black text-gray-950">Boss 18级成长路线</h3>
                <p className="mt-1 text-[11px] font-bold leading-4 text-gray-400">
                  每一级由 W-Coin、能力指数、业务行为共同决定。
                </p>
              </div>
              <button onClick={() => setShowLevelRoadmap(false)} className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-100 text-gray-500">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden">
              {levelRoadmap.map((item) => {
                const isCurrent = item.level === currentBossLevel;

                return (
                  <div
                    key={item.level}
                    className={`min-w-[210px] rounded-[22px] border p-4 ${
                      isCurrent ? "border-[#CCFF00] bg-black text-white" : "border-gray-100 bg-[#F8FAFC] text-gray-950"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`rounded-2xl px-3 py-2 text-[18px] font-black ${isCurrent ? "bg-[#CCFF00] text-black" : "bg-white text-gray-900"}`}>
                        Lv.{item.level}
                      </div>
                      {isCurrent && <span className="rounded-full bg-[#CCFF00]/15 px-2 py-1 text-[9px] font-black text-[#CCFF00]">当前</span>}
                    </div>
                    <div className="mt-4 text-[15px] font-black">{item.name}</div>
                    <div className={`mt-1 text-[10px] font-bold ${isCurrent ? "text-white/50" : "text-gray-400"}`}>{item.realm}</div>
                    <div className={`mt-4 rounded-2xl p-3 ${isCurrent ? "bg-white/8" : "bg-white"}`}>
                      <div className={`text-[9px] font-black ${isCurrent ? "text-white/40" : "text-gray-400"}`}>晋级要求</div>
                      <div className="mt-1 text-[12px] font-black">{item.requirement}</div>
                    </div>
                    <div className={`mt-2 rounded-2xl p-3 ${isCurrent ? "bg-[#CCFF00]/10" : "bg-[#F7FFE8]"}`}>
                      <div className={`text-[9px] font-black ${isCurrent ? "text-[#CCFF00]/70" : "text-[#6D8A00]"}`}>等级权益</div>
                      <div className={`mt-1 text-[12px] font-black ${isCurrent ? "text-[#CCFF00]" : "text-[#4D6400]"}`}>{item.benefit}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={() => setShowLevelRoadmap(false)} className="mt-4 h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">
              我知道了
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
