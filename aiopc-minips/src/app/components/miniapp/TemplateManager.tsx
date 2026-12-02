import { useState } from "react";
import { X, Save, Copy, Trash2, Star, Layout, Package, Users, Settings, Download, Upload, Palette, Zap, Sparkles, Edit2, Link } from "lucide-react";
import { toast } from "sonner";

// 模板数据结构
export interface SystemTemplate {
  id: string;
  name: string;
  description: string;
  category: "basic" | "advanced" | "premium" | "custom";
  thumbnail?: string;
  config: {
    // 平台配置
    platformDecor?: {
      theme: string;
      primaryColor: string;
      layout: string;
    };
    // 运营设置配置
    operationSettings?: {
      autoReview: boolean;
      autoSettle: boolean;
      features: string[];
    };
    // 渠道模式配置
    agentMode?: {
      levels: Array<{
        level: string;
        requirement: string;
        commission: string;
        benefits: string[];
      }>;
      autoRecruit: boolean;
      autoSettle: boolean;
    };
    // 选品运营配置
    productOperation?: {
      displayMode: string;
      sortBy: string;
      filters: string[];
    };
  };
  createdAt: string;
  isDefault?: boolean;
  isFavorite?: boolean;
}

// 预设模板数据
const PRESET_TEMPLATES: SystemTemplate[] = [
  {
    id: "basic-1",
    name: "基础启动版",
    description: "适合新手快速搭建，包含基础渠道等级和简单运营工具",
    category: "basic",
    isDefault: true,
    createdAt: "2024-01-01",
    config: {
      agentMode: {
        levels: [
          { level: "普通渠道", requirement: "月销售额 ≥ ¥1w", commission: "10%", benefits: ["基础服务"] },
          { level: "银牌渠道", requirement: "月销售额 ≥ ¥5w", commission: "15%", benefits: ["优先发货", "专属客服"] },
        ],
        autoRecruit: true,
        autoSettle: true,
      },
      operationSettings: {
        autoReview: false,
        autoSettle: true,
        features: ["基础统计", "订单管理"],
      },
    },
  },
  {
    id: "advanced-1",
    name: "进阶成长版",
    description: "三级渠道体系 + 智能运营工具，适合快速扩张团队",
    category: "advanced",
    createdAt: "2024-01-02",
    config: {
      agentMode: {
        levels: [
          { level: "普通渠道", requirement: "月销售额 ≥ ¥1w", commission: "10%", benefits: ["基础服务"] },
          { level: "银牌渠道", requirement: "月销售额 ≥ ¥5w", commission: "15%", benefits: ["优先发货", "专属客服"] },
          { level: "金牌渠道", requirement: "月销售额 ≥ ¥10w", commission: "20%", benefits: ["优先发货", "专属客服", "月度奖金"] },
        ],
        autoRecruit: true,
        autoSettle: true,
      },
      operationSettings: {
        autoReview: true,
        autoSettle: true,
        features: ["高级统计", "AI分析", "自动化营销"],
      },
    },
  },
  {
    id: "premium-1",
    name: "豪华旗舰版",
    description: "多级渠道商 + 全功能运营 + AI赋能，打造完整生态系统",
    category: "premium",
    createdAt: "2024-01-03",
    config: {
      agentMode: {
        levels: [
          { level: "普通渠道", requirement: "月销售额 ≥ ¥1w", commission: "10%", benefits: ["基础服务"] },
          { level: "银牌渠道", requirement: "月销售额 ≥ ¥5w", commission: "15%", benefits: ["优先发货", "专属客服"] },
          { level: "金牌渠道", requirement: "月销售额 ≥ ¥10w", commission: "20%", benefits: ["优先发货", "专属客服", "月度奖金"] },
          { level: "钻石渠道商", requirement: "月销售额 ≥ ¥50w", commission: "25%", benefits: ["所有权益", "股权激励", "战略合作"] },
        ],
        autoRecruit: true,
        autoSettle: true,
      },
      operationSettings: {
        autoReview: true,
        autoSettle: true,
        features: ["全功能统计", "AI智能分析", "自动化营销", "数据看板", "风险预警"],
      },
    },
  },
];

