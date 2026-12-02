import { useState } from "react";
import { ArrowLeft, Gift, TrendingUp, Users, Zap, DollarSign, Percent } from "lucide-react";
import { toast } from "sonner";

interface CommissionLevel {
  id: string;
  name: string;
  color: string;
  bgColor: string;
  textColor: string;
  directCommission: number; // 直推佣金比例
  indirectCommission: number; // 间推佣金比例
  teamCommission: number; // 团队业绩佣金比例
}

const G_COMMISSION_LEVELS: CommissionLevel[] = [
  {
    id: "G1",
    name: "平台总裁",
    color: "#CCFF00",
    bgColor: "bg-[#CCFF00]",
    textColor: "text-[#CCFF00]",
    directCommission: 10,
    indirectCommission: 5,
    teamCommission: 3,
  },
  {
    id: "G2",
    name: "选品总监",
    color: "#a855f7",
    bgColor: "bg-purple-500",
    textColor: "text-purple-600",
    directCommission: 8,
    indirectCommission: 4,
    teamCommission: 2.5,
  },
  {
    id: "G3",
    name: "供应商增长负责人",
    color: "#3b82f6",
    bgColor: "bg-blue-500",
    textColor: "text-blue-600",
    directCommission: 6,
    indirectCommission: 3,
    teamCommission: 2,
  },
  {
    id: "G4",
    name: "供应商推荐经理",
    color: "#f59e0b",
    bgColor: "bg-amber-500",
    textColor: "text-amber-600",
    directCommission: 4,
    indirectCommission: 2,
    teamCommission: 1.5,
  },
  {
    id: "G5",
    name: "供应商推荐专员",
    color: "#10b981",
    bgColor: "bg-emerald-500",
    textColor: "text-emerald-600",
    directCommission: 3,
    indirectCommission: 1.5,
    teamCommission: 1,
  },
];

const D_COMMISSION_LEVELS: CommissionLevel[] = [
  {
    id: "D1",
    name: "创始人",
    color: "#CCFF00",
    bgColor: "bg-[#CCFF00]",
    textColor: "text-[#CCFF00]",
    directCommission: 10,
    indirectCommission: 5,
    teamCommission: 3,
  },
  {
    id: "D2",
    name: "核心合伙人",
    color: "#a855f7",
    bgColor: "bg-purple-500",
    textColor: "text-purple-600",
    directCommission: 8,
    indirectCommission: 4,
    teamCommission: 2.5,
  },
  {
    id: "D3",
    name: "事业合伙人",
    color: "#3b82f6",
    bgColor: "bg-blue-500",
    textColor: "text-blue-600",
    directCommission: 6,
    indirectCommission: 3,
    teamCommission: 2,
  },
  {
    id: "D4",
    name: "分公司负责人",
    color: "#f59e0b",
    bgColor: "bg-amber-500",
    textColor: "text-amber-600",
    directCommission: 4,
    indirectCommission: 2,
    teamCommission: 1.5,
  },
  {
    id: "D5",
    name: "分公司合伙人",
    color: "#10b981",
    bgColor: "bg-emerald-500",
    textColor: "text-emerald-600",
    directCommission: 3,
    indirectCommission: 1.5,
    teamCommission: 1,
  },
];

