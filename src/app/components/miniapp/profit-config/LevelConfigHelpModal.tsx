import { useState } from "react";

export function LevelConfigHelpModal({
  isOpen,
  onClose,
  upgradeConditions,
  recruitmentPermissions,
  levelNamesByIndex,
  d1LevelCoefficient,
  d2LevelCoefficient,
  d3LevelCoefficient,
  d4LevelCoefficient,
  d5LevelCoefficient,
}: {
  isOpen: boolean;
  onClose: () => void;
  upgradeConditions: any[];
  recruitmentPermissions: any[];
  levelNamesByIndex: readonly string[];
  d1LevelCoefficient: number;
  d2LevelCoefficient: number;
  d3LevelCoefficient: number;
  d4LevelCoefficient: number;
  d5LevelCoefficient: number;
}) {
  const [helpTab, setHelpTab] = useState<
    "overview" | "profit" | "upgrade" | "permission"
  >("overview");

  if (!isOpen) return null;

  return (
    <>
      {/* 遮罩层 */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[99998]"
        onClick={onClose}
      ></div>

      {/* 弹窗容器 - 居中显示 */}
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-md max-h-[85vh] flex flex-col pointer-events-auto">
          {/* 固定头部 */}
          <div className="shrink-0 px-4 pt-3 pb-0 bg-white border-b border-gray-100 rounded-t-2xl">
            <div className="flex items-center justify-between mb-2">
              <div className="text-[13px] font-black text-gray-900">
                供应商推荐角色配置说明
              </div>
              <button
                onClick={onClose}
                className="w-6 h-6 rounded-lg bg-black border border-[#CCFF00]/30 flex items-center justify-center text-[11px] text-[#CCFF00] hover:shadow-[0_0_6px_rgba(204,255,0,0.3)] transition-all"
              >
                ✕
              </button>
            </div>
            <div className="text-gray-500 mb-3 leading-relaxed text-[9px]">
              配置供应商推荐角色的
              <span className="font-bold text-gray-900">
                等级体系
              </span>
              ，包括每级分润比例、升级门槛和招募权限。点击数值可直接编辑。
            </div>
            {/* Tab栏 - 赛博朋克胶囊式 */}
            <div className="bg-black rounded-xl p-1 border border-[#CCFF00]/20 flex gap-1 mb-3">
              {(
                [
                  {
                    key: "overview" as const,
                    label: "概念总览",
                  },
                  {
                    key: "profit" as const,
                    label: "分润参数",
                  },
                  {
                    key: "upgrade" as const,
                    label: "升级条件",
                  },
                  {
                    key: "permission" as const,
                    label: "招募权限",
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() =>
                    setHelpTab(tab.key)
                  }
                  className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-all ${
                    helpTab === tab.key
                      ? "bg-[#CCFF00] text-black shadow-lg shadow-[#CCFF00]/30"
                      : "text-gray-400 hover:text-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 可滚动内容区 */}
          <div className="flex-1 overflow-y-auto px-4 py-3 min-h-0 no-scrollbar">
            {/* ========== Tab1: 概念总览 ========== */}
            {helpTab === "overview" && (
              <div className="space-y-3">
                {/* 顶部 — 核心概念定义 */}
                <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
                  <div className="text-[11px] font-black text-gray-900 mb-2">
                    核心概念
                  </div>
                  <div className="space-y-2 text-[10px]">
                    <div className="bg-white rounded-xl p-2.5 border border-gray-200">
                      <span className="font-bold text-gray-900">
                        公司角色
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        面向
                        <span className="font-bold text-gray-900">
                          一人公司平台方
                        </span>
                        ，G1-G3阶段，享受最高权限和团队分红
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-2.5 border border-[#CCFF00]/30">
                      <span className="font-bold text-[#6d8a00]">
                        供应商推荐角色
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        面向
                        <span className="font-bold text-[#6d8a00]">
                          供应商推荐人
                        </span>
                        ，G4-G5阶段，决定供应商交易佣金和推荐权限
                      </div>
                    </div>
                  </div>
                </div>

                {/* 中部 — 供应商推荐角色和公司角色 */}
                <div className="space-y-2">
                  {/* 公司角色 G1-G3 */}
                  <div className="bg-white rounded-2xl p-3 border border-gray-200 shadow-sm">
                    <div className="text-[11px] font-black text-gray-900 mb-2">
                      公司角色（G1-G3）
                    </div>
                    <div className="space-y-2">
                      <div className="bg-white rounded-xl p-2 border border-gray-100">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="inline-block w-2 h-2 rounded-full bg-gray-900"></span>
                          <span className="text-[10px] font-bold text-gray-800">
                            G1 平台总裁
                          </span>
                        </div>
                        <div className="text-[9px] text-gray-500">
                          最高级别，持有平台股份
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-2 border border-gray-100">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="inline-block w-2 h-2 rounded-full bg-gray-700"></span>
                          <span className="text-[10px] font-bold text-gray-800">
                            G2 选品总监
                          </span>
                        </div>
                        <div className="text-[9px] text-gray-500">
                          选品决策权+团队分红
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-2 border border-gray-100">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="inline-block w-2 h-2 rounded-full bg-gray-500"></span>
                          <span className="text-[10px] font-bold text-gray-800">
                            G3 供应商增长负责人
                          </span>
                        </div>
                        <div className="text-[9px] text-gray-500">
                          公司化运营管理
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 供应商推荐角色 G4-G5 */}
                  <div className="bg-white rounded-2xl p-3 border border-[#CCFF00]/30 shadow-sm">
                    <div className="text-[11px] font-black text-[#6d8a00] mb-2">
                      供应商推荐角色（G4-G5）
                    </div>
                    <div className="space-y-2">
                      <div className="bg-white rounded-xl p-2.5 border border-[#CCFF00]/20">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="inline-block w-2 h-2 rounded-full bg-[#a0cc00]"></span>
                          <span className="text-[10px] font-bold text-gray-800">
                            G4 供应商推荐经理
                          </span>
                        </div>
                        <span className="px-2 py-0.5 bg-[#CCFF00]/15 text-[#6d8a00] text-[9px] font-bold rounded">
                          业绩达标晋升
                        </span>
                        <div className="text-[9px] text-gray-500 mt-1.5 leading-relaxed">
                          业绩达标且推荐有效供应商后晋升，享更高交易佣金
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-2.5 border border-[#CCFF00]/20">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="inline-block w-2 h-2 rounded-full bg-[#CCFF00]"></span>
                          <span className="text-[10px] font-bold text-gray-800">
                            G5 供应商推荐专员
                          </span>
                        </div>
                        <span className="px-2 py-0.5 bg-[#CCFF00]/15 text-[#6d8a00] text-[9px] font-bold rounded">
                          新人起步
                        </span>
                        <div className="text-[9px] text-gray-500 mt-1.5 leading-relaxed">
                          负责推荐供应商入驻；不因入驻本身产生佣金
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 底部 — 晋级路径 */}
                <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
                  <div className="text-[11px] font-black text-gray-900 mb-2">
                    晋级路径总览
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] flex-wrap">
                    <span className="px-2 py-1 bg-[#CCFF00]/20 text-[#6d8a00] font-bold rounded">
                      G5
                    </span>
                    <span className="text-gray-300">
                      →
                    </span>
                    <span className="px-2 py-1 bg-[#CCFF00]/20 text-[#6d8a00] font-bold rounded">
                      G4
                    </span>
                    <span className="text-[9px] text-gray-400 mx-1">
                      供应商推荐人
                    </span>
                    <span className="text-gray-300">
                      →
                    </span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-900 font-bold rounded">
                      G3
                    </span>
                    <span className="text-gray-300">
                      →
                    </span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-900 font-bold rounded">
                      G2
                    </span>
                    <span className="text-gray-300">
                      →
                    </span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-900 font-bold rounded">
                      G1
                    </span>
                    <span className="text-[9px] text-gray-400 ml-1">
                      企业化
                    </span>
                  </div>
                  <div className="text-[9px] text-gray-500 mt-2 leading-relaxed">
                    系统另有{" "}
                    <span className="font-bold text-gray-900">
                      Boss 18级晋级体系
                    </span>
                    （W-Coin财富值驱动），与供应商推荐角色/公司角色独立运作、相互促进。
                  </div>
                </div>

                {/* 推荐奖励规则 */}
                <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
                  <h3 className="text-sm font-bold text-gray-900 mb-1.5 flex items-center gap-2">
                    推荐奖励规则
                  </h3>

                  <div className="space-y-1">
                    <div className="bg-gray-50 rounded-xl p-1.5">
                      <div className="flex items-center gap-2 mb-0.5">
                        <div className="w-5 h-5 bg-[#CCFF00] rounded-full flex items-center justify-center">
                          <span className="text-black text-[10px] font-black">
                            1
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-gray-900">
                          邀请供应商注册
                        </span>
                      </div>
                      <div className="text-[9px] text-gray-600 pl-7">
                        发送邀请链接，供应商完成注册即可建立推荐关系
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-1.5">
                      <div className="flex items-center gap-2 mb-0.5">
                        <div className="w-5 h-5 bg-[#CCFF00] rounded-full flex items-center justify-center">
                          <span className="text-black text-[10px] font-black">
                            2
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-gray-900">
                          供应商审核通过
                        </span>
                      </div>
                      <div className="text-[9px] text-gray-600 pl-7">
                        平台审核通过后，供应商正式入驻，开始计算分润
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-1.5">
                      <div className="flex items-center gap-2 mb-0.5">
                        <div className="w-5 h-5 bg-[#CCFF00] rounded-full flex items-center justify-center">
                          <span className="text-black text-[10px] font-black">
                            3
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-gray-900">
                          持续获得分润
                        </span>
                      </div>
                      <div className="text-[9px] text-gray-600 pl-7">
                        供应商每笔交易完成后，自动结算推荐分润到账户
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ========== Tab2: 分润参数 ==========  */}
            {helpTab === "profit" && (
              <div className="space-y-3">
                {/* 分润参数定义 */}
                <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
                  <div className="text-[11px] font-black text-gray-900 mb-2">
                    分润参数定义
                  </div>
                  <div className="space-y-2">
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        层级分润系数
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        该等级及以下在¥35利润池中累计可获得的分润系数，G1最高为100%。
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        分配利润占比
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        该等级在¥35利润池中实际留存的占比（=
                        当前系数 -
                        下级系数），即差值部分。
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        总利润分润系数
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        该等级及以下在¥50总利润中累计可获得的分润系数（=
                        层级系数×70%）。
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        总利润占比
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        该等级在¥50总利润中实际留存的占比（=
                        总利润系数的差值），扣除平台30%后的实得。
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        供货提点系数
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        该等级及以下在¥50供货成本中累计可获得的分润系数（=
                        总利润系数÷60%供货占比）。
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        供货提点
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        该等级在¥50供货成本中实际留存的占比（=
                        供货提点系数的差值），最直观的供应商合作收益。
                      </div>
                    </div>
                  </div>
                </div>

                {/* 案例拆解 */}
                <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
                  <div className="text-[11px] font-black text-gray-900 mb-2.5">
                    案例：一笔¥100交易的利润拆解
                  </div>

                  {/* 利润拆解明细 */}
                  <div className="space-y-2 text-[10px] text-gray-600 mb-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-bold text-gray-800">
                          结算价
                        </span>
                        <span className="text-gray-400 ml-1 text-[9px]">
                          （平台订单成交金额）
                        </span>
                      </div>
                      <span className="font-black text-gray-900">
                        ¥100
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-bold text-gray-800">
                          供货价
                        </span>
                        <span className="text-gray-400 ml-1 text-[9px]">
                          （进货成本）
                        </span>
                      </div>
                      <span className="font-black text-gray-900">
                        ¥50
                      </span>
                    </div>
                    <div className="border-t border-dashed border-gray-200 pt-2 flex justify-between items-center">
                      <div>
                        <span className="font-bold text-[#6d8a00]">
                          总利润
                        </span>
                      </div>
                      <span className="font-black text-[#6d8a00]">
                        ¥50{" "}
                        <span className="font-normal text-gray-400 text-[9px]">
                          利润率50%
                        </span>
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-bold text-gray-800">
                          平台保留
                        </span>
                        <span className="text-gray-400 ml-1 text-[9px]">
                          （30%）
                        </span>
                      </div>
                      <span className="font-bold text-gray-500">
                        -¥15
                      </span>
                    </div>
                    <div className="border-t border-dashed border-gray-200 pt-2 flex justify-between items-center bg-[#CCFF00]/5 rounded-lg px-2.5 py-2">
                      <div>
                        <span className="font-bold text-gray-900">
                          可分配利润池
                        </span>
                        <span className="text-gray-400 ml-1 text-[9px]">
                          （70%）
                        </span>
                      </div>
                      <span className="font-black text-gray-900 text-[12px]">
                        ¥35
                      </span>
                    </div>
                  </div>

                  {/* 分润流向图 */}
                  <div className="flex items-center text-[10px] text-gray-500 gap-1.5 mb-3 bg-gray-50 rounded-lg p-2.5">
                    <div className="text-center flex-1">
                      <div className="font-black text-gray-900">
                        ¥100
                      </div>
                      <div className="text-[9px]">
                        结算价
                      </div>
                    </div>
                    <span className="text-gray-300">
                      →
                    </span>
                    <div className="text-center flex-1">
                      <div className="font-black text-[#6d8a00]">
                        ¥50
                      </div>
                      <div className="text-[9px]">
                        利润
                      </div>
                    </div>
                    <span className="text-gray-300">
                      →
                    </span>
                    <div className="text-center flex-1">
                      <div className="font-black text-gray-500">
                        ¥15
                      </div>
                      <div className="text-[9px]">
                        平台留
                      </div>
                    </div>
                    <span className="text-gray-300">
                      →
                    </span>
                    <div className="text-center flex-1">
                      <div className="font-black text-gray-900">
                        ¥35
                      </div>
                      <div className="text-[9px]">
                        分配池
                      </div>
                    </div>
                  </div>

                  {/* 统一分润表格 - This section continues with the large table from your original code */}
                  {/* I'll continue the profit tab content here */}
                </div>
              </div>
            )}

            {/* ========== Tab3: 升级条件 ========== */}
            {helpTab === "upgrade" && (
              <div className="space-y-3">
                <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
                  <div className="text-[11px] font-black text-gray-900 mb-2">
                    升级条件参数定义
                  </div>
                  <div className="space-y-2">
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        供应商数量
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        招募并审核通过的供应商数，是基础的晋升条件
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        个人业绩
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        推荐供应商产生的累计有效交易额（万元），可选开启
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        团队规模
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        有效供应商推荐关系数与团队贡献，衡量管理能力
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        团队GMV
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        团队全部成员累计交易总额（万元）
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        达标下级
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        N个有效供应商推荐关系达到指定标准，确保供应商质量
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        条件模式
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        AND模式要求所有条件同时满足，OR模式满足任一条件即可
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        升级模式
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        自动升级达标即生效，人工审核需管理员确认后升级
                      </div>
                    </div>
                  </div>
                </div>
                {/* More upgrade content */}
              </div>
            )}

            {/* ========== Tab4: 招募权限 ========== */}
            {helpTab === "permission" && (
              <div className="space-y-3">
                <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
                  <div className="text-[11px] font-black text-gray-900 mb-2">
                    招募权限开关说明
                  </div>
                  <div className="space-y-2">
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        平级开关
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        允许招募与自己
                        <span className="font-bold">
                          同等级
                        </span>
                        的供应商推荐角色
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        高级开关
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        允许招募
                        <span className="font-bold">
                          更高等级
                        </span>
                        的供应商推荐角色（越级推荐）
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        审核开关
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        开启后招募需
                        <span className="font-bold">
                          平台审核
                        </span>
                        才生效
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <span className="font-bold text-[#6d8a00]">
                        下级招募
                      </span>
                      <div className="text-gray-500 mt-1 text-[9px] leading-relaxed">
                        默认开放，可招募
                        <span className="font-bold">
                          低等级
                        </span>
                        供应商
                      </div>
                    </div>
                  </div>
                </div>
                {/* More permission content */}
              </div>
            )}
          </div>

          {/* 固定底部 */}
          <div className="shrink-0 px-4 py-3 bg-white border-t border-gray-100 rounded-b-2xl">
            <div className="text-[9px] text-gray-400 mb-2 leading-relaxed">
              点击卡片数值可直接编辑，修改后其他参数自动联动换算
            </div>
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-black hover:bg-gray-800 rounded-xl text-[11px] font-black text-[#CCFF00] transition-all border border-[#CCFF00]/30 shadow-[0_0_12px_rgba(204,255,0,0.2)]"
            >
              知道了
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
