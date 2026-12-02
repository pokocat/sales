import { motion, AnimatePresence } from "motion/react";
import { X, Lock, CheckCircle2, AlertCircle, Upload, Clock, Phone, MessageCircle, UserRound, QrCode, Headphones, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from 'sonner';
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { DISTRIBUTION_LEVELS } from "./config/levelConfig";
import { channelConfig, projectMarketData } from "./projectData";

interface AuthApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    supplier: string;
    authStatus?: string;
    authProject?: string;
    projectName?: string;
	    projectId?: string;
	    authRequestedLevel?: string;
	    authCurrentRole?: string;
	    authCurrentStep?: string;
	    authRequirements?: {
      depositAmount?: number;
      minOrderQty?: number;
      qualifications?: string[];
    };
  };
  projectContext?: {
    mode: "single" | "multi";
    currentProjectId?: string | null;
    currentProjectName?: string;
    availableProjectsCount?: number;
    inviterLevel?: string;
    applicantBossLevel?: number;
  };
  userRole?: "platform" | "agent";
  onConfirm: (productId: string, application: {
    reason: string;
    expectedMonthlyVolume: number;
    channels: string[];
    businessLicense?: string;
    requestedLevel?: string;
    applicantName?: string;
    applicantPhone?: string;
    businessArea?: string;
  }) => void;
}