export function MiniAgentCommissionConfig({
  onBack,
  mode = "profit",
}: {
  onBack: () => void;
  mode?: "profit" | "distribution";
}) {
  // 根据模式选择默认配置
  const DEFAULT_COMMISSION_LEVELS = mode === "distribution" ? D_COMMISSION_LEVELS : G_COMMISSION_LEVELS;
  const levelPrefix = mode === "distribution" ? "D" : "G";
  const isSupplierRecruiting = mode === "profit";
  const pageTitle = isSupplierRecruiting ? "G1-G5供应商推荐佣金配置" : "D1-D5渠道销售佣金配置";
  const pageSubtitle = isSupplierRecruiting ? "仅对供应商真实交易生效" : "D1-D5 渠道销售佣金体系设置";
  const commissionLabels = isSupplierRecruiting
    ? {
        direct: "订单采购佣金",
        indirect: "软件/服务佣金",
        team: "算力消费佣金",
      }
    : {
        direct: "直推佣金",
        indirect: "间推佣金",
        team: "团队佣金",
      };

  const [levels, setLevels] = useState<CommissionLevel[]>(DEFAULT_COMMISSION_LEVELS);
  const [hasChanges, setHasChanges] = useState(false);

  const updateCommission = (
    levelId: string,
    field: "directCommission" | "indirectCommission" | "teamCommission",
    value: number
  ) => {
    setLevels((prev) =>
      prev.map((level) =>
        level.id === levelId ? { ...level, [field]: value } : level
      )
    );
    setHasChanges(true);
  };

  const handleSave = () => {
    toast.success("佣金配置已保存");
    setHasChanges(false);
  };

  const handleReset = () => {
    setLevels(DEFAULT_COMMISSION_LEVELS);
    setHasChanges(false);
    toast.info("已重置为默认配置");
  };

  return (
    <div className="flex flex-col h-full bg-[#0A0A0A] text-white overflow-hidden">
      {/* Header */}
      <div className="bg-[#CCFF00] pt-14 pb-6 px-6 rounded-b-[32px] relative overflow-hidden shadow-[0_0_30px_rgba(204,255,0,0.3)] z-10 flex-shrink-0">
        <button
          onClick={onBack}
          className="absolute top-4 left-4 w-10 h-10 bg-black/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/20 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-black" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-black/10 backdrop-blur-sm rounded-2xl mb-3">
            <DollarSign className="w-8 h-8 text-black" />
          </div>
          <h1 className="text-2xl font-black text-black mb-1">
            {pageTitle}
          </h1>
          <p className="text-xs font-bold text-black/70">
            {pageSubtitle}
          </p>
        </div>

        {/* 快速统计 */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-black/10 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-[10px] font-bold text-black/60 mb-1">
              {commissionLabels.direct}
            </div>
            <div className="text-lg font-black text-black flex items-center justify-center gap-1">
              <Zap className="w-4 h-4" />
              3-10%
            </div>
          </div>
          <div className="bg-black/10 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-[10px] font-bold text-black/60 mb-1">
              {commissionLabels.indirect}
            </div>
            <div className="text-lg font-black text-black flex items-center justify-center gap-1">
              <Users className="w-4 h-4" />
              1.5-5%
            </div>
          </div>
          <div className="bg-black/10 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-[10px] font-bold text-black/60 mb-1">
              {commissionLabels.team}
            </div>
            <div className="text-lg font-black text-black flex items-center justify-center gap-1">
              <TrendingUp className="w-4 h-4" />
              1-3%
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {levels.map((level, index) => (
          <div
            key={level.id}
            className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700/50 overflow-hidden shadow-lg"
            style={{
              animation: `fadeInUp 0.4s ease-out ${index * 0.1}s both`,
            }}
          >
            {/* 等级标题 */}
            <div className={`${level.bgColor} px-4 py-3 flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <span className="text-xl font-black text-black">{level.id}</span>
                </div>
                <div>
                  <div className="text-sm font-black text-black">{level.name}</div>
                  <div className="text-[10px] font-bold text-black/70">
                    {level.id} Level Commission
                  </div>
                </div>
              </div>
              <Gift className="w-5 h-5 text-black/50" />
            </div>

            {/* 佣金配置项 */}
            <div className="p-4 space-y-3">
              {/* 直推佣金 */}
              <div className="bg-black/30 rounded-xl p-3 border border-gray-700/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Zap className={`w-4 h-4 ${level.textColor}`} />
                    <span className="text-xs font-bold text-gray-300">{commissionLabels.direct}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      value={level.directCommission}
                      onChange={(e) =>
                        updateCommission(
                          level.id,
                          "directCommission",
                          parseFloat(e.target.value) || 0
                        )
                      }
                      className="w-16 bg-gray-900/50 border border-gray-600 rounded-lg px-2 py-1 text-xs font-bold text-white text-center focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/50"
                    />
                    <Percent className="w-3 h-3 text-gray-500" />
                  </div>
                </div>
                <div className="text-[10px] text-gray-500">
                  {isSupplierRecruiting
                    ? "平台汇总订单向被推荐供应商采购，完成支付并过售后期后计佣"
                    : "直接邀请的下级渠道商销售订单佣金"}
                </div>
              </div>

              {/* 间推佣金 */}
              <div className="bg-black/30 rounded-xl p-3 border border-gray-700/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Users className={`w-4 h-4 ${level.textColor}`} />
                    <span className="text-xs font-bold text-gray-300">{commissionLabels.indirect}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      value={level.indirectCommission}
                      onChange={(e) =>
                        updateCommission(
                          level.id,
                          "indirectCommission",
                          parseFloat(e.target.value) || 0
                        )
                      }
                      className="w-16 bg-gray-900/50 border border-gray-600 rounded-lg px-2 py-1 text-xs font-bold text-white text-center focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/50"
                    />
                    <Percent className="w-3 h-3 text-gray-500" />
                  </div>
                </div>
                <div className="text-[10px] text-gray-500">
                  {isSupplierRecruiting
                    ? "被推荐供应商购买软件或服务，支付完成并满足交付条件后计佣"
                    : "间接邀请的下下级渠道商销售订单佣金"}
                </div>
              </div>

              {/* 团队业绩佣金 */}
              <div className="bg-black/30 rounded-xl p-3 border border-gray-700/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className={`w-4 h-4 ${level.textColor}`} />
                    <span className="text-xs font-bold text-gray-300">{commissionLabels.team}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      value={level.teamCommission}
                      onChange={(e) =>
                        updateCommission(
                          level.id,
                          "teamCommission",
                          parseFloat(e.target.value) || 0
                        )
                      }
                      className="w-16 bg-gray-900/50 border border-gray-600 rounded-lg px-2 py-1 text-xs font-bold text-white text-center focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/50"
                    />
                    <Percent className="w-3 h-3 text-gray-500" />
                  </div>
                </div>
                <div className="text-[10px] text-gray-500">
                  {isSupplierRecruiting
                    ? "被推荐供应商购买算力等服务，支付完成并满足交付条件后计佣"
                    : "整个团队销售业绩的额外奖励佣金"}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* 说明卡片 */}
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-500/30 p-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Gift className="w-4 h-4 text-blue-400" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-blue-300 mb-2">
                佣金计算说明
              </div>
              <ul className="text-[10px] text-gray-400 space-y-1">
                {isSupplierRecruiting ? (
                  <>
                    <li>• 每笔佣金必须引用已审核通过的供应商推荐关系</li>
                    <li>• 平台订单采购、软件/服务、算力消费分别适用对应比例</li>
                    <li>• 支付完成且售后或交付条件满足后，才进入待确认账单</li>
                    <li>• 每笔佣金校验订单利润，超过利润上限将被拦截</li>
                  </>
                ) : (
                  <>
                    <li>• <span className="text-[#CCFF00]">直推佣金</span>：下级渠道商销售订单，您获得的佣金比例</li>
                    <li>• <span className="text-purple-400">间推佣金</span>：下下级渠道商销售订单，您获得的佣金比例</li>
                    <li>• <span className="text-blue-400">团队佣金</span>：整个团队销售业绩的额外奖励比例</li>
                    <li>• 佣金按实际销售金额计算，自动结算到账户</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 p-6 bg-gray-900/50 backdrop-blur-sm border-t border-gray-800">
        <div className="flex gap-3">
          <button
            onClick={handleReset}
            className="flex-1 py-3 bg-gray-800 text-gray-300 rounded-xl text-sm font-bold hover:bg-gray-700 transition-all"
          >
            重置默认
          </button>
          <button
            onClick={handleSave}
            disabled={!hasChanges}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
              hasChanges
                ? "bg-[#CCFF00] text-black hover:bg-[#b8e600] shadow-[0_0_20px_rgba(204,255,0,0.3)]"
                : "bg-gray-800 text-gray-600 cursor-not-allowed"
            }`}
          >
            {hasChanges ? "保存配置" : "无修改"}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
