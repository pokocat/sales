import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Package,
  Boxes,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Hash,
  Shield,
  CheckCircle2,
  Circle,
  Search,
} from "lucide-react";

interface CodePackageSelectorProps {
  open: boolean;
  onClose: () => void;
  onSelect: (pkg: any) => void;
}

// 模拟码包数据结构
const mockCodePackages = {
  large: [
    {
      id: "large-001",
      name: "大-20240410-001",
      type: "大码包",
      totalCodes: 1000,
      created: "2024-04-10",
      status: "available",
      children: ["medium-001", "medium-002", "medium-003", "medium-004", "medium-005"],
    },
    {
      id: "large-002",
      name: "大-20240409-001",
      type: "大码包",
      totalCodes: 1000,
      created: "2024-04-09",
      status: "available",
      children: ["medium-006", "medium-007", "medium-008", "medium-009", "medium-010"],
    },
  ],
  medium: [
    {
      id: "medium-001",
      name: "中-20240410-001",
      type: "中码包",
      totalCodes: 200,
      created: "2024-04-10",
      status: "available",
      parent: "large-001",
      children: ["small-001", "small-002", "small-003", "small-004", "small-005"],
    },
    {
      id: "medium-002",
      name: "中-20240410-002",
      type: "中码包",
      totalCodes: 200,
      created: "2024-04-10",
      status: "available",
      parent: "large-001",
      children: ["small-006", "small-007", "small-008", "small-009", "small-010"],
    },
    {
      id: "medium-003",
      name: "中-20240410-003",
      type: "中码包",
      totalCodes: 200,
      created: "2024-04-10",
      status: "partial",
      parent: "large-001",
      children: ["small-011", "small-012", "small-013", "small-014", "small-015"],
    },
  ],
  small: [
    {
      id: "small-001",
      name: "小-20240410-001",
      type: "小码包",
      totalCodes: 40,
      created: "2024-04-10",
      status: "available",
      parent: "medium-001",
      codes: [
        { serial: "SN202604100001001", antiCounterfeit: "AC8F2E9D4C1A", status: "available" },
        { serial: "SN202604100001002", antiCounterfeit: "AC8F2E9D4C1B", status: "available" },
        { serial: "SN202604100001003", antiCounterfeit: "AC8F2E9D4C1C", status: "available" },
        // ... 更多序列号
      ],
    },
    {
      id: "small-002",
      name: "小-20240410-002",
      type: "小码包",
      totalCodes: 40,
      created: "2024-04-10",
      status: "available",
      parent: "medium-001",
      codes: [],
    },
  ],
};

