import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Layers,
  Package,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Store,
  Target,
  Truck,
  Users,
  Wallet,
} from "lucide-react";

interface MiniProductLineCenterProps {
  onNavigate: (page: string) => void;
}

const productLines = [
  {
    id: "beauty",
    name: "美妆护肤线",
    audience: "女性护肤 / 私域复购",
    demand: "复购、利润、品牌形象",
    forms: ["单品", "组合套装", "活动套装", "OEM套装"],
    supply: ["供应商供货", "一件代发+代收", "批采", "OEM"],
    channels: ["小程序", "视频号", "私域", "小红书"],
    levels: "D1-D5可经营，OEM需D3以上申请",
    status: "经营中",
    stats: [
      { label: "商品池", value: "128" },
      { label: "已上架", value: "46" },
      { label: "授权渠道商", value: "1,286" },
    ],
  },
  {
    id: "health",
    name: "跨境保健线",
    audience: "健康营养 / 高客单人群",
    demand: "资质合规、时效、复购",
    forms: ["单品", "会员包", "组合套餐"],
    supply: ["供应链平台", "海外直邮", "保税仓", "平台CPS"],
    channels: ["小程序", "京东", "抖音", "私域"],
    levels: "D2以上可卖，跨境资质需平台审核",
    status: "待补货",
    stats: [
      { label: "商品池", value: "72" },
      { label: "已上架", value: "24" },
      { label: "授权申请", value: "18" },
    ],
  },
  {
    id: "knowledge",
    name: "知识付费线",
    audience: "创业渠道商 / 会员成长",
    demand: "交付、授权、分润和复购",
    forms: ["课程包", "会员包", "虚拟权益"],
    supply: ["自营上架", "独家授权", "平台CPS"],
    channels: ["小程序", "社群", "私域", "视频号"],
    levels: "D1可推广，D3以上可配置团队包",
    status: "配置中",
    stats: [
      { label: "商品池", value: "36" },
      { label: "已上架", value: "15" },
      { label: "CPS订单", value: "420" },
    ],
  },
];

const flow = [
  { title: "产品线规划", desc: "人群、需求、形态、供货、渠道、等级权益", icon: Target },
  { title: "商品池建档", desc: "审核通过后进入供品中心，不直接销售", icon: Package },
  { title: "平台选品", desc: "按产品线筛选商品，决定经营组合", icon: ShoppingBag },
  { title: "上架配置", desc: "价格、佣金、代收、CPS链接、经销权限", icon: Settings },
  { title: "授权销售", desc: "渠道申请授权后选品、进货或推广", icon: ShieldCheck },
  { title: "履约结算", desc: "订单归因、履约切换、扣库存、分润提现", icon: Truck },
];

const quickActions = [
  { name: "商品审核", page: "product_audit", icon: CheckCircle2 },
  { name: "供品中心", page: "supply_center", icon: Package },
  { name: "选品上架", page: "platform_supply", icon: Store },
  { name: "渠道商授权", page: "profit_config", icon: Users },
  { name: "订单管理", page: "platform_order_management", icon: Truck },
  { name: "结算复盘", page: "financial_settlement", icon: Wallet },
];

export default function MiniProductLineCenter({ onNavigate }: MiniProductLineCenterProps) {
  const [activeLineId, setActiveLineId] = useState(productLines[0].id);
  const activeLine = productLines.find((line) => line.id === activeLineId) || productLines[0];

  return (
    <div className="min-h-full bg-[#F5F7F9] px-4 pb-6">
      <div className="pt-4 pb-3">
        <div className="rounded-[28px] bg-black text-white p-5 overflow-hidden relative">
          <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-[#CCFF00] blur-[60px] opacity-20" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[10px] font-black text-[#CCFF00] uppercase tracking-wider">Product Line Ops</p>
                <h2 className="text-xl font-black mt-1">产品线经营中心</h2>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
                <Layers className="w-5 h-5 text-[#CCFF00]" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
              <div>
                <p className="text-[10px] text-gray-500">产品线</p>
                <p className="text-lg font-black text-white">3</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">商品池</p>
                <p className="text-lg font-black text-white">236</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">待配置</p>
                <p className="text-lg font-black text-white">28</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3">
        {productLines.map((line) => (
          <button
            key={line.id}
            onClick={() => setActiveLineId(line.id)}
            className={`shrink-0 px-4 h-10 rounded-full text-[12px] font-black border transition-all ${
              activeLineId === line.id
                ? "bg-black text-[#CCFF00] border-black"
                : "bg-white text-gray-500 border-gray-100"
            }`}
          >
            {line.name}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm mb-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-base font-black text-black">{activeLine.name}</h3>
              <span className="px-2 py-0.5 rounded-full bg-[#CCFF00] text-black text-[9px] font-black">
                {activeLine.status}
              </span>
            </div>
            <p className="text-[11px] text-gray-500">{activeLine.audience}</p>
          </div>
          <button
            onClick={() => onNavigate("platform_supply")}
            className="w-9 h-9 rounded-xl bg-black text-[#CCFF00] flex items-center justify-center shrink-0"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {activeLine.stats.map((stat) => (
            <div key={stat.label} className="bg-[#F5F7F9] rounded-xl p-2">
              <p className="text-[9px] text-gray-500 font-bold">{stat.label}</p>
              <p className="text-sm font-black text-black mt-0.5">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2 text-[10px]">
          <InfoRow label="解决需求" value={activeLine.demand} />
          <InfoRow label="商品形态" value={activeLine.forms.join(" / ")} />
          <InfoRow label="供货合作" value={activeLine.supply.join(" / ")} />
          <InfoRow label="销售渠道" value={activeLine.channels.join(" / ")} />
          <InfoRow label="授权规则" value={activeLine.levels} />
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-sm font-black text-black flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            经营闭环
          </h3>
          <span className="text-[10px] font-bold text-gray-400">6个关键节点</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {flow.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
                <div className="flex items-start gap-2">
                  <div className="w-8 h-8 rounded-xl bg-black text-[#CCFF00] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-black text-gray-400">0{index + 1}</p>
                    <h4 className="text-[12px] font-black text-black leading-tight">{item.title}</h4>
                    <p className="text-[9px] text-gray-500 leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-sm font-black text-black">快捷处理</h3>
          <span className="text-[10px] font-bold text-gray-400">从产品线进入功能页</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.name}
                onClick={() => onNavigate(action.page)}
                className="bg-white rounded-2xl border border-gray-100 p-3 text-left shadow-sm active:scale-95 transition-transform"
              >
                <Icon className="w-4 h-4 text-black mb-2" />
                <span className="text-[11px] font-black text-black">{action.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <span className="w-14 shrink-0 text-gray-400 font-black">{label}</span>
      <span className="text-gray-800 font-bold leading-relaxed">{value}</span>
    </div>
  );
}