export function AuthApplyModal({ isOpen, onClose, product, projectContext, userRole = "agent", onConfirm }: AuthApplyModalProps) {
  const [reason, setReason] = useState("");
  const [expectedVolume, setExpectedVolume] = useState(50000);
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [hasLicense, setHasLicense] = useState(false);
  const [requestedLevel, setRequestedLevel] = useState("D5");
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [businessArea, setBusinessArea] = useState("");
  const [showWecomJump, setShowWecomJump] = useState(false);
  const [activeTab, setActiveTab] = useState<"intro" | "apply">("intro");
  const [selectedProjectId, setSelectedProjectId] = useState(
    projectContext?.currentProjectId || product.projectId || ""
  );

  const authRequirements = product.authRequirements || {};
  const isApplying = product.authStatus === "applying";
  const baseProjectName = product.authProject || product.projectName || projectContext?.currentProjectName || "项目授权待确认";
  const isMultiProject = projectContext?.mode === "multi";

  const projectInfo = projectMarketData.find(project =>
    project.id === selectedProjectId ||
    project.name === baseProjectName ||
    project.name === product.authProject ||
    project.name === product.projectName
  );
  const projectName = projectInfo?.name || baseProjectName;
  const availableProjectOptions = projectMarketData.filter(project => project.id);
  const inviterLevel = projectContext?.inviterLevel || "D2";
  const applicantBossLevel = projectContext?.applicantBossLevel ?? 3;
  const levelOrder: Record<string, number> = { D1: 1, D2: 2, D3: 3, D4: 4, D5: 5 };
  const configuredLevelCount = Math.min(Math.max(projectInfo?.agentLevels?.length || 5, 1), 5);
  const configuredLevels = DISTRIBUTION_LEVELS.slice(5 - configuredLevelCount);
  const meetsBossLevel = !projectInfo || applicantBossLevel >= projectInfo.minLevel;
  const availableLevels = configuredLevels.filter(level =>
    meetsBossLevel && levelOrder[level.id] > levelOrder[inviterLevel]
  );
  const visibleLevels = availableLevels.length > 0 ? availableLevels : configuredLevels.slice(-1);
  const selectedLevel = visibleLevels.find(level => level.id === requestedLevel) || visibleLevels[0] || DISTRIBUTION_LEVELS[DISTRIBUTION_LEVELS.length - 1];
  const hiddenLevelCount = Math.max(configuredLevels.length - visibleLevels.length, 0);
  const levelLimitedReason = !meetsBossLevel
    ? `当前 Boss Lv${applicantBossLevel}，项目要求 Boss Lv${projectInfo?.minLevel || 1}`
    : hiddenLevelCount > 0
      ? `邀请人 ${inviterLevel} 仅开放其下级渠道层级`
      : "";

  // 渠道申请资源类型
  const channels = [
    { id: "private_domain", name: "私域社群", icon: "私" },
    { id: "content", name: "内容矩阵", icon: "内" },
    { id: "offline_store", name: "门店资源", icon: "店" },
    { id: "team", name: "团队招募", icon: "团" },
    { id: "enterprise", name: "企业客户", icon: "企" },
    { id: "local_area", name: "本地区域", icon: "区" },
  ];
  const progressRequestedLevel = product.authRequestedLevel || selectedLevel.id;
  const progressRequestedLevelName = DISTRIBUTION_LEVELS.find(level => level.id === progressRequestedLevel)?.name || selectedLevel.name;
  const progressSteps = [
    { id: "submit", title: "申请已提交", role: "申请人", status: "done", time: "06-10 14:20" },
    { id: "invite_review", title: "邀请人初审", role: `${inviterLevel} 邀请人`, status: "done", time: "06-10 16:35" },
    { id: "project_review", title: "项目方审核", role: product.authCurrentRole || "项目运营负责人", status: "current", time: "进行中" },
    { id: "platform_review", title: "平台复核", role: "平台风控/运营", status: "pending", time: "待处理" },
    { id: "activate", title: "开通经销权益", role: `${progressRequestedLevel} ${progressRequestedLevelName}`, status: "pending", time: "待开通" },
  ];
  const currentProgressIndex = progressSteps.findIndex(step => step.status === "current");
  const progressPercent = Math.max(8, ((currentProgressIndex + 1) / progressSteps.length) * 100);
  const reviewerContact = {
    name: "林若溪",
    identity: `${projectName} 项目运营负责人`,
    wechat: "project_lrx_2026",
    phone: "138-1266-8809",
    note: `负责 ${progressRequestedLevel} ${progressRequestedLevelName} 层级审核`,
  };
  const officialContact = {
    name: "平台官方客服",
    identity: "企业微信客服",
    serviceId: "OPC-Service",
    phone: "400-880-1024",
    note: "处理进度催办、资料补充和账号异常",
  };
  const wecomAddUrl = "weixin://dl/business/?t=OPCService";

  const copyContact = (value: string, label: string) => {
    try {
      navigator.clipboard?.writeText(value);
    } catch {
      // Clipboard may be blocked in preview; toast still gives user feedback.
    }
    toast.success(`${label}已复制`);
  };

  const handleAddWecom = () => {
    setShowWecomJump(true);
    toast.success("正在唤起企业微信客服");
  };

  const toggleChannel = (channelId: string) => {
    setSelectedChannels(prev => {
      if (prev.includes(channelId)) {
        return prev.filter(id => id !== channelId);
      }
      return [...prev, channelId];
    });
  };

  const handleConfirm = () => {
    if (isApplying) {
      onClose();
      return;
    }

    if (activeTab === "intro") {
      setActiveTab("apply");
      return;
    }

    if (!applicantName.trim() || !applicantPhone.trim()) {
      toast.error("请填写申请人和联系方式");
      return;
    }

    if (!availableLevels.some(level => level.id === selectedLevel.id)) {
      toast.error(levelLimitedReason || "当前暂无可申请层级");
      return;
    }

    if (!businessArea.trim()) {
      toast.error("请填写经营区域");
      return;
    }

    if (!reason.trim()) {
      toast.error("请填写渠道申请说明");
      return;
    }

    if (selectedChannels.length === 0) {
      toast.error("请至少选择一类经营资源");
      return;
    }

    if ((selectedLevel.role === "company" || authRequirements.qualifications?.includes("营业执照")) && !hasLicense) {
      toast.error(`${selectedLevel.id} ${selectedLevel.name} 需要上传企业/资质证明`);
      return;
    }

    onConfirm(product.id, {
      reason,
      expectedMonthlyVolume: expectedVolume,
      channels: selectedChannels,
      businessLicense: hasLicense ? "已上传" : undefined,
      requestedLevel: selectedLevel.id,
      applicantName,
      applicantPhone,
      businessArea,
    });

    onClose();
    toast.success("项目渠道层级申请已提交，等待审核");
  };

  const handleClose = () => {
    setReason("");
    setExpectedVolume(50000);
    setSelectedChannels([]);
    setHasLicense(false);
    setRequestedLevel("D5");
    setApplicantName("");
    setApplicantPhone("");
    setBusinessArea("");
    setActiveTab("intro");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[9998]"
            onClick={handleClose}
          />

          {/* 弹窗内容 */}
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-[9999] mx-auto overflow-hidden"
            style={{ maxHeight: '90vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-t-3xl shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: '90vh' }}>
              {/* 头部 */}
              <div className="bg-white px-5 py-4 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-[#6a8f00]" />
	                  <h3 className="text-[15px] font-bold text-gray-900">
	                    {isApplying ? "渠道层级申请进度" : "申请项目渠道层级"}
	                  </h3>
                </div>
                <button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {!isApplying && (
                <div className="px-5 pt-3 bg-white border-b border-gray-100">
                  <div role="tablist" aria-label="渠道申请步骤" className="grid grid-cols-2 gap-1 rounded-xl bg-gray-50 p-1">
                    {[
                      { id: "intro" as const, label: "项目介绍" },
                      { id: "apply" as const, label: "申请渠道商" },
                    ].map(tab => (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={activeTab === tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`h-9 rounded-lg text-[12px] font-black transition-colors ${
                          activeTab === tab.id ? "bg-black text-[#CCFF00]" : "text-gray-500"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

	              {/* 滚动内容 */}
	              <div className={`flex-1 overflow-y-auto ${isApplying ? "p-3 space-y-2" : "p-5 space-y-4 pb-28"}`}>
	                  {isApplying ? (
	                    <div className="space-y-2">
		                      <div className="bg-black rounded-xl px-3 py-2.5 text-white">
		                        <div className="flex items-start justify-between gap-2">
		                          <div className="min-w-0 flex-1">
		                            <div className="text-[9px] text-white/45 font-bold">申请项目</div>
		                            <div className="text-[12px] font-black text-[#CCFF00] leading-tight break-words">{projectName}</div>
		                            <div className="mt-1 text-[10px] font-bold text-white leading-tight">
		                              申请级别：{progressRequestedLevel} {progressRequestedLevelName}
		                            </div>
		                          </div>
		                          <div className="text-right shrink-0">
		                            <div className="px-2 py-1 rounded-full bg-[#CCFF00] text-black text-[9px] font-black">
		                              {product.authCurrentStep || "项目方审核中"}
		                            </div>
		                            <div className="mt-1 text-[8px] text-white/55">24小时内审核通过</div>
		                          </div>
		                        </div>
	                      </div>

	                      <div className="rounded-xl border border-gray-100 bg-white p-2.5">
	                        <div className="flex items-center gap-2 mb-2">
	                          <Clock className="w-4 h-4 text-gray-500" />
	                          <h4 className="text-[12px] font-black text-gray-900">审核流程</h4>
	                        </div>
	                        <div className="space-y-0">
                          {progressSteps.map((step, index) => {
                            const isDone = step.status === "done";
                            const isCurrent = step.status === "current";
                            return (
	                              <div key={step.id} className="relative flex gap-2.5 pb-2.5 last:pb-0">
	                                {index < progressSteps.length - 1 && (
	                                  <div className={`absolute left-[11px] top-6 bottom-0 w-px ${isDone ? "bg-[#CCFF00]" : "bg-gray-200"}`} />
	                                )}
	                                <div className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${
	                                  isDone
	                                    ? "bg-[#CCFF00] border-[#CCFF00] text-black"
	                                    : isCurrent
                                      ? "bg-black border-black text-[#CCFF00]"
                                      : "bg-gray-50 border-gray-200 text-gray-300"
                                }`}>
	                                  {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : isCurrent ? <Clock className="w-3.5 h-3.5" /> : <span className="text-[9px] font-black">{index + 1}</span>}
	                                </div>
	                                <div className="flex-1 min-w-0">
	                                  <div className="flex items-center justify-between gap-2">
	                                    <span className="text-[11px] font-black text-gray-900">{step.title}</span>
	                                    <span className={`text-[9px] font-bold ${isCurrent ? "text-amber-600" : isDone ? "text-green-600" : "text-gray-400"}`}>
	                                      {step.time}
	                                    </span>
	                                  </div>
	                                  <div className="text-[9px] text-gray-500 truncate">
	                                    处理角色：{step.role}
	                                  </div>
	                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

	                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { title: "当前负责人", icon: UserRound, contact: reviewerContact, tone: "black" },
                          { title: "官方客服", icon: Headphones, contact: officialContact, tone: "service" },
                        ].map(item => {
                          const Icon = item.icon;
                          return (
	                            <div key={item.title} className="rounded-xl border border-gray-100 bg-white p-2.5">
	                              <div className="flex items-center gap-2 mb-1.5">
	                                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${item.tone === "black" ? "bg-black text-[#CCFF00]" : "bg-[#CCFF00] text-black"}`}>
	                                  <Icon className="w-3.5 h-3.5" />
	                                </div>
                                <div className="min-w-0">
                                  <div className="text-[11px] font-black text-gray-900">{item.title}</div>
                                  <div className="text-[9px] text-gray-400 truncate">{item.contact.identity}</div>
                                </div>
                              </div>
	                              <div className="text-[12px] font-black text-gray-900">{item.contact.name}</div>
	                              <div className="mt-0.5 text-[9px] text-gray-500 leading-snug line-clamp-2">{item.contact.note}</div>
	                              {item.title === "官方客服" && (
	                                <button
	                                  onClick={handleAddWecom}
	                                  className="mt-1.5 w-full h-8 rounded-lg bg-black text-[#CCFF00] text-[10px] font-black flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
	                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  添加企业微信
                                </button>
                              )}
		                              <div className="mt-1.5 space-y-1">
                                        {item.title !== "官方客服" && (
  		                                <button
  		                                  onClick={() => copyContact(item.contact.wechat, "微信号")}
  		                                  className="w-full h-7 px-2 rounded-lg bg-gray-50 text-[9px] font-bold text-gray-700 flex items-center justify-between"
  	                                >
  	                                  <span className="flex items-center gap-1 min-w-0">
  	                                    <MessageCircle className="w-3 h-3 shrink-0" />
  	                                    <span className="truncate">{item.contact.wechat}</span>
  	                                  </span>
  	                                  <Copy className="w-3 h-3 text-gray-400" />
  	                                </button>
                                        )}
		                                <a
		                                  href={`tel:${item.contact.phone.replace(/-/g, "")}`}
		                                  onClick={() => toast.success("正在打开拨号")}
		                                  className="w-full h-7 px-2 rounded-lg bg-gray-50 text-[9px] font-bold text-gray-700 flex items-center justify-between"
	                                >
	                                  <span className="flex items-center gap-1 min-w-0">
	                                    <Phone className="w-3 h-3 shrink-0" />
	                                    <span className="truncate">{item.contact.phone}</span>
	                                  </span>
	                                  <Phone className="w-3 h-3 text-gray-400" />
	                                </a>
                              </div>
	                              <div className="mt-1.5 h-7 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center gap-1 text-gray-600">
	                                <QrCode className="w-3.5 h-3.5" />
	                                <span className="text-[8px] font-bold">二维码</span>
	                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <>
	                {activeTab === "intro" && (
	                  <>
	                {/* 商品信息 */}
	                <div className="flex gap-3 bg-gray-50 rounded-xl p-3">
                  <div className="w-16 h-16 bg-white rounded-lg overflow-hidden shrink-0">
                    <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[12px] font-bold text-gray-900 line-clamp-2 leading-tight mb-1">
                      {product.name}
                    </h4>
		                    <div className="text-[10px] text-gray-500">供应商：{product.supplier}</div>
		                  </div>
		                </div>

                    {/* 项目转化介绍 */}
                    {projectInfo && (
                      <div className="rounded-xl border border-gray-100 bg-white overflow-hidden">
                        <div className="p-3 bg-gray-50 border-b border-gray-100">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 mb-1">
                                <span className="text-[15px]">{projectInfo.supplierLogo}</span>
                                <h4 className="text-[14px] font-black text-gray-900 truncate">{projectInfo.name}</h4>
                              </div>
                              <p className="text-[10px] text-gray-500 leading-relaxed line-clamp-2">{projectInfo.description}</p>
                            </div>
                            <span className="px-2 py-1 rounded-full bg-[#CCFF00]/25 text-[#587500] text-[9px] font-black shrink-0">
                              {isApplying ? "审核中" : "可申请"}
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 mt-3">
                            <div className="rounded-lg bg-white p-2 border border-gray-100">
                              <div className="text-[8px] text-gray-500">参考毛利率</div>
                              <div className="text-[12px] font-black text-gray-900">{projectInfo.profitRange[0]}-{projectInfo.profitRange[1]}%</div>
                            </div>
                            <div className="rounded-lg bg-white p-2 border border-gray-100">
                              <div className="text-[8px] text-gray-500">可经营商品</div>
                              <div className="text-[12px] font-black text-gray-900">{projectInfo.productsCount} 款</div>
                            </div>
                            <div className="rounded-lg bg-white p-2 border border-gray-100">
                              <div className="text-[8px] text-gray-500">当前渠道商</div>
                              <div className="text-[12px] font-black text-gray-900">{projectInfo.joinedAgents} 人</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 space-y-2">
                          <div className="grid grid-cols-2 gap-2 text-[10px]">
                            <div className="rounded-lg bg-gray-50 p-2">
                              <span className="text-gray-400">保证金</span>
                              <div className="font-black text-gray-900">
                                {projectInfo.deposit === 0 ? "零门槛" : `¥${projectInfo.deposit.toLocaleString()}`}
                              </div>
                            </div>
                            <div className="rounded-lg bg-gray-50 p-2">
                              <span className="text-gray-400">认证要求</span>
                              <div className="font-black text-gray-900">{projectInfo.certification === "personal" ? "个人实名" : "企业认证"}</div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {projectInfo.supportedChannels.slice(0, 5).map(channelId => {
                              const channel = channelConfig[channelId];
                              if (!channel) return null;
                              return (
                                <span key={channelId} className="px-2 py-1 rounded-full bg-gray-50 border border-gray-100 text-[9px] font-bold text-gray-700">
                                  {channel.name}
                                </span>
                              );
                            })}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {projectInfo.tags.filter(tag => tag !== "已加入").slice(0, 4).map(tag => (
                              <span key={tag} className="px-2 py-1 rounded-md bg-[#CCFF00]/20 text-black text-[9px] font-black">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
	                  </>
	                )}

	                {activeTab === "apply" && (
	                  <>
	                {/* 项目渠道申请对象 */}
	                <div className="rounded-xl border border-gray-200 bg-white p-3">
	                  <div className="flex items-center justify-between gap-2 mb-2">
	                    <div className="text-[10px] text-gray-500 font-bold">申请项目</div>
	                    <span className="px-1.5 py-0.5 rounded bg-[#CCFF00]/25 text-[#587500] text-[8px] font-black">
	                      {isApplying ? "审核中" : "可申请"}
	                    </span>
	                  </div>
	                  {isMultiProject && availableProjectOptions.length > 1 ? (
	                    <select
	                      value={projectInfo?.id || selectedProjectId}
	                      onChange={(event) => setSelectedProjectId(event.target.value)}
	                      className="w-full h-10 rounded-lg border border-gray-200 bg-gray-50 px-3 text-[13px] font-black text-gray-900 focus:border-black focus:outline-none"
	                      aria-label="选择申请项目"
	                    >
	                      {availableProjectOptions.map(option => (
	                        <option key={option.id} value={option.id}>{option.name}</option>
	                      ))}
	                    </select>
	                  ) : (
	                    <div className="text-[13px] font-black text-gray-900 truncate">{projectName}</div>
	                  )}
	                  <div className="mt-2 text-[10px] text-gray-500 leading-relaxed">
	                    通过审核后，获得该项目下商品经营权限；每个项目的渠道层级独立申请、独立审核。
	                  </div>
	                  {isMultiProject && (
	                    <div className="mt-2 text-[9px] text-gray-400">
	                      可切换 {projectContext?.availableProjectsCount || availableProjectOptions.length} 个项目
	                    </div>
	                  )}
	                </div>

		                {/* D1-D5 渠道层级 */}
	                {!isApplying && (
                      <div>
	                        <div className="flex items-center justify-between mb-2">
	                          <label className="text-[11px] font-bold text-gray-700">申请渠道层级 *</label>
	                          <span className="text-[9px] text-gray-400">
                              可申请 {availableLevels.length} 个层级
                            </span>
	                        </div>
                          <div className="mb-2 rounded-lg bg-gray-50 border border-gray-100 px-2.5 py-2 text-[10px] text-gray-600 leading-relaxed">
                            可申请 {visibleLevels.map(level => level.id).join("、")}。{levelLimitedReason || "选择层级后查看对应条件与权益"}
                          </div>
	                        <div className={`grid gap-1.5 ${visibleLevels.length >= 4 ? "grid-cols-4" : visibleLevels.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
	                          {visibleLevels.map(level => {
                            const isSelected = selectedLevel.id === level.id;
	                            return (
	                              <button
	                                key={level.id}
	                                onClick={() => setRequestedLevel(level.id)}
	                                className={`h-[58px] rounded-lg border transition-all flex flex-col items-center justify-center gap-0.5 ${
	                                  isSelected
	                                    ? "bg-black border-[#CCFF00] text-[#CCFF00] shadow-[0_4px_14px_rgba(204,255,0,0.22)]"
	                                    : "bg-white border-gray-200 text-gray-500"
                                }`}
                              >
                                <span className="text-[12px] font-black leading-none">{level.id}</span>
                                <span className="text-[8px] font-bold leading-none max-w-full px-0.5 truncate">{level.name}</span>
                                {isSelected && <span className="text-[7px] font-black leading-none">已选</span>}
                              </button>
                            );
                          })}
                        </div>
                          {hiddenLevelCount > 0 && (
                            <div className="mt-2 text-[9px] text-gray-400">
                              已按邀请人等级和项目模式隐藏 {hiddenLevelCount} 个不可申请层级。
                            </div>
                          )}
	                        <div className="mt-2 bg-gray-50 border border-gray-100 rounded-xl p-3">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className={`px-2 py-1 rounded-md text-[10px] font-black ${selectedLevel.bgColor} ${selectedLevel.textColor}`}>
                                {selectedLevel.id}
                              </span>
                              <span className="text-[12px] font-black text-gray-900 truncate">{selectedLevel.name}</span>
                            </div>
                            <span className="text-[9px] text-gray-500">{selectedLevel.role === "company" ? "公司级" : "渠道商级"}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-[10px]">
                            <div className="bg-white rounded-lg p-2 border border-gray-100">
                              <div className="text-gray-400 mb-0.5">申请条件</div>
                              <div className="font-bold text-gray-800 leading-tight">{selectedLevel.conditions}</div>
                            </div>
                            <div className="bg-white rounded-lg p-2 border border-gray-100">
                              <div className="text-gray-400 mb-0.5">团队要求</div>
                              <div className="font-bold text-gray-800 leading-tight">{selectedLevel.team}</div>
                            </div>
                          </div>
                          <div className="mt-2 text-[10px] text-gray-600 leading-relaxed">
                            {selectedLevel.benefits}
                          </div>
                          <div className="mt-2 pt-2 border-t border-gray-200 text-[9px] text-gray-500">
                            保证金：{projectInfo?.deposit === 0 ? "零门槛" : `¥${(projectInfo?.deposit || 0).toLocaleString()}`} · 审核通过后生效
                          </div>
                        </div>
                      </div>
                    )}

		                {/* 申请人信息 */}
		                {!isApplying && (
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[11px] font-bold text-gray-700 mb-1.5 block">申请人 *</label>
                          <input
                            value={applicantName}
                            onChange={(e) => setApplicantName(e.target.value)}
                            placeholder="姓名"
                            className="w-full h-10 px-3 text-[12px] border border-gray-200 rounded-lg focus:border-black focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-gray-700 mb-1.5 block">联系方式 *</label>
                          <input
                            value={applicantPhone}
                            onChange={(e) => setApplicantPhone(e.target.value)}
                            placeholder="手机号/微信"
                            className="w-full h-10 px-3 text-[12px] border border-gray-200 rounded-lg focus:border-black focus:outline-none"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="text-[11px] font-bold text-gray-700 mb-1.5 block">经营区域 *</label>
                          <input
                            value={businessArea}
                            onChange={(e) => setBusinessArea(e.target.value)}
                            placeholder="如：上海浦东 / 华东区域 / 线上全国"
                            className="w-full h-10 px-3 text-[12px] border border-gray-200 rounded-lg focus:border-black focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

	                {/* 渠道申请说明 */}
		                {!isApplying && <div>
		                  <label className="text-[11px] font-bold text-gray-700 mb-2 block">
	                    渠道申请说明 *
	                  </label>
	                  <textarea
	                    value={reason}
	                    onChange={(e) => setReason(e.target.value)}
	                    placeholder="说明你申请该项目渠道层级的资源优势、团队基础、经营计划..."
	                    className="w-full h-20 px-3 py-2 text-[11px] border border-gray-200 rounded-lg resize-none focus:border-black focus:outline-none transition-colors"
	                    maxLength={200}
	                  />
	                  <div className="text-[9px] text-gray-400 text-right mt-1">
	                    {reason.length}/200
	                  </div>
		                </div>}

		                {/* 月目标GMV */}
		                {!isApplying && <div>
	                  <label className="text-[11px] font-bold text-gray-700 mb-2 block">
	                    月目标 GMV
	                  </label>
	                  <div className="bg-gray-50 rounded-xl p-3">
	                    <div className="flex items-center justify-between mb-3">
	                      <span className="text-[10px] text-gray-600">预计项目月成交额</span>
	                      <span className="text-[14px] font-black text-black">¥{expectedVolume.toLocaleString()}</span>
	                    </div>
	                    <input
	                      type="range"
	                      min="10000"
	                      max="500000"
	                      step="10000"
	                      value={expectedVolume}
	                      onChange={(e) => setExpectedVolume(parseInt(e.target.value))}
	                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
	                    />
	                    <div className="flex justify-between text-[9px] text-gray-400 mt-2">
	                      <span>1万</span>
	                      <span>20万</span>
	                      <span>50万</span>
	                    </div>
	                  </div>
		                </div>}

		                {/* 经营资源 */}
		                {!isApplying && <div>
	                  <div className="flex items-center justify-between mb-3">
	                    <label className="text-[11px] font-bold text-gray-700">
	                      经营资源 *
	                    </label>
	                    <span className="text-[10px] text-gray-500">
	                      已选 {selectedChannels.length} 类
	                    </span>
	                  </div>
	                  <div className="grid grid-cols-3 gap-2">
	                    {channels.map(channel => {
	                      const isSelected = selectedChannels.includes(channel.id);
	                      return (
	                        <button
	                          key={channel.id}
	                          onClick={() => toggleChannel(channel.id)}
	                          className={`h-11 rounded-lg border transition-all flex items-center justify-center gap-1.5 ${
	                            isSelected
	                              ? "border-black bg-black text-[#CCFF00]"
	                              : "border-gray-200 bg-white text-gray-600"
	                          }`}
	                        >
	                          <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black ${isSelected ? 'bg-[#CCFF00] text-black' : 'bg-gray-100 text-gray-500'}`}>
	                            {channel.icon}
	                          </span>
	                          <span className="text-[10px] font-bold">
	                            {channel.name}
	                          </span>
	                        </button>
	                      );
	                    })}
	                  </div>
		                </div>}

		                {/* 资质上传 */}
		                {!isApplying && (
	                  <div>
	                    <label className="text-[11px] font-bold text-gray-700 mb-2 block">
	                      {selectedLevel.role === "company" ? "企业/资质证明 *" : "资质证明（可选）"}
	                    </label>
	                    <button
	                      onClick={() => {
	                        setHasLicense(!hasLicense);
	                        if (!hasLicense) {
	                          toast.success("资质证明上传成功（模拟）");
	                        }
	                      }}
	                      className={`w-full h-16 rounded-xl border border-dashed transition-all flex items-center justify-center gap-2 ${
	                        hasLicense
	                          ? "border-green-500 bg-green-50"
	                          : "border-gray-300 bg-gray-50 hover:border-gray-400"
                      }`}
                    >
		                  {hasLicense ? (
	                        <>
	                          <CheckCircle2 className="w-5 h-5 text-green-600" />
	                          <span className="text-[11px] font-bold text-green-700">已上传资质证明</span>
	                        </>
	                      ) : (
	                        <>
	                          <Upload className="w-5 h-5 text-gray-400" />
	                          <span className="text-[11px] font-bold text-gray-600">上传营业执照/团队证明/渠道证明</span>
	                        </>
		                  )}
	                </button>
		              </div>
	            )}
	                  </>
	                )}
                    </>
                  )}
		          </div>

	              {/* 底部按钮 */}
	              <div className={`${isApplying ? "p-3" : "p-4"} border-t border-gray-100 bg-white pb-[calc(1rem+env(safe-area-inset-bottom))]`}>
	                <button
	                  onClick={handleConfirm}
	                  className={`${isApplying ? "h-10" : "h-12"} w-full rounded-xl bg-black text-[#CCFF00] text-[14px] font-bold transition-all active:scale-95 hover:shadow-lg`}
	                >
	                  {isApplying ? "知道了" : activeTab === "intro" ? "去申请渠道商" : `提交 ${selectedLevel.id} 渠道申请`}
	                </button>
	                <p className={`${isApplying ? "hidden" : "block"} text-[9px] text-gray-500 text-center mt-2`}>
	                  {isApplying ? "审核结果会同步到商品卡状态" : activeTab === "intro" ? "先了解项目规则，再选择适合的渠道等级" : "提交后由项目方审核，通常 1-3 个工作日内反馈"}
	                </p>
	              </div>
                  {showWecomJump && (
                    <div className="absolute inset-0 z-20 bg-black/55 flex items-end">
                      <motion.div
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="w-full bg-white rounded-t-3xl p-5 shadow-2xl"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="text-[15px] font-black text-gray-900">添加企业微信客服</h4>
                            <p className="text-[10px] text-gray-500 mt-1">正在为你唤起企业微信，未打开时可扫码或复制账号</p>
                          </div>
                          <button
                            onClick={() => setShowWecomJump(false)}
                            className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="rounded-2xl bg-black text-white p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-[#CCFF00] text-black flex items-center justify-center">
                              <Headphones className="w-6 h-6" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[13px] font-black text-[#CCFF00]">{officialContact.name}</div>
                              <div className="text-[10px] text-white/55">{officialContact.identity}</div>
	                              <button
                                  onClick={() => copyContact(officialContact.serviceId, "企业微信客服号")}
                                  className="text-[10px] text-white/70 mt-1 text-left"
                                >
                                  企业微信客服号：{officialContact.serviceId}
                                </button>
                            </div>
                          </div>
                          <div className="mt-4 grid grid-cols-[96px_1fr] gap-3">
                            <div className="h-24 rounded-xl bg-[linear-gradient(135deg,#f3f4f6_25%,#fff_25%,#fff_50%,#f3f4f6_50%,#f3f4f6_75%,#fff_75%)] bg-[length:10px_10px] border border-white/10 flex flex-col items-center justify-center text-black">
                              <QrCode className="w-7 h-7" />
                              <span className="mt-1 text-[8px] font-black">扫码添加</span>
                            </div>
                            <div className="space-y-2">
                              <a
                                href={wecomAddUrl}
                                onClick={() => toast.success("已尝试打开企业微信")}
                                className="h-10 rounded-xl bg-[#CCFF00] text-black text-[12px] font-black flex items-center justify-center gap-1.5"
                              >
                                <ExternalLink className="w-4 h-4" />
                                立即打开企业微信
                              </a>
                              <button
                                onClick={() => copyContact(officialContact.serviceId, "企业微信客服号")}
                                className="w-full h-10 rounded-xl bg-white/10 text-white text-[11px] font-bold flex items-center justify-center gap-1.5"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                复制企业微信号
                              </button>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => setShowWecomJump(false)}
                          className="mt-3 w-full h-11 rounded-xl bg-gray-100 text-gray-700 text-[12px] font-black"
                        >
                          我已添加，返回进度页
                        </button>
                      </motion.div>
                    </div>
                  )}
	            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
