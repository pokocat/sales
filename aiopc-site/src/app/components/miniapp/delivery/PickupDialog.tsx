import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Scan,
  Package,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Copy,
  QrCode,
  Boxes,
  Hash,
  Shield,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { CodePackageSelector } from "./CodePackageSelector";

interface PickupDialogProps {
  open: boolean;
  onClose: () => void;
  productName?: string;
  productImage?: string;
}

export function PickupDialog({
  open,
  onClose,
  productName = "雅诗兰黛小棕瓶精华 50ml",
  productImage = "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
}: PickupDialogProps) {
  const [pickupMode, setPickupMode] = useState<"scan" | "package" | "manual">("scan");
  const [scannedCode, setScannedCode] = useState("");
  const [manualCode, setManualCode] = useState("");
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [expandedPackages, setExpandedPackages] = useState<Set<string>>(new Set());
  const [showCodeSelector, setShowCodeSelector] = useState(false);

  // 模拟扫码结果
  const mockScanResult = {
    serialNumber: "SN202604100001234",
    antiCounterfeitCode: "AC8F2E9D4C1B",
    packageCode: "中-20240410-002",
    productInfo: {
      name: productName,
      image: productImage,
      spec: "50ml/瓶",
      batch: "20240315",
    },
    status: "available", // available, used, expired
    timestamp: "2024-04-10 15:30:22",
  };

  const handleScan = () => {
    // 模拟扫码
    setTimeout(() => {
      setScannedCode(mockScanResult.serialNumber);
    }, 500);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // 这里可以添加 toast 提示
  };

  const togglePackageExpand = (packageId: string) => {
    const newExpanded = new Set(expandedPackages);
    if (newExpanded.has(packageId)) {
      newExpanded.delete(packageId);
    } else {
      newExpanded.add(packageId);
    }
    setExpandedPackages(newExpanded);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* 背景遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />

          {/* 弹窗主体 */}
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-[101] max-h-[90vh] overflow-hidden"
          >
            <div className="bg-gradient-to-b from-black via-gray-900 to-black border-t-2 border-[#CCFF00]/30 rounded-t-3xl shadow-2xl shadow-[#CCFF00]/20">
              {/* 顶部拖动条 */}
              <div className="flex items-center justify-center pt-3 pb-2">
                <div className="w-12 h-1 bg-white/20 rounded-full" />
              </div>

              {/* 标题栏 */}
              <div className="flex items-center justify-between px-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#CCFF00]/20 to-[#CCFF00]/5 rounded-xl flex items-center justify-center border border-[#CCFF00]/30">
                    <Package className="w-5 h-5 text-[#CCFF00]" />
                  </div>
                  <div>
                    <h2 className="text-white font-black text-[16px]">提货</h2>
                    <p className="text-[10px] text-gray-400">选择提货方式</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* 内容区域 */}
              <div className="overflow-y-auto max-h-[calc(90vh-120px)] custom-scrollbar">
                <div className="p-4 space-y-4">
                  {/* 提货方式选择 */}
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setPickupMode("scan")}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        pickupMode === "scan"
                          ? "border-[#CCFF00] bg-[#CCFF00]/10"
                          : "border-white/20 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <Scan
                        className={`w-6 h-6 mx-auto mb-1 ${
                          pickupMode === "scan" ? "text-[#CCFF00]" : "text-gray-400"
                        }`}
                      />
                      <div
                        className={`text-[11px] font-bold ${
                          pickupMode === "scan" ? "text-[#CCFF00]" : "text-gray-400"
                        }`}
                      >
                        扫码提货
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setPickupMode("package");
                        setShowCodeSelector(true);
                      }}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        pickupMode === "package"
                          ? "border-[#CCFF00] bg-[#CCFF00]/10"
                          : "border-white/20 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <Boxes
                        className={`w-6 h-6 mx-auto mb-1 ${
                          pickupMode === "package" ? "text-[#CCFF00]" : "text-gray-400"
                        }`}
                      />
                      <div
                        className={`text-[11px] font-bold ${
                          pickupMode === "package" ? "text-[#CCFF00]" : "text-gray-400"
                        }`}
                      >
                        码包提货
                      </div>
                    </button>

                    <button
                      onClick={() => setPickupMode("manual")}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        pickupMode === "manual"
                          ? "border-[#CCFF00] bg-[#CCFF00]/10"
                          : "border-white/20 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <Hash
                        className={`w-6 h-6 mx-auto mb-1 ${
                          pickupMode === "manual" ? "text-[#CCFF00]" : "text-gray-400"
                        }`}
                      />
                      <div
                        className={`text-[11px] font-bold ${
                          pickupMode === "manual" ? "text-[#CCFF00]" : "text-gray-400"
                        }`}
                      >
                        手动输入
                      </div>
                    </button>
                  </div>

                  {/* 扫码提货模式 */}
                  {pickupMode === "scan" && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3"
                    >
                      {/* 扫码区域 */}
                      <div className="relative aspect-square max-w-[280px] mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#CCFF00]/20 to-transparent rounded-2xl border-2 border-dashed border-[#CCFF00]/50 flex items-center justify-center">
                          <button
                            onClick={handleScan}
                            className="w-32 h-32 rounded-full bg-[#CCFF00] text-black flex flex-col items-center justify-center gap-2 hover:bg-[#B8E600] active:scale-95 transition-all shadow-lg shadow-[#CCFF00]/50"
                          >
                            <QrCode className="w-12 h-12" />
                            <span className="font-black text-[14px]">点击扫码</span>
                          </button>
                        </div>
                        {/* 扫描框动画 */}
                        <div className="absolute inset-4 border-2 border-[#CCFF00] rounded-2xl pointer-events-none">
                          <motion.div
                            className="absolute inset-x-0 h-0.5 bg-[#CCFF00] shadow-lg shadow-[#CCFF00]"
                            animate={{ y: [0, 200, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          />
                        </div>
                      </div>

                      {/* 扫码结果 */}
                      {scannedCode && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-4 bg-gradient-to-br from-green-500/20 to-green-500/5 border border-green-500/30 rounded-xl space-y-3"
                        >
                          <div className="flex items-center gap-2 text-green-400">
                            <CheckCircle2 className="w-5 h-5" />
                            <span className="font-bold text-[13px]">扫码成功</span>
                          </div>

                          {/* 产品信息 */}
                          <div className="flex gap-3 p-3 bg-black/30 rounded-lg">
                            <img
                              src={mockScanResult.productInfo.image}
                              alt={mockScanResult.productInfo.name}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="text-white font-bold text-[13px] line-clamp-2 mb-1">
                                {mockScanResult.productInfo.name}
                              </div>
                              <div className="text-[11px] text-gray-400">
                                规格：{mockScanResult.productInfo.spec}
                              </div>
                              <div className="text-[11px] text-gray-400">
                                批次：{mockScanResult.productInfo.batch}
                              </div>
                            </div>
                          </div>

                          {/* 序列号和防伪码 */}
                          <div className="space-y-2">
                            <div className="p-2.5 bg-black/30 rounded-lg">
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-1.5 text-[#CCFF00]">
                                  <Hash className="w-3.5 h-3.5" />
                                  <span className="text-[10px] font-bold">序列号</span>
                                </div>
                                <button
                                  onClick={() => handleCopy(mockScanResult.serialNumber)}
                                  className="text-gray-400 hover:text-[#CCFF00] transition-colors"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="text-white font-mono text-[12px] font-bold">
                                {mockScanResult.serialNumber}
                              </div>
                            </div>

                            <div className="p-2.5 bg-black/30 rounded-lg">
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-1.5 text-[#CCFF00]">
                                  <Shield className="w-3.5 h-3.5" />
                                  <span className="text-[10px] font-bold">防伪码</span>
                                </div>
                                <button
                                  onClick={() => handleCopy(mockScanResult.antiCounterfeitCode)}
                                  className="text-gray-400 hover:text-[#CCFF00] transition-colors"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="text-white font-mono text-[12px] font-bold">
                                {mockScanResult.antiCounterfeitCode}
                              </div>
                            </div>

                            <div className="p-2.5 bg-black/30 rounded-lg">
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-1.5 text-orange-400">
                                  <Package className="w-3.5 h-3.5" />
                                  <span className="text-[10px] font-bold">所属码包</span>
                                </div>
                              </div>
                              <div className="text-white font-mono text-[12px] font-bold">
                                {mockScanResult.packageCode}
                              </div>
                            </div>
                          </div>

                          {/* 扫码时间 */}
                          <div className="text-[10px] text-gray-500 text-center">
                            扫码时间：{mockScanResult.timestamp}
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  {/* 码包提货模式 */}
                  {pickupMode === "package" && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3"
                    >
                      <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                        <div className="flex items-start gap-2 text-blue-400 text-[11px]">
                          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          <p>
                            选择码包可批量提货，大码包含多个中码，中码包含多个小码
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => setShowCodeSelector(true)}
                        className="w-full p-4 bg-gradient-to-r from-[#CCFF00]/20 to-[#CCFF00]/5 border border-[#CCFF00]/30 rounded-xl hover:from-[#CCFF00]/30 hover:to-[#CCFF00]/10 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-[#CCFF00]/20 rounded-xl flex items-center justify-center">
                              <Boxes className="w-6 h-6 text-[#CCFF00]" />
                            </div>
                            <div className="text-left">
                              <div className="text-white font-bold text-[13px]">
                                {selectedPackage ? selectedPackage.name : "选择码包"}
                              </div>
                              <div className="text-[11px] text-gray-400">
                                {selectedPackage
                                  ? `${selectedPackage.totalCodes} 个序列号`
                                  : "点击选择要提货的码包"}
                              </div>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </button>

                      {selectedPackage && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="p-3 bg-white/5 border border-white/10 rounded-xl space-y-2"
                        >
                          <div className="text-[11px] text-gray-400 font-bold">码包详情</div>
                          <div className="grid grid-cols-2 gap-2 text-[11px]">
                            <div className="p-2 bg-black/30 rounded">
                              <div className="text-gray-400 mb-0.5">码包类型</div>
                              <div className="text-white font-bold">{selectedPackage.type}</div>
                            </div>
                            <div className="p-2 bg-black/30 rounded">
                              <div className="text-gray-400 mb-0.5">序列号数量</div>
                              <div className="text-[#CCFF00] font-bold">
                                {selectedPackage.totalCodes}
                              </div>
                            </div>
                            <div className="p-2 bg-black/30 rounded">
                              <div className="text-gray-400 mb-0.5">创建时间</div>
                              <div className="text-white font-bold">{selectedPackage.created}</div>
                            </div>
                            <div className="p-2 bg-black/30 rounded">
                              <div className="text-gray-400 mb-0.5">状态</div>
                              <div className="text-green-400 font-bold">可用</div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  {/* 手动输入模式 */}
                  {pickupMode === "manual" && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3"
                    >
                      <div className="p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                        <div className="flex items-start gap-2 text-orange-400 text-[11px]">
                          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          <p>请输入序列号或防伪码进行提货，输入后系统将自动验证</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[11px] text-gray-400 font-bold">
                          输入序列号或防伪码
                        </label>
                        <input
                          type="text"
                          placeholder="请输入序列号 或 防伪码"
                          value={manualCode}
                          onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                          className="w-full px-4 py-3 bg-black border-2 border-white/20 rounded-xl text-[14px] text-white placeholder-gray-500 focus:border-[#CCFF00] focus:outline-none transition-colors font-mono"
                        />
                        <button
                          disabled={!manualCode}
                          className="w-full py-3 bg-[#CCFF00] text-black rounded-xl font-black text-[14px] hover:bg-[#B8E600] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          验证提货
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* 底部操作按钮 */}
              {(scannedCode || selectedPackage) && (
                <div className="p-4 border-t border-white/10 bg-black/50">
                  <button
                    onClick={onClose}
                    className="w-full py-3.5 bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black rounded-xl font-black text-[15px] hover:shadow-lg hover:shadow-[#CCFF00]/50 active:scale-[0.98] transition-all"
                  >
                    确认提货
                  </button>
                </div>
              )}
            </div>
          </motion.div>

          {/* 码包选择器弹窗 */}
          <CodePackageSelector
            open={showCodeSelector}
            onClose={() => setShowCodeSelector(false)}
            onSelect={(pkg) => {
              setSelectedPackage(pkg);
              setShowCodeSelector(false);
            }}
          />
        </>
      )}
    </AnimatePresence>
  );
}