interface TemplateManagerProps {
  onClose: () => void;
  onApplyTemplate: (template: SystemTemplate) => void;
  currentTemplate?: SystemTemplate;
  // 商品选择器相关
  onOpenProductPicker?: (templateId: string) => void;
  defaultTemplateId?: string | null;
  onSetDefaultTemplate?: (templateId: string | null) => void;
}

export function TemplateManager({
  onClose,
  onApplyTemplate,
  currentTemplate,
  onOpenProductPicker,
  defaultTemplateId,
  onSetDefaultTemplate,
}: TemplateManagerProps) {
  const [activeTab, setActiveTab] = useState<"preset" | "custom">("preset");
  const [customTemplates, setCustomTemplates] = useState<SystemTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<SystemTemplate | null>(null);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState("");
  const [editingTemplate, setEditingTemplate] = useState<SystemTemplate | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleApplyTemplate = (template: SystemTemplate) => {
    onApplyTemplate(template);
    onClose();
  };

  const handleSaveAsTemplate = () => {
    if (!newTemplateName.trim()) return;
    
    const newTemplate: SystemTemplate = {
      id: `custom-${Date.now()}`,
      name: newTemplateName,
      description: "基于当前配置保存的自定义模板",
      category: "custom",
      createdAt: new Date().toISOString(),
      config: currentTemplate?.config || {},
    };

    setCustomTemplates([...customTemplates, newTemplate]);
    setSaveDialogOpen(false);
    setNewTemplateName("");
  };

  const handleDeleteTemplate = (id: string) => {
    setCustomTemplates(customTemplates.filter(t => t.id !== id));
    toast.success("模板已删除");
  };

  const handleSetDefaultTemplate = (templateId: string) => {
    if (onSetDefaultTemplate) {
      onSetDefaultTemplate(templateId);
      toast.success("已设为默认模板");
    }
  };

  const handleOpenProductPicker = (templateId: string) => {
    if (onOpenProductPicker) {
      onOpenProductPicker(templateId);
      onClose();
    }
  };

  const handleEditTemplate = (template: SystemTemplate) => {
    setEditingTemplate({ ...template });
    setShowEditDialog(true);
  };

  const handleSaveEdit = () => {
    if (!editingTemplate) return;

    if (editingTemplate.category === "custom") {
      setCustomTemplates(
        customTemplates.map(t =>
          t.id === editingTemplate.id ? editingTemplate : t
        )
      );
      toast.success("模板已更新");
    }
    setShowEditDialog(false);
    setEditingTemplate(null);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "basic": return <Zap className="w-4 h-4" />;
      case "advanced": return <Star className="w-4 h-4" />;
      case "premium": return <Sparkles className="w-4 h-4" />;
      default: return <Layout className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "basic": return "from-blue-500/20 to-cyan-500/20 border-cyan-400/30";
      case "advanced": return "from-purple-500/20 to-pink-500/20 border-pink-400/30";
      case "premium": return "from-yellow-500/20 to-orange-500/20 border-yellow-400/30";
      default: return "from-gray-500/20 to-gray-600/20 border-gray-400/30";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-4xl h-[90vh] bg-black border border-[#CCFF00]/20 rounded-[32px] overflow-hidden shadow-[0_0_80px_rgba(204,255,0,0.15)] flex flex-col relative">
        {/* 背景光晕 */}
        <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-[#CCFF00] rounded-full blur-[120px] opacity-10 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-72 h-72 bg-[#CCFF00] rounded-full blur-[100px] opacity-5 pointer-events-none"></div>

        {/* Header */}
        <div className="relative z-10 p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/30 flex items-center justify-center">
                <Layout className="w-5 h-5 text-[#CCFF00]" />
              </div>
              <div>
                <h2 className="text-xl font-black text-white">模板管理中心</h2>
                <p className="text-xs text-gray-400 mt-0.5">快速应用预设配置或保存自定义模板</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all group"
            >
              <X className="w-5 h-5 text-gray-400 group-hover:text-white" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("preset")}
              className={`flex-1 px-4 py-2.5 rounded-xl font-bold text-xs transition-all ${
                activeTab === "preset"
                  ? "bg-[#CCFF00]/20 text-[#CCFF00] border border-[#CCFF00]/30"
                  : "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10"
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Star className="w-3.5 h-3.5" />
                预设模板
              </span>
            </button>
            <button
              onClick={() => setActiveTab("custom")}
              className={`flex-1 px-4 py-2.5 rounded-xl font-bold text-xs transition-all ${
                activeTab === "custom"
                  ? "bg-[#CCFF00]/20 text-[#CCFF00] border border-[#CCFF00]/30"
                  : "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10"
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Package className="w-3.5 h-3.5" />
                自定义模板 ({customTemplates.length})
              </span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 relative z-10">
          {activeTab === "preset" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PRESET_TEMPLATES.map((template) => (
                <div
                  key={template.id}
                  className={`group relative rounded-2xl border bg-gradient-to-br ${getCategoryColor(template.category)} backdrop-blur-sm p-5 cursor-pointer hover:scale-[1.02] transition-all duration-300 overflow-hidden`}
                  onClick={() => setSelectedTemplate(template)}
                >
                  {/* 悬浮网格线效果 */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `
                        linear-gradient(#CCFF00 1px, transparent 1px),
                        linear-gradient(90deg, #CCFF00 1px, transparent 1px)
                      `,
                      backgroundSize: '20px 20px',
                      opacity: 0.1,
                    }}></div>
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${
                        template.category === 'basic' ? 'from-blue-500 to-cyan-500' :
                        template.category === 'advanced' ? 'from-purple-500 to-pink-500' :
                        'from-yellow-500 to-orange-500'
                      } text-white text-[10px] font-bold flex items-center gap-1.5`}>
                        {getCategoryIcon(template.category)}
                        {template.category === 'basic' ? '基础版' :
                         template.category === 'advanced' ? '进阶版' : '豪华版'}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {template.isDefault && (
                          <div className="px-2 py-0.5 rounded-md bg-[#CCFF00]/20 border border-[#CCFF00]/30 text-[#CCFF00] text-[9px] font-bold">
                            推荐
                          </div>
                        )}
                        {onSetDefaultTemplate && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSetDefaultTemplate(template.id);
                            }}
                            className={`p-1.5 rounded-lg transition-all ${
                              defaultTemplateId === template.id
                                ? "bg-[#CCFF00] text-black"
                                : "bg-white/10 hover:bg-white/20 text-gray-400"
                            }`}
                            title={defaultTemplateId === template.id ? "默认模板" : "设为默认"}
                          >
                            <Star className={`w-3.5 h-3.5 ${defaultTemplateId === template.id ? "fill-current" : ""}`} />
                          </button>
                        )}
                      </div>
                    </div>

                    <h3 className="font-black text-base text-white mb-2">{template.name}</h3>
                    <p className="text-xs text-gray-400 mb-4 line-clamp-2">{template.description}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-[10px]">
                        <Users className="w-3 h-3 text-[#CCFF00]" />
                        <span className="text-gray-300">
                          {template.config.agentMode?.levels.length || 0}级渠道体系
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px]">
                        <Settings className="w-3 h-3 text-[#CCFF00]" />
                        <span className="text-gray-300">
                          {template.config.operationSettings?.features.length || 0}项运营功能
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApplyTemplate(template);
                        }}
                        className="flex-1 py-2.5 rounded-xl bg-[#CCFF00] hover:bg-[#CCFF00]/90 text-black font-bold text-xs transition-all group-hover:shadow-[0_0_20px_rgba(204,255,0,0.3)]"
                      >
                        立即应用
                      </button>
                      {onOpenProductPicker && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenProductPicker(template.id);
                          }}
                          className="px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
                          title="关联商品"
                        >
                          <Link className="w-4 h-4 text-white" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              {customTemplates.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                    <Package className="w-10 h-10 text-gray-600" />
                  </div>
                  <p className="text-gray-500 text-sm mb-6">暂无自定义模板</p>
                  <button
                    onClick={() => setSaveDialogOpen(true)}
                    className="px-6 py-3 rounded-xl bg-[#CCFF00]/10 hover:bg-[#CCFF00]/20 border border-[#CCFF00]/30 text-[#CCFF00] font-bold text-sm transition-all"
                  >
                    保存当前配置为模板
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {customTemplates.map((template) => (
                    <div
                      key={template.id}
                      className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 hover:bg-white/10 transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <h3 className="font-black text-base text-white">{template.name}</h3>
                          {onSetDefaultTemplate && defaultTemplateId === template.id && (
                            <Star className="w-4 h-4 text-[#CCFF00] fill-current" />
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          {onSetDefaultTemplate && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSetDefaultTemplate(template.id);
                              }}
                              className={`p-1.5 rounded-lg transition-all ${
                                defaultTemplateId === template.id
                                  ? "bg-[#CCFF00] text-black"
                                  : "bg-white/10 hover:bg-white/20 border border-white/20 text-gray-400"
                              }`}
                              title={defaultTemplateId === template.id ? "默认模板" : "设为默认"}
                            >
                              <Star className={`w-3.5 h-3.5 ${defaultTemplateId === template.id ? "fill-current" : ""}`} />
                            </button>
                          )}
                          <button
                            onClick={() => handleEditTemplate(template)}
                            className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 transition-all"
                            title="编辑模板"
                          >
                            <Edit2 className="w-3.5 h-3.5 text-blue-400" />
                          </button>
                          <button
                            onClick={() => handleDeleteTemplate(template.id)}
                            className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 transition-all"
                            title="删除模板"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-red-400" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-gray-400 mb-4">{template.description}</p>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApplyTemplate(template)}
                          className="flex-1 py-2 rounded-lg bg-[#CCFF00]/10 hover:bg-[#CCFF00]/20 border border-[#CCFF00]/30 text-[#CCFF00] font-bold text-xs transition-all"
                        >
                          应用
                        </button>
                        {onOpenProductPicker && (
                          <button
                            onClick={() => handleOpenProductPicker(template.id)}
                            className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                            title="关联商品"
                          >
                            <Link className="w-3.5 h-3.5 text-gray-400" />
                          </button>
                        )}
                        <button
                          onClick={() => {
                            const duplicated = {
                              ...template,
                              id: `custom-${Date.now()}`,
                              name: `${template.name} (副本)`,
                            };
                            setCustomTemplates([...customTemplates, duplicated]);
                            toast.success("模板已复制");
                          }}
                          className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                          title="复制模板"
                        >
                          <Copy className="w-3.5 h-3.5 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="relative z-10 p-6 border-t border-white/10 bg-black/50 backdrop-blur-sm">
          <div className="flex gap-3">
            <button
              onClick={() => setSaveDialogOpen(true)}
              className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              保存当前配置
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-[#CCFF00] hover:bg-[#CCFF00]/90 text-black font-bold text-sm transition-all"
            >
              关闭
            </button>
          </div>
        </div>

        {/* Save Dialog */}
        {saveDialogOpen && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="w-full max-w-md bg-black border border-[#CCFF00]/30 rounded-2xl p-6 mx-4">
              <h3 className="text-lg font-black text-white mb-4">保存为模板</h3>
              <input
                type="text"
                value={newTemplateName}
                onChange={(e) => setNewTemplateName(e.target.value)}
                placeholder="输入模板名称"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#CCFF00]/50 transition-all mb-4"
              />
              <div className="flex gap-3">
                <button
                  onClick={() => setSaveDialogOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-sm transition-all"
                >
                  取消
                </button>
                <button
                  onClick={handleSaveAsTemplate}
                  disabled={!newTemplateName.trim()}
                  className="flex-1 py-2.5 rounded-xl bg-[#CCFF00] hover:bg-[#CCFF00]/90 text-black font-bold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Template Detail Preview */}
        {selectedTemplate && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-40" onClick={() => setSelectedTemplate(null)}>
            <div className="w-full max-w-2xl bg-black border border-[#CCFF00]/30 rounded-2xl p-8 mx-4 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-black text-white mb-2">{selectedTemplate.name}</h3>
                  <p className="text-sm text-gray-400">{selectedTemplate.description}</p>
                </div>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="font-bold text-sm text-[#CCFF00] mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    渠道等级配置
                  </h4>
                  <div className="space-y-2">
                    {selectedTemplate.config.agentMode?.levels.map((level, i) => (
                      <div key={i} className="flex items-center justify-between text-xs">
                        <span className="text-gray-300">{level.level}</span>
                        <span className="text-white font-bold">{level.commission}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="font-bold text-sm text-[#CCFF00] mb-3 flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    运营功能
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTemplate.config.operationSettings?.features.map((feature, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[#CCFF00] text-xs font-bold">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  handleApplyTemplate(selectedTemplate);
                  setSelectedTemplate(null);
                }}
                className="w-full py-3 rounded-xl bg-[#CCFF00] hover:bg-[#CCFF00]/90 text-black font-bold text-sm transition-all"
              >
                应用此模板
              </button>
            </div>
          </div>
        )}

        {/* Template Edit Dialog */}
        {showEditDialog && editingTemplate && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50" onClick={() => setShowEditDialog(false)}>
            <div className="w-full max-w-2xl bg-black border border-[#CCFF00]/30 rounded-2xl p-8 mx-4 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-black text-white mb-2">编辑模板</h3>
                  <p className="text-sm text-gray-400">修改模板配置信息</p>
                </div>
                <button
                  onClick={() => setShowEditDialog(false)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">模板名称</label>
                  <input
                    type="text"
                    value={editingTemplate.name}
                    onChange={(e) => setEditingTemplate({ ...editingTemplate, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#CCFF00]/50 transition-all"
                    placeholder="输入模板名称"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">模板描述</label>
                  <textarea
                    value={editingTemplate.description}
                    onChange={(e) => setEditingTemplate({ ...editingTemplate, description: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#CCFF00]/50 transition-all resize-none"
                    rows={3}
                    placeholder="输入模板描述"
                  />
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="font-bold text-sm text-[#CCFF00] mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    渠道等级配置
                  </h4>
                  <div className="space-y-3">
                    {editingTemplate.config.agentMode?.levels.map((level, i) => (
                      <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-300 font-bold">{level.level}</span>
                          <input
                            type="text"
                            value={level.commission}
                            onChange={(e) => {
                              const newLevels = [...(editingTemplate.config.agentMode?.levels || [])];
                              newLevels[i] = { ...newLevels[i], commission: e.target.value };
                              setEditingTemplate({
                                ...editingTemplate,
                                config: {
                                  ...editingTemplate.config,
                                  agentMode: {
                                    ...editingTemplate.config.agentMode!,
                                    levels: newLevels,
                                  },
                                },
                              });
                            }}
                            className="w-20 px-2 py-1 rounded-lg bg-white/10 border border-white/20 text-white text-xs text-right focus:outline-none focus:border-[#CCFF00]/50"
                          />
                        </div>
                        <input
                          type="text"
                          value={level.requirement}
                          onChange={(e) => {
                            const newLevels = [...(editingTemplate.config.agentMode?.levels || [])];
                            newLevels[i] = { ...newLevels[i], requirement: e.target.value };
                            setEditingTemplate({
                              ...editingTemplate,
                              config: {
                                ...editingTemplate.config,
                                agentMode: {
                                  ...editingTemplate.config.agentMode!,
                                  levels: newLevels,
                                },
                              },
                            });
                          }}
                          className="w-full px-2 py-1 rounded-lg bg-white/10 border border-white/20 text-white text-xs focus:outline-none focus:border-[#CCFF00]/50"
                          placeholder="要求"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowEditDialog(false)}
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-sm transition-all"
                >
                  取消
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 py-3 rounded-xl bg-[#CCFF00] hover:bg-[#CCFF00]/90 text-black font-bold text-sm transition-all"
                >
                  保存修改
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