export function CodePackageSelector({ open, onClose, onSelect }: CodePackageSelectorProps) {
  const [expandedLarge, setExpandedLarge] = useState<Set<string>>(new Set());
  const [expandedMedium, setExpandedMedium] = useState<Set<string>>(new Set());
  const [expandedSmall, setExpandedSmall] = useState<Set<string>>(new Set());
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewLevel, setViewLevel] = useState<"all" | "large" | "medium" | "small">("all");

  const toggleLargeExpand = (id: string) => {
    const newExpanded = new Set(expandedLarge);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedLarge(newExpanded);
  };

  const toggleMediumExpand = (id: string) => {
    const newExpanded = new Set(expandedMedium);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedMedium(newExpanded);
  };

  const toggleSmallExpand = (id: string) => {
    const newExpanded = new Set(expandedSmall);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedSmall(newExpanded);
  };

  const handleSelect = (pkg: any) => {
    setSelectedPackage(pkg);
  };

  const handleConfirm = () => {
    if (selectedPackage) {
      onSelect(selectedPackage);
    }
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
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[102]"
          />

          {/* 弹窗主体 */}
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-[103] max-h-[85vh] overflow-hidden"
          >
            <div className="bg-gradient-to-b from-black via-gray-900 to-black border-t-2 border-[#CCFF00]/30 rounded-t-3xl shadow-2xl shadow-[#CCFF00]/20">
              {/* 顶部拖动条 */}
              <div className="flex items-center justify-center pt-3 pb-2">
                <div className="w-12 h-1 bg-white/20 rounded-full" />
              </div>

              {/* 标题栏 */}
              <div className="px-4 pb-3 border-b border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#CCFF00]/20 to-[#CCFF00]/5 rounded-xl flex items-center justify-center border border-[#CCFF00]/30">
                      <Boxes className="w-5 h-5 text-[#CCFF00]" />
                    </div>
                    <div>
                      <h2 className="text-white font-black text-[16px]">选择码包</h2>
                      <p className="text-[10px] text-gray-400">大码包 → 中码包 → 小码包</p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                {/* 搜索框 */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索码包名称..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-black border border-white/20 rounded-xl text-[13px] text-white placeholder-gray-500 focus:border-[#CCFF00] focus:outline-none transition-colors"
                  />
                </div>

                {/* 级别筛选 */}
                <div className="flex gap-2 mt-3">
                  {["all", "large", "medium", "small"].map((level) => (
                    <button
                      key={level}
                      onClick={() => setViewLevel(level as any)}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all ${
                        viewLevel === level
                          ? "bg-[#CCFF00] text-black"
                          : "bg-white/5 text-gray-400 hover:bg-white/10"
                      }`}
                    >
                      {level === "all"
                        ? "全部"
                        : level === "large"
                        ? "大码包"
                        : level === "medium"
                        ? "中码包"
                        : "小码包"}
                    </button>
                  ))}
                </div>
              </div>

              {/* 码包列表 */}
              <div className="overflow-y-auto max-h-[calc(85vh-240px)] custom-scrollbar">
                <div className="p-4 space-y-2">
                  {/* 大码包 */}
                  {(viewLevel === "all" || viewLevel === "large") &&
                    mockCodePackages.large.map((largePkg) => (
                      <div key={largePkg.id} className="space-y-1">
                        <div
                          className={`p-3 rounded-xl border-2 transition-all ${
                            selectedPackage?.id === largePkg.id
                              ? "border-[#CCFF00] bg-[#CCFF00]/10"
                              : "border-white/20 bg-white/5 hover:bg-white/10"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => handleSelect(largePkg)}
                              className="flex-shrink-0"
                            >
                              {selectedPackage?.id === largePkg.id ? (
                                <CheckCircle2 className="w-5 h-5 text-[#CCFF00]" />
                              ) : (
                                <Circle className="w-5 h-5 text-gray-400" />
                              )}
                            </button>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <Package className="w-4 h-4 text-purple-400 flex-shrink-0" />
                                <span className="text-white font-bold text-[13px]">
                                  {largePkg.name}
                                </span>
                                <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded-full text-[9px] font-bold">
                                  大码包
                                </span>
                              </div>
                              <div className="flex items-center gap-3 text-[11px] text-gray-400">
                                <span>{largePkg.totalCodes} 个序列号</span>
                                <span>·</span>
                                <span>{largePkg.created}</span>
                              </div>
                            </div>

                            <button
                              onClick={() => toggleLargeExpand(largePkg.id)}
                              className="p-1 hover:bg-white/10 rounded transition-colors"
                            >
                              {expandedLarge.has(largePkg.id) ? (
                                <ChevronUp className="w-5 h-5 text-gray-400" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-gray-400" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* 展开的中码包 */}
                        {expandedLarge.has(largePkg.id) && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="ml-6 space-y-1"
                          >
                            {mockCodePackages.medium
                              .filter((m) => m.parent === largePkg.id)
                              .map((mediumPkg) => (
                                <div key={mediumPkg.id} className="space-y-1">
                                  <div
                                    className={`p-2.5 rounded-lg border transition-all ${
                                      selectedPackage?.id === mediumPkg.id
                                        ? "border-[#CCFF00] bg-[#CCFF00]/10"
                                        : "border-white/10 bg-white/5 hover:bg-white/10"
                                    }`}
                                  >
                                    <div className="flex items-center gap-2">
                                      <button
                                        onClick={() => handleSelect(mediumPkg)}
                                        className="flex-shrink-0"
                                      >
                                        {selectedPackage?.id === mediumPkg.id ? (
                                          <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" />
                                        ) : (
                                          <Circle className="w-4 h-4 text-gray-400" />
                                        )}
                                      </button>

                                      <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                          <Boxes className="w-3.5 h-3.5 text-blue-400" />
                                          <span className="text-white font-bold text-[12px]">
                                            {mediumPkg.name}
                                          </span>
                                          <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-400 rounded text-[8px] font-bold">
                                            中码包
                                          </span>
                                        </div>
                                        <div className="text-[10px] text-gray-400">
                                          {mediumPkg.totalCodes} 个序列号
                                        </div>
                                      </div>

                                      <button
                                        onClick={() => toggleMediumExpand(mediumPkg.id)}
                                        className="p-0.5 hover:bg-white/10 rounded transition-colors"
                                      >
                                        {expandedMedium.has(mediumPkg.id) ? (
                                          <ChevronUp className="w-4 h-4 text-gray-400" />
                                        ) : (
                                          <ChevronDown className="w-4 h-4 text-gray-400" />
                                        )}
                                      </button>
                                    </div>
                                  </div>

                                  {/* 展开的小码包 */}
                                  {expandedMedium.has(mediumPkg.id) && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      exit={{ opacity: 0, height: 0 }}
                                      className="ml-6 space-y-1"
                                    >
                                      {mockCodePackages.small
                                        .filter((s) => s.parent === mediumPkg.id)
                                        .map((smallPkg) => (
                                          <div key={smallPkg.id} className="space-y-1">
                                            <div
                                              className={`p-2 rounded-lg border transition-all ${
                                                selectedPackage?.id === smallPkg.id
                                                  ? "border-[#CCFF00] bg-[#CCFF00]/10"
                                                  : "border-white/10 bg-white/5 hover:bg-white/10"
                                              }`}
                                            >
                                              <div className="flex items-center gap-2">
                                                <button
                                                  onClick={() => handleSelect(smallPkg)}
                                                  className="flex-shrink-0"
                                                >
                                                  {selectedPackage?.id === smallPkg.id ? (
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#CCFF00]" />
                                                  ) : (
                                                    <Circle className="w-3.5 h-3.5 text-gray-400" />
                                                  )}
                                                </button>

                                                <div className="flex-1 min-w-0">
                                                  <div className="flex items-center gap-1.5 mb-0.5">
                                                    <Package className="w-3 h-3 text-green-400" />
                                                    <span className="text-white font-bold text-[11px]">
                                                      {smallPkg.name}
                                                    </span>
                                                    <span className="px-1.5 py-0.5 bg-green-500/20 text-green-400 rounded text-[8px] font-bold">
                                                      小码包
                                                    </span>
                                                  </div>
                                                  <div className="text-[9px] text-gray-400">
                                                    {smallPkg.totalCodes} 个序列号
                                                  </div>
                                                </div>

                                                <button
                                                  onClick={() => toggleSmallExpand(smallPkg.id)}
                                                  className="p-0.5 hover:bg-white/10 rounded transition-colors"
                                                >
                                                  {expandedSmall.has(smallPkg.id) ? (
                                                    <ChevronUp className="w-3.5 h-3.5 text-gray-400" />
                                                  ) : (
                                                    <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                                                  )}
                                                </button>
                                              </div>
                                            </div>

                                            {/* 展开的序列号列表 */}
                                            {expandedSmall.has(smallPkg.id) &&
                                              smallPkg.codes.length > 0 && (
                                                <motion.div
                                                  initial={{ opacity: 0, height: 0 }}
                                                  animate={{ opacity: 1, height: "auto" }}
                                                  exit={{ opacity: 0, height: 0 }}
                                                  className="ml-6 space-y-1"
                                                >
                                                  {smallPkg.codes.slice(0, 3).map((code, idx) => (
                                                    <div
                                                      key={idx}
                                                      className="p-2 bg-black/30 rounded text-[10px]"
                                                    >
                                                      <div className="flex items-center gap-1.5 mb-0.5 text-[#CCFF00]">
                                                        <Hash className="w-2.5 h-2.5" />
                                                        <span className="font-mono font-bold">
                                                          {code.serial}
                                                        </span>
                                                      </div>
                                                      <div className="flex items-center gap-1.5 text-gray-400">
                                                        <Shield className="w-2.5 h-2.5" />
                                                        <span className="font-mono">
                                                          {code.antiCounterfeit}
                                                        </span>
                                                      </div>
                                                    </div>
                                                  ))}
                                                  {smallPkg.codes.length > 3 && (
                                                    <div className="text-center text-[10px] text-gray-500 py-1">
                                                      还有 {smallPkg.codes.length - 3} 个序列号...
                                                    </div>
                                                  )}
                                                </motion.div>
                                              )}
                                          </div>
                                        ))}
                                    </motion.div>
                                  )}
                                </div>
                              ))}
                          </motion.div>
                        )}
                      </div>
                    ))}
                </div>
              </div>

              {/* 底部确认按钮 */}
              <div className="p-4 border-t border-white/10 bg-black/50">
                <button
                  onClick={handleConfirm}
                  disabled={!selectedPackage}
                  className="w-full py-3.5 bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black rounded-xl font-black text-[15px] hover:shadow-lg hover:shadow-[#CCFF00]/50 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {selectedPackage
                    ? `确认选择 ${selectedPackage.name}`
                    : "请选择码包"}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
