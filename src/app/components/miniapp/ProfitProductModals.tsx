import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Settings, Grid, List, Plus, Filter, ArrowUpDown, X, ChevronDown } from "lucide-react";
import { toast } from "sonner";

interface ProfitProductModalsProps {
  showProductExceptionConfig: boolean;
  setShowProductExceptionConfig: (v: boolean) => void;
  productExceptions: { [productId: string]: any };
  setProductExceptions: (v: any) => void;
  productConfigTab: "all" | "default" | "custom";
  setProductConfigTab: (v: "all" | "default" | "custom") => void;
  productSearchQuery: string;
  setProductSearchQuery: (v: string) => void;
  productCategoryFilter: string;
  setProductCategoryFilter: (v: any) => void;
  currentPage: number;
  setCurrentPage: (v: any) => void;
  itemsPerPage: number;
  setItemsPerPage: (v: number) => void;
  productViewMode: "card" | "table";
  setProductViewMode: (v: "card" | "table") => void;
  profitTemplates: { [templateId: string]: any };
  setProfitTemplates: (v: any) => void;
  selectedTemplateId: string | null;
  setSelectedTemplateId: (v: string | null) => void;
  showTemplateManager: boolean;
  setShowTemplateManager: (v: boolean) => void;
  showTemplateSelector: boolean;
  setShowTemplateSelector: (v: boolean) => void;
  selectedProductForTemplate: string | null;
  setSelectedProductForTemplate: (v: string | null) => void;
  showProductPicker: boolean;
  setShowProductPicker: (v: boolean) => void;
  productPickerTemplateId: string | null;
  setProductPickerTemplateId: (v: string | null) => void;
  productPickerSearch: string;
  setProductPickerSearch: (v: string) => void;
  productPickerCategory: string;
  setProductPickerCategory: (v: any) => void;
  productPickerDraft: { [pid: string]: string | null };
  setProductPickerDraft: (v: any) => void;
  expandedBundles: Set<string>;
  setExpandedBundles: (v: any) => void;
  editingProduct: string | null;
  setEditingProduct: (v: string | null) => void;
  editingProductLevel: "G1" | "G2" | "G3" | "G4" | "G5" | null;
  setEditingProductLevel: (v: any) => void;
  editingField: "percentage" | "amount" | null;
  setEditingField: (v: any) => void;
  showProfitEditor: boolean;
  setShowProfitEditor: (v: boolean) => void;
  editingTagsProductId: string | null;
  setEditingTagsProductId: (v: string | null) => void;
  showTagEditor: boolean;
  setShowTagEditor: (v: boolean) => void;
  purchaseProducts?: any[];
}

export function ProfitProductModals({
  showProductExceptionConfig,
  setShowProductExceptionConfig,
  productExceptions,
  setProductExceptions,
  productConfigTab,
  setProductConfigTab,
  productSearchQuery,
  setProductSearchQuery,
  productCategoryFilter,
  setProductCategoryFilter,
  currentPage,
  setCurrentPage,
  itemsPerPage,
  setItemsPerPage,
  productViewMode,
  setProductViewMode,
  profitTemplates,
  setProfitTemplates,
  selectedTemplateId,
  setSelectedTemplateId,
  showTemplateManager,
  setShowTemplateManager,
  showTemplateSelector,
  setShowTemplateSelector,
  selectedProductForTemplate,
  setSelectedProductForTemplate,
  showProductPicker,
  setShowProductPicker,
  productPickerTemplateId,
  setProductPickerTemplateId,
  productPickerSearch,
  setProductPickerSearch,
  productPickerCategory,
  setProductPickerCategory,
  productPickerDraft,
  setProductPickerDraft,
  expandedBundles,
  setExpandedBundles,
  editingProduct,
  setEditingProduct,
  editingProductLevel,
  setEditingProductLevel,
  editingField,
  setEditingField,
  showProfitEditor,
  setShowProfitEditor,
  editingTagsProductId,
  setEditingTagsProductId,
  showTagEditor,
  setShowTagEditor,
  purchaseProducts = [],
}: ProfitProductModalsProps) {
  // State must be declared before derived values that depend on them
  const [tagInput, setTagInput] = useState("");
  const [pickerSortBy, setPickerSortBy] = useState<"default" | "name" | "assigned" | "profit" | "price">("default");
  const [pickerAssignFilter, setPickerAssignFilter] = useState<"all" | "assigned" | "default" | "other" | "unassigned">("all");
  const [activeAssocMenuId, setActiveAssocMenuId] = useState<string | null>(null);
  const [isTemplateEditMode, setIsTemplateEditMode] = useState(false);
  const [defaultTemplateId, setDefaultTemplateId] = useState<string | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [confirmDialogConfig, setConfirmDialogConfig] = useState<{
    title: string;
    message: string;
    onConfirm: () => void;
  } | null>(null);
  const [showNewTemplateDialog, setShowNewTemplateDialog] = useState(false);
  const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);
  const [customConfigProductId, setCustomConfigProductId] = useState<string | null>(null);
  const [newTemplateForm, setNewTemplateForm] = useState({
    name: "",
    config: {
      G1: { percentage: 50, amount: 50 },
      G2: { percentage: 40, amount: 40 },
      G3: { percentage: 30, amount: 30 },
      G4: { percentage: 20, amount: 20 },
      G5: { percentage: 10, amount: 10 }
    }
  });
  const templateLevels = [
    { id: "G1", role: "总裁" },
    { id: "G2", role: "总监" },
    { id: "G3", role: "主席" },
    { id: "G4", role: "经理" },
    { id: "G5", role: "专员" },
  ] as const;
  const templateConfigPresets = [
    {
      label: "高利润",
      hint: "G4/G5 50%",
      config: {
        G1: { percentage: 80, amount: 80 },
        G2: { percentage: 60, amount: 60 },
        G3: { percentage: 40, amount: 40 },
        G4: { percentage: 30, amount: 30 },
        G5: { percentage: 20, amount: 20 },
      },
    },
    {
      label: "中利润",
      hint: "G4/G5 30%",
      config: {
        G1: { percentage: 50, amount: 50 },
        G2: { percentage: 40, amount: 40 },
        G3: { percentage: 30, amount: 30 },
        G4: { percentage: 20, amount: 20 },
        G5: { percentage: 10, amount: 10 },
      },
    },
    {
      label: "低利润",
      hint: "G4/G5 25%",
      config: {
        G1: { percentage: 30, amount: 30 },
        G2: { percentage: 25, amount: 25 },
        G3: { percentage: 20, amount: 20 },
        G4: { percentage: 15, amount: 15 },
        G5: { percentage: 10, amount: 10 },
      },
    },
  ];
  const formatG1G5ConfigSummary = (config: any) =>
    templateLevels.map(({ id }) => `${id} ${config?.[id]?.percentage ?? 0}%`).join(" / ");
  const formatG1G5AmountSummary = (config: any) =>
    templateLevels.map(({ id }) => `${id} ¥${config?.[id]?.amount ?? 0}`).join(" / ");

  const toggleBundleExpanded = (productId: string) => {
    setExpandedBundles((prev: Set<string>) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  };

  const setBundleItemInheritance = (
    productId: string,
    itemId: string,
    inheritConfig: boolean,
  ) => {
    const product = productExceptions[productId];
    if (!product?.bundleItems) return;
    const bundleItems = product.bundleItems.map((item: any) =>
      item.id === itemId
        ? {
            ...item,
            inheritConfig,
            profitConfig: inheritConfig
              ? { ...product.profitConfig }
              : item.profitConfig || { ...product.profitConfig },
          }
        : item,
    );
    setProductExceptions({
      ...productExceptions,
      [productId]: {
        ...product,
        bundleItems,
        templateId: null,
      },
    });
  };

  const syncBundleItemsToParent = (productId: string) => {
    const product = productExceptions[productId];
    if (!product?.bundleItems) return;
    setProductExceptions({
      ...productExceptions,
      [productId]: {
        ...product,
        bundleItems: product.bundleItems.map((item: any) => ({
          ...item,
          inheritConfig: true,
          profitConfig: { ...product.profitConfig },
        })),
      },
    });
    toast.success("已同步套餐分润到全部子品");
  };

  const selectedTemplateProduct = selectedProductForTemplate
    ? productExceptions[selectedProductForTemplate]
    : null;
  const activeAssocTemplate = activeAssocMenuId ? profitTemplates[activeAssocMenuId] : null;
  const activeAssocProductCount = activeAssocMenuId
    ? Object.values(productExceptions).filter((p: any) => p.templateId === activeAssocMenuId).length
    : 0;

  const applyTemplateToSelectedProduct = (templateId: string) => {
    if (!selectedProductForTemplate || !selectedTemplateProduct) return;
    const template = profitTemplates[templateId];
    if (!template) return;
    setProductExceptions({
      ...productExceptions,
      [selectedProductForTemplate]: {
        ...selectedTemplateProduct,
        templateId,
        profitConfig: { ...template.config },
      },
    });
    setShowTemplateSelector(false);
    toast.success(`已进入特殊模式：${template.name}`);
  };

  const setSelectedProductCustomMode = () => {
    if (!selectedProductForTemplate || !selectedTemplateProduct) return;
    setProductExceptions({
      ...productExceptions,
      [selectedProductForTemplate]: {
        ...selectedTemplateProduct,
        templateId: "custom",
      },
    });
    setShowTemplateSelector(false);
    setCustomConfigProductId(selectedProductForTemplate);
    toast.success("已进入单独配置模式");
  };

  const restoreSelectedProductDefaultMode = () => {
    if (!selectedProductForTemplate || !selectedTemplateProduct) return;
    setProductExceptions({
      ...productExceptions,
      [selectedProductForTemplate]: {
        ...selectedTemplateProduct,
        templateId: null,
      },
    });
    setShowTemplateSelector(false);
    toast.success("已恢复默认模式");
  };

  // Derived values for picker
  const pickerTemplate = productPickerTemplateId ? profitTemplates[productPickerTemplateId] : null;
  const pickerCategories = ["全部", "门槛品", "引流品", "利润品", "组合产品", "其他"] as const;
  const getPickerProductRetailPrice = (product: any) =>
    Number(product.retailPrice || product.price || product.marketPrice || product.salePrice || product.suggestedRetail || product.dropshipPrice || 0);
  const getPickerProductCostPrice = (product: any) =>
    Number(product.bulkPrice || product.cost || product.purchasePrice || product.sourceOriginalPrice || product.wholesalePrice || 0);
  const getPickerProductUnitProfit = (product: any) =>
    Math.max(0, Number(product.unitProfit || getPickerProductRetailPrice(product) - getPickerProductCostPrice(product)));
  const filteredPickerProducts = Object.entries(productExceptions)
    .filter(([pid, p]: [string, any]) => {
      const keyword = productPickerSearch.trim().toLowerCase();
      const searchableText = [
        p.name,
        p.serialNumber,
        p.sku,
        p.category,
        p.productType,
        p.supplier,
        p.supplierName,
        p.sourceMode,
        p.supplyMethod,
        ...(Array.isArray(p.supplyMethods) ? p.supplyMethods : []),
        ...(Array.isArray(p.tags) ? p.tags : []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchSearch = !keyword || searchableText.includes(keyword);
      const matchCat = productPickerCategory === "全部" || p.category === productPickerCategory;
      const draftTemplateId = productPickerDraft[pid];
      const isAssigned = draftTemplateId === productPickerTemplateId;
      const isDefault = !draftTemplateId;
      const isOther = Boolean(draftTemplateId) && draftTemplateId !== productPickerTemplateId;
      const matchAssign =
        pickerAssignFilter === "all" ||
        (pickerAssignFilter === "assigned" && isAssigned) ||
        (pickerAssignFilter === "default" && isDefault) ||
        (pickerAssignFilter === "other" && isOther) ||
        (pickerAssignFilter === "unassigned" && !isAssigned);
      return matchSearch && matchCat && matchAssign;
    })
    .sort(([aPid, aP]: [string, any], [bPid, bP]: [string, any]) => {
      if (pickerSortBy === "name") return (aP.name as string).localeCompare(bP.name as string);
      if (pickerSortBy === "profit") return getPickerProductUnitProfit(bP) - getPickerProductUnitProfit(aP);
      if (pickerSortBy === "price") return getPickerProductRetailPrice(bP) - getPickerProductRetailPrice(aP);
      if (pickerSortBy === "assigned") {
        const aAssigned = productPickerDraft[aPid] === productPickerTemplateId ? 1 : 0;
        const bAssigned = productPickerDraft[bPid] === productPickerTemplateId ? 1 : 0;
        return bAssigned - aAssigned;
      }
      return 0;
    });
  const pickerAssignedCount = Object.values(productPickerDraft).filter((tid) => tid === productPickerTemplateId).length;
  const pickerTotalCount = Object.keys(productExceptions).length;
  const pickerDefaultCount = Object.values(productPickerDraft).filter((tid) => !tid).length;
  const pickerOtherSpecialCount = Object.values(productPickerDraft).filter((tid) => Boolean(tid) && tid !== productPickerTemplateId).length;
  const pickerUnassignedCount = pickerTotalCount - pickerAssignedCount;
  const pickerStatusFilters: Array<{ id: "all" | "assigned" | "default" | "other" | "unassigned"; label: string; count: number }> = [
    { id: "all", label: "全部", count: pickerTotalCount },
    { id: "assigned", label: "已选当前", count: pickerAssignedCount },
    { id: "default", label: "默认模式", count: pickerDefaultCount },
    ...(pickerOtherSpecialCount > 0 ? [{ id: "other" as const, label: "其他特殊", count: pickerOtherSpecialCount }] : []),
    { id: "unassigned", label: "未选当前", count: pickerUnassignedCount },
  ];
  const pickerSortLabels: Record<typeof pickerSortBy, string> = {
    default: "默认排序",
    name: "名称排序",
    assigned: "已选优先",
    profit: "利润优先",
    price: "价格优先",
  };
  const pickerAllSelected = filteredPickerProducts.length > 0 && filteredPickerProducts.every(([pid]) => productPickerDraft[pid] === productPickerTemplateId);

  return (
    <>
      {/* 商品例外配置弹窗 */}
      <AnimatePresence>
        {showProductExceptionConfig && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#F5F7F9] z-50 flex flex-col overflow-hidden"
          >
            {/* 黄绿色Header */}
            <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30 px-4 pt-3 pb-6">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

              {/* Tab栏 */}
              <div className="relative z-10 flex bg-black/10 p-1 rounded-[14px] mb-3">
                {[
                  { id: "all", label: "全部商品", count: Object.keys(productExceptions).length },
                  { id: "default", label: "默认模式", count: Object.values(productExceptions).filter((p: any) => p.templateId === null).length },
                  { id: "custom", label: "特殊模式", count: Object.values(productExceptions).filter((p: any) => p.templateId !== null).length },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setProductConfigTab(tab.id as any)}
                    className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${
                      productConfigTab === tab.id
                        ? "bg-black text-[#CCFF00] shadow-sm"
                        : "text-black/40 hover:text-black/60"
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                ))}
              </div>
              <div className="relative z-10 mb-2 rounded-xl bg-black/10 px-3 py-2">
                <div className="text-[9px] font-bold leading-relaxed text-black/60">
                  默认模式沿用平台当前分润模板；进入特殊模式后，可为单品或组合商品单独选择模板、调整分润与子品继承规则。
                </div>
              </div>

              {/* 搜索和筛选栏 - 进货采购风格 */}
              <div className="relative z-10">
                <div className="bg-black/10 p-2 rounded-[14px] flex items-center gap-2">
                  {/* 搜索框 */}
                  <div className="flex-1 bg-white rounded-[8px] h-7 flex items-center shadow-sm px-3">
                    <Search className="w-2.5 h-2.5 text-gray-400 mr-1.5 shrink-0" />
                    <input
                      type="text"
                      placeholder="搜索商品名称、编号..."
                      value={productSearchQuery}
                      onChange={(e) => setProductSearchQuery(e.target.value)}
                      className="flex-1 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
                    />
                    {productSearchQuery && (
                      <button onClick={() => setProductSearchQuery("")} className="text-gray-300 hover:text-gray-500 ml-1 text-[10px] shrink-0">✕</button>
                    )}
                  </div>
                  {/* 排序按钮 */}
                  <button
                    className="h-7 w-7 rounded-[8px] flex items-center justify-center shadow-sm bg-white text-gray-700 hover:text-black transition-all shrink-0"
                    title="排序"
                  >
                    <ArrowUpDown className="w-2.5 h-2.5" />
                  </button>
                  {/* 筛选按钮 - 点击清除当前分类筛选 */}
                  <button
                    onClick={() => setProductCategoryFilter("全部" as any)}
                    className={`h-7 w-7 rounded-[8px] flex items-center justify-center shadow-sm transition-all shrink-0 relative ${productCategoryFilter !== "全部" ? "bg-black text-[#CCFF00]" : "bg-black text-[#CCFF00] hover:bg-gray-800"}`}
                    title={productCategoryFilter !== "全部" ? `当前：${productCategoryFilter}（点击清除）` : "筛选"}
                  >
                    <Filter className="w-2.5 h-2.5" />
                    {productCategoryFilter !== "全部" && (
                      <div className="absolute -top-0.5 -right-0.5 min-w-[14px] h-3.5 px-1 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-[7px] font-bold text-white leading-none">1</span>
                      </div>
                    )}
                  </button>
                  {/* 模板管理 */}
                  <button
                    onClick={() => setShowTemplateManager(true)}
                    className="h-7 w-7 rounded-[8px] flex items-center justify-center shadow-sm bg-white text-gray-700 hover:text-black transition-all shrink-0"
                    title="模板管理"
                  >
                    <Plus className="w-2.5 h-2.5" />
                  </button>
                </div>
                {/* 分类筛选胶囊 */}
                <div className="flex gap-1 mt-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  {(["全部", "门槛品", "引流品", "利润品", "组合产品", "其他"] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setProductCategoryFilter(cat as any)}
                      className={`shrink-0 px-2.5 py-1 rounded-full text-[9px] font-bold transition-all whitespace-nowrap ${
                        productCategoryFilter === cat
                          ? "bg-black text-[#CCFF00]"
                          : "bg-black/10 text-black/60 hover:bg-black/20 hover:text-black"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto bg-[#F5F7F9]">
              <div className="flex-1 overflow-y-auto px-[16px] py-[0px] m-[0px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {(() => {
                  const filteredProducts = Object.entries(productExceptions).filter(([, p]: [string, any]) => {
                    if (productSearchQuery && !(p.name as string).toLowerCase().includes(productSearchQuery.toLowerCase()) && !(p.serialNumber as string).toLowerCase().includes(productSearchQuery.toLowerCase())) return false;
                    if (productConfigTab === "default" && p.templateId !== null) return false;
                    if (productConfigTab === "custom" && p.templateId === null) return false;
                    if (productCategoryFilter !== "全部" && p.category !== productCategoryFilter) return false;
                    return true;
                  });

                  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
                  const startIndex = (currentPage - 1) * itemsPerPage;
                  const endIndex = startIndex + itemsPerPage;
                  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

                  if (filteredProducts.length === 0) {
                    return (
                      <div className="bg-white rounded-xl p-8 text-center mx-4 mt-4">
                        <div className="text-gray-400 text-[13px] font-medium">暂无商品</div>
                      </div>
                    );
                  }

                  return (
                    <>
                      {/* Sticky分页控件 */}
                      <div className="sticky top-0 z-10 bg-[#F5F7F9] flex items-center justify-between px-1 pt-1 pb-2">
                        <div className="text-[10px] font-bold text-gray-400">
                          {productConfigTab === "default"
                            ? "默认模式商品"
                            : productConfigTab === "custom"
                            ? "特殊模式商品"
                            : "全部商品"} ({filteredProducts.length})
                          {totalPages > 1 && (
                            <span className="ml-2 text-gray-300">第{currentPage}/{totalPages}页</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <select
                            value={itemsPerPage}
                            onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                            className="h-5 px-1.5 pr-5 rounded text-[9px] font-bold bg-white text-black border border-gray-200 hover:border-black shadow-sm appearance-none cursor-pointer"
                            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath fill='%23666' d='M5 6L3 4h4z'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 2px center", backgroundSize: "10px" }}
                          >
                            <option value={5}>5条</option>
                            <option value={10}>10条</option>
                            <option value={20}>20条</option>
                            <option value={50}>50条</option>
                          </select>
                          <div className="w-px h-4 bg-gray-300 mx-0.5"></div>
                          <button onClick={() => setCurrentPage((prev: number) => Math.max(1, prev - 1))} disabled={currentPage === 1} className={`w-5 h-5 rounded text-[10px] font-bold transition-all flex items-center justify-center ${currentPage === 1 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-white text-black border border-gray-200 hover:border-black shadow-sm"}`}>←</button>
                          <div className="flex items-center gap-0.5">
                            <input type="number" min={1} max={totalPages} value={currentPage} onChange={(e) => { const val = Number(e.target.value); if (val >= 1 && val <= totalPages) setCurrentPage(val); }} className="w-6 h-4 px-0.5 rounded text-[9px] font-bold text-center bg-white text-black border-[0.5px] border-black shadow-md" />
                            <span className="text-[8px] text-gray-500">/ {totalPages}</span>
                          </div>
                          <button onClick={() => setCurrentPage((prev: number) => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages} className={`w-5 h-5 rounded text-[10px] font-bold transition-all flex items-center justify-center ${currentPage === totalPages ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-white text-black border border-gray-200 hover:border-black shadow-sm"}`}>→</button>
                          <div className="w-px h-4 bg-gray-300 mx-0.5"></div>
                          <button onClick={() => setProductViewMode("card")} className={`w-5 h-5 rounded flex items-center justify-center transition-all ${productViewMode === "card" ? "bg-black text-[#CCFF00]" : "text-gray-400 hover:text-black"}`}><Grid className="w-3.5 h-3.5" /></button>
                          <button onClick={() => setProductViewMode("table")} className={`w-5 h-5 rounded flex items-center justify-center transition-all ${productViewMode === "table" ? "bg-black text-[#CCFF00]" : "text-gray-400 hover:text-black"}`}><List className="w-3.5 h-3.5" /></button>
                        </div>
                      </div>

                      {/* 商品展示区域 */}
                      {productViewMode === "card" ? (
                        <div className="space-y-3 pb-20">
                          {paginatedProducts.map(([productId, product]: [string, any], index) => {
                            const typeLabel =
                              product.productType === "组合产品"
                                ? "组合商品"
                                : product.productType === "单品" || product.productType === "实物商品" || product.productType === "normal" || product.productType === "physical"
                                  ? "普通实物"
                                  : product.productType || "普通实物";
                            const sourceLabel =
                              product.sourceLabel ||
                              product.auditSource ||
                              product.platformLabel ||
                              product.originLabel ||
                              "生态";
                            const displayDate = product.date || product.createdAt || product.listedAt || "上品 24年01月15日";
                            const retailPrice = product.retailPrice || product.salePrice || product.price || product.marketPrice || 399;
                            const bulkPrice = product.bulkPrice || product.cost || product.purchasePrice || product.supplyPrice || Math.round(retailPrice * 0.62);
                            const dropshipPrice = product.dropshipPrice || product.distributionPrice || bulkPrice;
                            const purchaseMargin = retailPrice ? Math.max(0, Math.round(((retailPrice - bulkPrice) / retailPrice) * 100)) : 0;
                            const distributableProfit = Math.max(0, retailPrice - bulkPrice);

                            return (
                              <motion.div
                                key={productId}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.04 }}
                                className="rounded-xl bg-white px-3 py-2 shadow-sm border border-gray-100"
                              >
                                <div className="mb-1.5 flex items-center justify-between gap-2">
                                  <div className="flex min-w-0 items-center gap-1.5">
                                    <span className="shrink-0 rounded-[3px] bg-[#CCFF00] px-1.5 py-0.5 text-[8px] font-black leading-none text-black">
                                      #{String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className="truncate font-mono text-[10px] font-bold text-gray-400">
                                      {product.serialNumber || product.itemNumber || productId}
                                    </span>
                                    <span className="text-[8px] font-bold text-gray-400">·</span>
                                    <span className="shrink-0 text-[10px] font-bold text-purple-600">{sourceLabel}</span>
                                    <span className="shrink-0 text-[10px] font-bold text-gray-400">
                                      {displayDate}
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedProductForTemplate(productId);
                                      setShowTemplateSelector(true);
                                    }}
                                    className={`flex h-6 shrink-0 items-center rounded-full px-2.5 text-[9px] font-black ${
                                      product.templateId === null
                                        ? "bg-[#CCFF00] text-black"
                                        : "bg-black text-[#CCFF00]"
                                    }`}
                                  >
                                    {product.templateId === null ? "默认模式" : "特殊模式"}
                                  </button>
                                </div>

                                <div className="flex gap-2.5">
                                  <div className="relative h-[66px] w-[66px] shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                                    {product.image ? (
                                      <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                                    ) : (
                                      <div className="flex h-full w-full items-center justify-center text-[9px] font-bold text-gray-300">无图</div>
                                    )}
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    <h3 className="line-clamp-2 text-[14px] font-black leading-tight text-gray-950">
                                      {product.name}
                                    </h3>

                                    <div className="mt-1 flex items-center gap-1">
                                      <span className="inline-flex h-[17px] items-center rounded-[4px] bg-black px-1.5 text-[8px] font-black leading-none text-[#CCFF00]">
                                        {typeLabel}
                                      </span>
                                      {product.productType === "组合产品" && product.bundleItems?.length > 0 && (
                                        <span className="inline-flex h-[17px] items-center rounded-[4px] border border-gray-200 bg-white px-1.5 text-[8px] font-bold leading-none text-gray-600">
                                          {product.bundleItems.length} 子品
                                        </span>
                                      )}
                                    </div>

                                    <div className="mt-1.5 flex items-end justify-between gap-2">
                                      <div className="flex min-w-[52px] flex-col items-start gap-1">
                                        <div className="flex items-center gap-1">
                                          <span className="rounded-[4px] border border-black bg-[#CCFF00] px-1 py-0.5 text-[8px] font-black leading-none text-black shadow-[1px_1px_0_black]">进货价</span>
                                          <span className="rounded-[3px] bg-black px-1 py-0.5 text-[7px] font-black leading-none text-[#CCFF00]">~ {purchaseMargin}%</span>
                                        </div>
                                        <span className="font-mono text-[15px] font-black leading-none text-black">¥{bulkPrice}</span>
                                      </div>
                                      <div className="flex min-w-[52px] flex-col items-center gap-1">
                                        <span className="rounded-[4px] border border-black bg-[#CCFF00] px-1 py-0.5 text-[8px] font-black leading-none text-black shadow-[1px_1px_0_black]">代发价</span>
                                        <span className="font-mono text-[15px] font-black leading-none text-black">¥{dropshipPrice}</span>
                                      </div>
                                      <div className="flex min-w-[44px] flex-col items-end gap-1">
                                        <span className="text-[9px] font-black leading-none text-gray-500">成交价</span>
                                        <span className="font-mono text-[13px] font-black leading-none text-gray-500">¥{retailPrice}</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {product.productType === "组合产品" && product.bundleItems?.length > 0 && (
                                  <div className="mt-2.5 border-t border-gray-100 pt-2">
                                    <div className="flex items-center justify-between gap-2">
                                      <button
                                        type="button"
                                        onClick={() => toggleBundleExpanded(productId)}
                                        className="flex min-w-0 items-center gap-1.5 text-left"
                                      >
                                        <ChevronDown
                                          className={`h-3.5 w-3.5 text-gray-500 transition-transform ${
                                            expandedBundles.has(productId) ? "rotate-180" : ""
                                          }`}
                                        />
                                        <span className="text-[10px] font-black text-gray-900">组合配置</span>
                                        <span className="text-[8px] font-bold text-gray-400">
                                          继承 {product.bundleItems.filter((item: any) => item.inheritConfig).length} · 单独 {product.bundleItems.filter((item: any) => !item.inheritConfig).length}
                                        </span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => syncBundleItemsToParent(productId)}
                                        className="shrink-0 rounded-lg bg-gray-100 px-2 py-1 text-[8px] font-black text-gray-600"
                                      >
                                        全部继承
                                      </button>
                                    </div>
                                    {expandedBundles.has(productId) && (
                                      <div className="mt-2 space-y-1">
                                        {product.bundleItems.map((item: any) => {
                                          const itemConfig = item.inheritConfig
                                            ? product.profitConfig
                                            : item.profitConfig || product.profitConfig;
                                          return (
                                            <div key={item.id} className="flex items-center justify-between gap-2 rounded-lg bg-gray-50 px-2 py-1.5">
                                              <div className="min-w-0">
                                                <div className="truncate text-[10px] font-black text-gray-900">
                                                  {item.name}
                                                  <span className="ml-1 text-[8px] font-bold text-gray-400">x{item.quantity}</span>
                                                </div>
                                                <div className="text-[8px] font-bold text-gray-400">
                                                  G4 {itemConfig.G4?.percentage}% · G5 {itemConfig.G5?.percentage}%
                                                </div>
                                              </div>
                                              <button
                                                type="button"
                                                onClick={() => setBundleItemInheritance(productId, item.id, !item.inheritConfig)}
                                                className={`shrink-0 rounded-full px-2 py-1 text-[8px] font-black ${
                                                  item.inheritConfig ? "bg-[#CCFF00] text-black" : "bg-white text-gray-600 border border-gray-200"
                                                }`}
                                              >
                                                {item.inheritConfig ? "继承" : "单独"}
                                              </button>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>
                                )}

                                <div className="mt-2 overflow-x-auto border-t border-gray-100 pt-1.5">
                                  <div className="mb-1 flex items-center gap-1 text-[8px] font-bold text-gray-400">
                                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#6d8a00]" />
                                    核心分润配置（单件利润=¥{distributableProfit} × 分润比）
                                  </div>
                                  <table className="w-full table-fixed">
                                    <thead>
                                      <tr>
                                        <th className="w-[68px] pb-1 text-left text-[9px] font-bold text-gray-500"></th>
                                        {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                                          const roleName = level === "G1" ? "总裁" : level === "G2" ? "总监" : level === "G3" ? "主席" : level === "G4" ? "经理" : "专员";
                                          return (
                                            <th key={level} className="pb-1 text-center text-[9px] font-bold text-gray-500">
                                              <span className="whitespace-nowrap">{level} {roleName}</span>
                                            </th>
                                          );
                                        })}
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr className="border-t border-gray-100">
                                        <td className="py-1 pr-1 text-[9px] font-bold text-gray-600 whitespace-nowrap">分润比</td>
                                        {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                                          const config = product.profitConfig[level];
                                          return (
                                            <td
                                              key={level}
                                              className="cursor-pointer rounded py-1 text-center text-[11px] font-black text-black transition-colors hover:bg-[#CCFF00]/20 active:bg-[#CCFF00]/30"
                                              onClick={() => { setEditingProduct(productId); setEditingProductLevel(level); setEditingField("percentage"); setShowProfitEditor(true); }}
                                            >
                                              {config.percentage}%
                                            </td>
                                          );
                                        })}
                                      </tr>
                                      <tr className="border-t border-gray-100">
                                        <td className="py-1 pr-1 text-[9px] font-bold text-gray-600 whitespace-nowrap">利润/预估</td>
                                        {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                                          const config = product.profitConfig[level];
                                          const estMonthlyEarning = (4000 * config.percentage / 100).toFixed(0);
                                          const unitProfit = Math.round(distributableProfit * config.percentage / 100);
                                          return (
                                            <td
                                              key={level}
                                              className="cursor-pointer rounded py-1 text-center transition-colors hover:bg-[#CCFF00]/20 active:bg-[#CCFF00]/30"
                                              onClick={() => { setEditingProduct(productId); setEditingProductLevel(level); setEditingField("amount"); setShowProfitEditor(true); }}
                                            >
                                              <div className="text-[11px] font-black leading-none text-[#6d8a00]">¥{unitProfit}</div>
                                              <div className="mt-0.5 text-[7px] font-bold leading-none text-gray-400">月¥{estMonthlyEarning}</div>
                                            </td>
                                          );
                                        })}
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      ) : (
                        /* 列表视图 */
                        <div className="bg-white rounded-xl overflow-hidden pb-20">
                          <div className="grid grid-cols-12 gap-2 px-3 py-2 bg-[#F5F7F9] border-b border-gray-200">
                            <div className="col-span-4 text-[10px] font-bold text-gray-600">商品信息</div>
                            <div className="col-span-2 text-[10px] font-bold text-gray-600 text-center">分润模式</div>
                            <div className="col-span-5 text-[10px] font-bold text-gray-600 text-center">分润配置</div>
                            <div className="col-span-1 text-[10px] font-bold text-gray-600 text-center">操作</div>
                          </div>
                          <div className="divide-y divide-gray-100">
                            {paginatedProducts.map(([productId, product]: [string, any], index) => (
                              <motion.div key={productId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.02 }} className="grid grid-cols-12 gap-2 px-3 py-2.5 hover:bg-[#F5F7F9] transition-colors">
                                <div className="col-span-4 flex items-center gap-2">
                                  <img src={product.image} alt={product.name} className="w-10 h-10 rounded-md object-cover flex-shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-[11px] font-bold text-black truncate">{product.name}</div>
                                    <div className="text-[9px] text-gray-500">{product.serialNumber}</div>
                                  </div>
                                </div>
                                <div className="col-span-2 flex items-center justify-center">
                                  {product.templateId === null ? (
                                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[9px] font-bold rounded">默认模式</span>
                                  ) : (
                                    <span className="px-2 py-0.5 bg-black text-[#CCFF00] text-[9px] font-bold rounded truncate max-w-full">{product.templateId === "custom" ? "单独配置" : profitTemplates[product.templateId]?.name || "单独配置"}</span>
                                  )}
                                </div>
                                <div className="col-span-5 flex items-center justify-center gap-1">
                                  {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                                    const config = product.profitConfig[level];
                                    return (
                                      <div key={level} className="flex-1 bg-[#F5F7F9] rounded px-1 py-1 text-center">
                                        <div className="text-[8px] text-gray-500 font-bold">{level}</div>
                                        <div className="text-[10px] font-black text-black">{config.percentage}%</div>
                                      </div>
                                    );
                                  })}
                                </div>
                                <div className="col-span-1 flex items-center justify-center">
                                  <button onClick={() => { setSelectedProductForTemplate(productId); setShowTemplateSelector(true); }} className="px-2 py-1 bg-black text-[#CCFF00] rounded text-[9px] font-bold active:scale-95 transition-transform">{product.templateId === null ? "特殊" : "设置"}</button>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 模式快速选择 */}
      <AnimatePresence>
        {showTemplateSelector && selectedProductForTemplate && selectedTemplateProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] flex items-center justify-center bg-black/25 px-5"
            onClick={() => setShowTemplateSelector(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.16 }}
              className="w-full max-w-[340px] overflow-hidden rounded-[18px] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.22)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="border-b border-gray-100 px-3.5 py-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-[14px] font-black text-gray-950">选择分润模式</h2>
                    <p className="mt-0.5 truncate text-[9px] font-bold text-gray-400">
                      {selectedTemplateProduct.name}
                    </p>
                  </div>
                  <button onClick={() => setShowTemplateSelector(false)} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 active:bg-gray-200">
                    <X className="h-3.5 w-3.5 text-gray-700" />
                  </button>
                </div>
              </div>

              <div className="max-h-[62vh] overflow-y-auto px-3.5 py-3">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={setSelectedProductCustomMode}
                    className={`rounded-xl border p-2.5 text-left active:bg-gray-50 ${
                      selectedTemplateProduct.templateId === "custom"
                        ? "border-[#CCFF00] bg-[#F8FFE8]"
                        : "border-gray-100 bg-white"
                    }`}
                  >
                    <div className="text-[12px] font-black text-gray-950">单独配置</div>
                    <div className="mt-0.5 text-[9px] font-bold text-gray-500">保留当前比例，可逐项调整</div>
                  </button>
                  <button
                    type="button"
                    onClick={restoreSelectedProductDefaultMode}
                    disabled={selectedTemplateProduct.templateId === null}
                    className={`rounded-xl border p-2.5 text-left ${
                      selectedTemplateProduct.templateId === null
                        ? "border-[#CCFF00] bg-[#F8FFE8] text-gray-950"
                        : "border-gray-100 bg-white text-gray-950 active:bg-gray-50"
                    }`}
                  >
                    <div className="text-[12px] font-black">默认模式</div>
                    <div className="mt-0.5 text-[9px] font-bold opacity-70">沿用平台默认模板</div>
                  </button>
                </div>

                <div className="mb-1.5 mt-3 flex items-center justify-between">
                  <div className="text-[11px] font-black text-gray-950">特殊模板</div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowTemplateSelector(false);
                      setShowTemplateManager(true);
                    }}
                    className="rounded-lg bg-black px-2 py-1 text-[8px] font-black text-[#CCFF00]"
                  >
                    管理模板
                  </button>
                </div>

                <div className="space-y-1">
                {Object.entries(profitTemplates).map(([templateId, template]: [string, any]) => {
                  const productCount = Object.values(productExceptions).filter((p: any) => p.templateId === templateId).length;
                  const isCurrent = selectedTemplateProduct.templateId === templateId;
                  return (
                    <button
                      key={templateId}
                      type="button"
                      onClick={() => applyTemplateToSelectedProduct(templateId)}
                      className={`w-full rounded-xl border px-2.5 py-2 text-left transition-all active:scale-[0.99] ${
                        isCurrent
                          ? "border-[#CCFF00] bg-white ring-2 ring-[#CCFF00]/40"
                          : "border-transparent bg-white active:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <div className="truncate text-[12px] font-black text-gray-950">{template.name}</div>
                            {isCurrent && (
                              <span className="shrink-0 rounded-full bg-black px-1.5 py-0.5 text-[8px] font-black text-[#CCFF00]">当前</span>
                            )}
                          </div>
                          <div className="mt-1 rounded-lg bg-[#F5F7F9] px-2 py-1 text-[8px] font-black leading-relaxed text-gray-500">
                            {formatG1G5ConfigSummary(template.config)}
                          </div>
                          <div className="mt-0.5 text-[8px] font-bold text-gray-400">
                            {productCount} 个商品 · {formatG1G5AmountSummary(template.config)}
                          </div>
                        </div>
                        <span className="shrink-0 rounded-lg bg-[#CCFF00] px-2 py-1 text-[8px] font-black text-black">
                          选择
                        </span>
                      </div>
                    </button>
                  );
                })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 商品单独配置抽屉 */}
      <AnimatePresence>
        {customConfigProductId && productExceptions[customConfigProductId] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[72] flex items-end justify-center bg-black/45"
            onClick={() => setCustomConfigProductId(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="flex max-h-[82vh] w-full flex-col overflow-hidden rounded-t-[28px] bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const product = productExceptions[customConfigProductId];
                const productConfig = product.profitConfig || {
                  G1: { percentage: 40, amount: 40 },
                  G2: { percentage: 30, amount: 30 },
                  G3: { percentage: 20, amount: 20 },
                  G4: { percentage: 6, amount: 6 },
                  G5: { percentage: 4, amount: 4 },
                };
                const totalPercentage = templateLevels.reduce((sum, { id }) => sum + (productConfig[id]?.percentage || 0), 0);
                const totalAmount = templateLevels.reduce((sum, { id }) => sum + (productConfig[id]?.amount || 0), 0);

                return (
                  <>
                    <div className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-4 py-4">
                      <div>
                        <h3 className="text-[17px] font-black text-gray-950">单独配置商品分润</h3>
                        <div className="mt-1 text-[9px] font-bold text-gray-400">
                          该配置只影响当前商品，不改变模板
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCustomConfigProductId(null)}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600 active:bg-gray-200"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 py-3">
                      <div className="mb-3 rounded-2xl bg-[#F5F7F9] p-3">
                        <div className="flex items-center gap-2.5">
                          <img src={product.image} alt={product.name} className="h-12 w-12 shrink-0 rounded-xl object-cover" />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-[13px] font-black text-black">{product.name}</div>
                            <div className="mt-0.5 text-[10px] font-bold text-gray-400">{product.serialNumber || product.itemNumber || customConfigProductId}</div>
                          </div>
                          <span className="shrink-0 rounded-full bg-black px-2 py-1 text-[9px] font-black text-[#CCFF00]">
                            单独配置
                          </span>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          <div className="rounded-xl bg-white px-3 py-2">
                            <div className="text-[8px] font-black text-gray-400">分润比合计</div>
                            <div className="mt-0.5 text-[14px] font-black text-black">{totalPercentage}%</div>
                          </div>
                          <div className="rounded-xl bg-white px-3 py-2">
                            <div className="text-[8px] font-black text-gray-400">单件利润合计</div>
                            <div className="mt-0.5 text-[14px] font-black text-[#6d8a00]">¥{totalAmount}</div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 rounded-2xl bg-[#F5F7F9] p-2">
                        {templateLevels.map(({ id, role }) => {
                          const config = productConfig[id] || { percentage: 0, amount: 0 };
                          return (
                            <div key={id} className="grid grid-cols-[64px_1fr_1fr] items-center gap-2 rounded-xl bg-white px-2 py-2">
                              <div>
                                <div className="text-[11px] font-black leading-none text-black">{id} {role}</div>
                                <div className="mt-1 text-[8px] font-bold text-gray-400">当前等级</div>
                              </div>
                              <label className="min-w-0">
                                <span className="mb-1 block text-[8px] font-black text-gray-400">分润比</span>
                                <div className="flex h-8 items-center rounded-lg border border-gray-100 bg-[#F8FAFC] px-2 focus-within:border-[#CCFF00]">
                                  <input
                                    type="number"
                                    value={config.percentage}
                                    onChange={(e) => {
                                      const value = parseInt(e.target.value) || 0;
                                      setProductExceptions({
                                        ...productExceptions,
                                        [customConfigProductId]: {
                                          ...product,
                                          templateId: "custom",
                                          profitConfig: {
                                            ...productConfig,
                                            [id]: { ...config, percentage: value },
                                          },
                                        },
                                      });
                                    }}
                                    className="w-full bg-transparent text-center text-[13px] font-black text-black outline-none"
                                  />
                                  <span className="text-[10px] font-bold text-gray-400">%</span>
                                </div>
                              </label>
                              <label className="min-w-0">
                                <span className="mb-1 block text-[8px] font-black text-gray-400">单件利润</span>
                                <div className="flex h-8 items-center rounded-lg border border-gray-100 bg-[#F8FAFC] px-2 focus-within:border-[#CCFF00]">
                                  <span className="text-[10px] font-bold text-gray-400">¥</span>
                                  <input
                                    type="number"
                                    value={config.amount}
                                    onChange={(e) => {
                                      const value = parseInt(e.target.value) || 0;
                                      setProductExceptions({
                                        ...productExceptions,
                                        [customConfigProductId]: {
                                          ...product,
                                          templateId: "custom",
                                          profitConfig: {
                                            ...productConfig,
                                            [id]: { ...config, amount: value },
                                          },
                                        },
                                      });
                                    }}
                                    className="w-full bg-transparent text-center text-[13px] font-black text-gray-700 outline-none"
                                  />
                                </div>
                              </label>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-3 rounded-2xl border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-bold leading-relaxed text-blue-700">
                        保存后商品卡会显示“单独配置”，并按这里的 G1-G5 配置计算利润/预估。
                      </div>
                    </div>

                    <div className="grid shrink-0 grid-cols-[1fr_1.5fr] gap-2 border-t border-gray-100 bg-white px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setCustomConfigProductId(null)}
                        className="h-12 rounded-2xl bg-gray-100 text-[12px] font-black text-gray-700 active:bg-gray-200"
                      >
                        取消
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCustomConfigProductId(null);
                          toast.success("已保存单独配置");
                        }}
                        className="h-12 rounded-2xl bg-black text-[12px] font-black text-[#CCFF00] shadow-sm active:scale-[0.98]"
                      >
                        保存单独配置
                      </button>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 模板管理弹窗 */}
      <AnimatePresence>
        {showTemplateManager && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#F5F7F9] z-[60] flex flex-col overflow-hidden">
            <div className="bg-[#CCFF00] rounded-b-[26px] shadow-sm relative overflow-hidden shrink-0 z-30 px-4 pt-3 pb-4">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-[18px] font-black text-black">分润模板管理</h2>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-black px-2 py-0.5 text-[9px] font-black text-[#CCFF00]">
                        {Object.keys(profitTemplates).length} 个模板
                      </span>
                      <span className="rounded-full bg-black/10 px-2 py-0.5 text-[9px] font-black text-black">
                        特殊商品 {Object.values(productExceptions).filter((p: any) => p.templateId).length} 个
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setShowTemplateManager(false);
                      setIsTemplateEditMode(false);
                    }}
                    className="w-7 h-7 shrink-0 bg-black/10 rounded-xl flex items-center justify-center hover:bg-black/20 transition-colors"
                  >
                    <X className="w-4 h-4 text-black" />
                  </button>
                </div>
                <div className="mt-3 rounded-[12px] bg-black/10 px-3 py-2 text-[9px] font-bold leading-relaxed text-black/70">
                  默认商品沿用平台模板；特殊商品可单独套用模板并调整分润，编辑模式下可改名、删除和设置默认基准。
                </div>
              </div>
            </div>
              <div className="flex-1 overflow-y-auto px-4 py-3 bg-[#F5F7F9]">
                <div className="flex gap-2 mb-3">
                  <button
                    onClick={() => {
                      // 重置表单为默认值
                      setEditingTemplateId(null);
                      setNewTemplateForm({
                        name: "",
                        config: {
                          G1: { percentage: 50, amount: 50 },
                          G2: { percentage: 40, amount: 40 },
                          G3: { percentage: 30, amount: 30 },
                          G4: { percentage: 20, amount: 20 },
                          G5: { percentage: 10, amount: 10 }
                        }
                      });
                      setShowNewTemplateDialog(true);
                    }}
                    className="flex-1 py-2.5 bg-black text-[#CCFF00] rounded-xl text-[12px] font-bold hover:bg-gray-900 transition-colors shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    新增模板
                  </button>
                  <button
                    onClick={() => setIsTemplateEditMode(!isTemplateEditMode)}
                    className={`px-4 py-2.5 rounded-xl text-[12px] font-bold transition-all shadow-sm ${
                      isTemplateEditMode
                        ? "bg-[#CCFF00] text-black hover:bg-[#b8e600]"
                        : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {isTemplateEditMode ? "完成" : "编辑"}
                  </button>
                </div>
                <div className="space-y-2.5">
                  {Object.entries(profitTemplates).map(([templateId, template]: [string, any]) => {
                    const productCount = Object.values(productExceptions).filter((p: any) => p.templateId === templateId).length;
                    const isSelected = selectedTemplateId === templateId;
                    const isDefaultTemplate = defaultTemplateId === templateId;
                    const totalProfit = (["G1", "G2", "G3", "G4", "G5"] as const).reduce((sum, level) => sum + (template.config[level]?.amount || 0), 0);
                    return (
                      <div
                        key={templateId}
                        onClick={() => {
                          if (isTemplateEditMode) {
                            // 编辑模式：点击卡片设为默认模式基准
                            setDefaultTemplateId(templateId);
                            toast.success(`已将「${template.name}」设为默认模式基准`);
                          } else {
                            // 普通模式：点击卡片选中模板
                            setSelectedTemplateId(templateId);
                          }
                        }}
                        className={`relative bg-white rounded-2xl overflow-hidden transition-all cursor-pointer ${
                          isTemplateEditMode && isDefaultTemplate
                            ? "border-2 border-[#CCFF00] shadow-lg shadow-[#CCFF00]/20"
                            : isTemplateEditMode
                            ? "border-2 border-gray-200 hover:border-[#CCFF00] hover:shadow-lg"
                            : isSelected
                            ? "border-2 border-[#CCFF00] shadow-lg shadow-[#CCFF00]/20"
                            : "border-2 border-gray-100 hover:border-gray-300 hover:shadow-md"
                        }`}
                      >
                        <div className={`absolute left-0 top-0 bottom-0 w-1.5 transition-colors ${
                          isTemplateEditMode
                            ? (isDefaultTemplate ? "bg-[#CCFF00]" : "bg-transparent")
                            : (isSelected ? "bg-[#CCFF00]" : "bg-transparent")
                        }`} />
                        {((isTemplateEditMode && isDefaultTemplate) || (!isTemplateEditMode && isSelected)) && (
                          <div className="absolute inset-0 bg-gradient-to-br from-[#CCFF00]/5 to-transparent pointer-events-none" />
                        )}
                        <div className="p-2.5">
                          <div className="flex items-start gap-2 mb-2">
                            <div className="flex items-center gap-1.5 flex-1 min-w-0">
                              <span className="text-sm font-bold text-gray-900 shrink-0">{template.name}</span>
                              {isDefaultTemplate && <span className="shrink-0 text-[9px] font-bold bg-black text-[#CCFF00] px-1.5 py-0.5 rounded-full">默认模式</span>}
                              <span className="shrink-0 rounded-full bg-gray-100 px-1.5 py-0.5 text-[8px] font-black text-gray-500">
                                {productCount} 商品
                              </span>
                              <span className="shrink-0 rounded-full bg-[#F7FFE8] px-1.5 py-0.5 text-[8px] font-black text-[#5F7F00]">
                                G1-G5
                              </span>
                              <span className="shrink-0 rounded-full bg-gray-100 px-1.5 py-0.5 text-[8px] font-black text-gray-500">
                                ¥{totalProfit}
                              </span>
                            </div>
                            {isTemplateEditMode && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setEditingTemplateId(templateId);
                                  setNewTemplateForm({
                                    name: template.name,
                                    config: {
                                      G1: { ...template.config.G1 },
                                      G2: { ...template.config.G2 },
                                      G3: { ...template.config.G3 },
                                      G4: { ...template.config.G4 },
                                      G5: { ...template.config.G5 },
                                    },
                                  });
                                  setShowNewTemplateDialog(true);
                                }}
                                className="shrink-0 text-[9px] px-2 py-1 text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-gray-300 rounded-lg transition-colors font-bold"
                              >
                                编辑配置
                              </button>
                            )}
                            <div className="relative shrink-0">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveAssocMenuId(activeAssocMenuId === templateId ? null : templateId);
                                }}
                                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[9px] font-bold bg-[#CCFF00] text-black hover:bg-[#b8e600] transition-colors shadow-sm"
                              >
                                配置商品
                                {productCount > 0 && (
                                  <span className="bg-black text-[#CCFF00] rounded-full px-1.5 text-[8px] font-black leading-4 min-w-[16px] text-center">{productCount}</span>
                                )}
                              </button>
                            </div>
                            {isTemplateEditMode && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setConfirmDialogConfig({
                                    title: "删除分润模板",
                                    message: `确定删除「${template.name}」模板？\n使用此模板的 ${productCount} 个商品将恢复为默认模式。`,
                                    onConfirm: () => {
                                    const updated = { ...profitTemplates };
                                    delete updated[templateId];
                                    setProfitTemplates(updated);
                                    const updatedProducts = { ...productExceptions };
                                    Object.keys(updatedProducts).forEach((pid) => {
                                      if (updatedProducts[pid].templateId === templateId) updatedProducts[pid].templateId = null;
                                    });
                                    setProductExceptions(updatedProducts);
                                    if (selectedTemplateId === templateId) setSelectedTemplateId(null);
                                    if (defaultTemplateId === templateId) setDefaultTemplateId(null);
                                    toast.success("已删除模板");
                                    }
                                  });
                                  setShowConfirmDialog(true);
                                }}
                                className="shrink-0 text-[9px] px-2 py-1 text-red-500 hover:bg-red-50 border border-red-200 hover:border-red-300 rounded-lg transition-colors font-bold"
                              >
                                删除
                              </button>
                            )}
                          </div>
                          {isTemplateEditMode && !isDefaultTemplate && (
                            <div className="mb-1.5 text-[9px] font-bold text-gray-400">
                              点击卡片设为默认模式基准
                            </div>
                          )}
                          <div className="mb-1.5 rounded-lg bg-[#F8FAFC] px-2 py-1.5 text-[9px] font-black leading-relaxed text-gray-500">
                            {formatG1G5ConfigSummary(template.config)}
                          </div>
                          <div className="bg-[#F5F7F9] rounded-lg p-2 overflow-x-auto">
                            <table className="w-full">
                              <thead>
                                <tr>
                                  <th className="text-[9px] font-bold text-gray-500 text-left pb-1"></th>
                                  {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                                    const roleName = level === "G1" ? "总裁" : level === "G2" ? "总监" : level === "G3" ? "主席" : level === "G4" ? "经理" : "专员";
                                    return (
                                      <th key={level} className="text-[9px] font-bold text-gray-500 text-center pb-1 px-1">
                                        <div className="flex items-center justify-center gap-0.5"><span>{level}</span><span className="text-[8px] font-medium text-gray-400">{roleName}</span></div>
                                      </th>
                                    );
                                  })}
                                </tr>
                              </thead>
                              <tbody>
                                <tr className="border-t border-gray-200">
                                  <td className="text-[9px] font-bold text-gray-600 py-1 pr-2 whitespace-nowrap">分润比</td>
                                  {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                                    const config = template.config[level];
                                    return (
                                      <td key={level} className="text-center py-1 px-1">
                                        <div className="flex items-baseline justify-center gap-0.5">
                                          <span className="w-8 text-center text-[10px] font-black text-black">{config.percentage}</span>
                                          <span className="text-[8px] text-gray-400">%</span>
                                        </div>
                                      </td>
                                    );
                                  })}
                                </tr>
                                <tr className="border-t border-gray-200">
                                  <td className="text-[9px] font-bold text-gray-600 py-1 pr-2 whitespace-nowrap">单件利润</td>
                                  {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                                    const config = template.config[level];
                                    return (
                                      <td key={level} className="text-center py-1 px-1">
                                        <div className="flex items-baseline justify-center gap-0.5">
                                          <span className="text-[8px] text-gray-400">¥</span>
                                          <span className="w-8 text-center text-[10px] font-bold text-gray-700">{config.amount}</span>
                                        </div>
                                      </td>
                                    );
                                  })}
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <AnimatePresence>
                {activeAssocMenuId && activeAssocTemplate && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-[90] flex items-center justify-center bg-black/25 px-5"
                    onClick={() => setActiveAssocMenuId(null)}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: 8 }}
                      transition={{ duration: 0.16 }}
                      className="w-full max-w-[330px] overflow-hidden rounded-[18px] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.22)]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="border-b border-gray-100 px-3.5 py-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-[14px] font-black text-gray-950">配置特殊商品</div>
                            <div className="mt-0.5 flex items-center gap-1.5 text-[9px] font-bold text-gray-400">
                              <span className="truncate">{activeAssocTemplate.name}</span>
                              <span>·</span>
                              <span>{activeAssocProductCount} 个商品</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveAssocMenuId(null)}
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 active:bg-gray-200"
                          >
                            <X className="h-3.5 w-3.5 text-gray-700" />
                          </button>
                        </div>
                      </div>

                      <div className="p-3">
                        <button
                          type="button"
                          onClick={() => {
                            const draft: { [pid: string]: string | null } = {};
                            Object.entries(productExceptions).forEach(([pid, p]: [string, any]) => { draft[pid] = p.templateId; });
                            setProductPickerDraft(draft);
                            setProductPickerTemplateId(activeAssocMenuId);
                            setProductPickerSearch("");
                            setProductPickerCategory("全部");
                            setActiveAssocMenuId(null);
                            setShowProductPicker(true);
                          }}
                          className="flex w-full items-center justify-between rounded-xl bg-[#F8FFE8] px-3 py-2.5 text-left active:bg-[#EEFFD0]"
                        >
                          <div>
                            <div className="text-[12px] font-black text-gray-950">手动选择商品</div>
                            <div className="mt-0.5 text-[9px] font-bold text-gray-500">进入商品列表逐个选择或移除</div>
                          </div>
                          <span className="rounded-lg bg-[#CCFF00] px-2 py-1 text-[8px] font-black text-black">推荐</span>
                        </button>

                        <div className="mt-2 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const templateId = activeAssocMenuId;
                              const template = activeAssocTemplate;
                              setActiveAssocMenuId(null);
                              const alreadyAssigned = purchaseProducts.filter((p: any) => {
                                const pid = p.id || p.serialNumber;
                                return pid && productExceptions[pid]?.templateId && productExceptions[pid]?.templateId !== templateId;
                              }).length;
                              setConfirmDialogConfig({
                                title: "确认全部进入特殊模式",
                                message: alreadyAssigned > 0
                                  ? `即将让全部 ${purchaseProducts.length} 个商品进入「${template.name}」特殊模式。\n其中 ${alreadyAssigned} 个商品已在其他特殊模板中，将被替换。\n\n是否确认？`
                                  : `即将让全部 ${purchaseProducts.length} 个商品进入「${template.name}」特殊模式。\n\n是否确认？`,
                                onConfirm: () => {
                                  const updated = { ...productExceptions };
                                  purchaseProducts.forEach((p: any) => {
                                    const pid = p.id || p.serialNumber;
                                    if (pid) updated[pid] = { ...(updated[pid] || {}), templateId };
                                  });
                                  setProductExceptions(updated);
                                  toast.success(`已将全部 ${purchaseProducts.length} 个商品设为特殊模式`);
                                }
                              });
                              setShowConfirmDialog(true);
                            }}
                            className="rounded-xl border border-gray-100 bg-white px-3 py-2.5 text-left active:bg-gray-50"
                          >
                            <div className="text-[11px] font-black text-gray-950">全部商品</div>
                            <div className="mt-0.5 text-[8px] font-bold text-gray-400">全部套用模板</div>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const templateId = activeAssocMenuId;
                              setActiveAssocMenuId(null);
                              const updated = { ...productExceptions };
                              let count = 0;
                              purchaseProducts.forEach((p: any) => {
                                const pid = p.id || p.serialNumber;
                                if (pid && !updated[pid]?.templateId) {
                                  updated[pid] = { ...(updated[pid] || {}), templateId };
                                  count++;
                                }
                              });
                              setProductExceptions(updated);
                              toast.success(`已将 ${count} 个默认模式商品设为特殊模式`);
                            }}
                            className="rounded-xl border border-gray-100 bg-white px-3 py-2.5 text-left active:bg-gray-50"
                          >
                            <div className="text-[11px] font-black text-gray-950">默认商品</div>
                            <div className="mt-0.5 text-[8px] font-bold text-gray-400">只处理未配置商品</div>
                          </button>
                        </div>

                        {activeAssocProductCount > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              const templateId = activeAssocMenuId;
                              const productCount = activeAssocProductCount;
                              setActiveAssocMenuId(null);
                              setConfirmDialogConfig({
                                title: "确认恢复默认模式",
                                message: `即将把此模板下的 ${productCount} 个商品恢复为默认模式。\n\n是否确认？`,
                                onConfirm: () => {
                                  const updated = { ...productExceptions };
                                  Object.keys(updated).forEach((pid) => {
                                    if (updated[pid]?.templateId === templateId) updated[pid] = { ...updated[pid], templateId: null };
                                  });
                                  setProductExceptions(updated);
                                  toast.success("已恢复为默认模式");
                                }
                              });
                              setShowConfirmDialog(true);
                            }}
                            className="mt-2 w-full rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-left text-[10px] font-black text-red-500 active:bg-red-100"
                          >
                            将该模板下商品恢复默认模式
                          </button>
                        )}
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 商品选择弹层 */}
      <AnimatePresence>
        {showProductPicker && pickerTemplate && (
          <motion.div key="product-picker-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#F5F7F9] z-[75] flex flex-col overflow-hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col overflow-hidden">
              {/* 黄绿色Header - 与进货采购/分润模板一致 */}
              <div className="bg-[#CCFF00] rounded-b-[28px] shadow-sm relative overflow-hidden shrink-0 z-30 px-4 pt-3 pb-3">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[18px] font-black text-black">选择特殊商品</h3>
                      <span className="text-[9px] text-black/70 bg-black/10 px-2 py-0.5 rounded-full font-bold">{pickerTemplate.name}</span>
                    </div>
                    <button onClick={() => setShowProductPicker(false)} className="w-7 h-7 bg-black/10 rounded-xl flex items-center justify-center hover:bg-black/20 transition-colors">
                      <X className="w-4 h-4 text-black" />
                    </button>
                  </div>

                  {/* 统计信息 */}
                  <div className="bg-black/10 backdrop-blur-sm rounded-[14px] p-2 mb-2">
                    <div className="flex items-center gap-1.5 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                      <span className="shrink-0 rounded-full bg-white/45 px-2 py-1 text-[9px] font-bold text-black/70">共 <span className="font-black text-black">{pickerTotalCount}</span></span>
                      <span className="shrink-0 rounded-full bg-white/45 px-2 py-1 text-[9px] font-bold text-black/70">显示 <span className="font-black text-black">{filteredPickerProducts.length}</span></span>
                      <span className="shrink-0 rounded-full bg-white/45 px-2 py-1 text-[9px] font-bold text-black/70">已选 <span className="font-black text-black">{pickerAssignedCount}</span></span>
                      <span className="shrink-0 rounded-full bg-white/45 px-2 py-1 text-[9px] font-bold text-black/70">默认 <span className="font-black text-black">{pickerDefaultCount}</span></span>
                      <button onClick={() => { const next = { ...productPickerDraft }; filteredPickerProducts.forEach(([pid]) => { next[pid] = pickerAllSelected ? null : productPickerTemplateId; }); setProductPickerDraft(next); }} className="ml-auto shrink-0 text-[9px] font-black text-black hover:text-black/70 px-2.5 py-1 bg-white/70 hover:bg-white rounded-full transition-colors">{pickerAllSelected ? "取消当前" : "全选当前"}</button>
                    </div>
                  </div>
                  {/* 搜索和筛选栏 - 集成在Header内 */}
                  <div className="bg-black/10 p-2 rounded-[14px] flex items-center gap-2">
                    {/* 搜索框 */}
                    <div className="flex-1 bg-white rounded-[9px] h-8 flex items-center shadow-sm px-3">
                      <Search className="w-2.5 h-2.5 text-gray-400 mr-1.5 shrink-0" />
                      <input type="text" value={productPickerSearch} onChange={(e) => setProductPickerSearch(e.target.value)} placeholder="搜名称/编号/品类/供货方式..." className="flex-1 text-[9px] bg-transparent border-none outline-none text-black placeholder-gray-400" />
                      {productPickerSearch && (
                        <button onClick={() => setProductPickerSearch("")} className="text-gray-300 hover:text-gray-500 ml-1 text-[10px]">✕</button>
                      )}
                    </div>
                    {/* 排序按钮 */}
                    <button
                      onClick={() => setPickerSortBy(pickerSortBy === "default" ? "profit" : pickerSortBy === "profit" ? "price" : pickerSortBy === "price" ? "assigned" : pickerSortBy === "assigned" ? "name" : "default")}
                      className="h-8 w-8 rounded-[9px] flex items-center justify-center shadow-sm bg-white text-gray-700 hover:text-black transition-all relative shrink-0"
                      title={pickerSortLabels[pickerSortBy]}
                    >
                      <ArrowUpDown className="w-2.5 h-2.5" />
                      {pickerSortBy !== "default" && (
                        <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#CCFF00] rounded-full border border-black" />
                      )}
                    </button>
                    {/* 筛选按钮 */}
                    <button
                      onClick={() => setPickerAssignFilter("all")}
                      className={`h-8 w-8 rounded-[9px] flex items-center justify-center shadow-sm transition-all shrink-0 relative ${pickerAssignFilter !== "all" ? "bg-white text-black" : "bg-black text-[#CCFF00] hover:bg-gray-800"}`}
                      title="清除状态筛选"
                    >
                      <Filter className="w-2.5 h-2.5" />
                      {pickerAssignFilter !== "all" && (
                        <div className="absolute -top-0.5 -right-0.5 min-w-[14px] h-3.5 px-1 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-[7px] font-bold text-white leading-none">1</span>
                        </div>
                      )}
                    </button>
                  </div>

                  {/* 状态筛选优先，分类作为辅助 */}
                  <div className="flex gap-1 mt-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {pickerStatusFilters.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setPickerAssignFilter(item.id)}
                        className={`shrink-0 px-2.5 py-1 rounded-full text-[9px] font-black transition-all whitespace-nowrap ${
                          pickerAssignFilter === item.id
                            ? "bg-black text-[#CCFF00]"
                            : "bg-white/45 text-black/65 hover:bg-white/70 hover:text-black"
                        }`}
                      >
                        {item.label} <span className={pickerAssignFilter === item.id ? "text-[#CCFF00]" : "text-black/45"}>{item.count}</span>
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-1 mt-1 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {pickerCategories.map((cat) => {
                      const count = cat === "全部" ? Object.keys(productExceptions).length : Object.values(productExceptions).filter((p: any) => p.category === cat).length;
                      return (
                        <button
                          key={cat}
                          onClick={() => setProductPickerCategory(cat)}
                          className={`shrink-0 px-2.5 py-1 rounded-full text-[9px] font-bold transition-all whitespace-nowrap ${
                            productPickerCategory === cat
                              ? "bg-black/80 text-[#CCFF00]"
                              : "bg-black/10 text-black/55 hover:bg-black/20 hover:text-black"
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 筛选状态提示条 - 移到Header外 */}
              {(pickerSortBy !== "default" || pickerAssignFilter !== "all") && (
                <div className="px-4 pb-2 shrink-0">
                  <div className="flex items-center gap-1.5">
                    {pickerSortBy !== "default" && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white text-gray-600 rounded-full text-[9px] font-bold shadow-sm">
                        排序：{pickerSortLabels[pickerSortBy]}
                        <button onClick={() => setPickerSortBy("default")} className="text-gray-400 hover:text-gray-700">✕</button>
                      </span>
                    )}
                    {pickerAssignFilter !== "all" && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-black text-[#CCFF00] rounded-full text-[9px] font-bold shadow-sm">
                        {pickerAssignFilter === "assigned" ? "已选当前" : pickerAssignFilter === "default" ? "默认模式" : pickerAssignFilter === "other" ? "其他特殊" : "未选当前"}
                        <button onClick={() => setPickerAssignFilter("all")} className="text-[#CCFF00]/70 hover:text-[#CCFF00]">✕</button>
                      </span>
                    )}
                  </div>
                </div>
              )}
              {/* 商品列表区域 */}
              <div className="flex-1 overflow-y-auto px-4 py-2 bg-[#F5F7F9]">
                {filteredPickerProducts.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                    <svg className="w-12 h-12 mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                    <span className="text-[12px] font-medium">没有找到商品</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredPickerProducts.map(([pid, product]: [string, any]) => {
                      const isAssignedToThis = productPickerDraft[pid] === productPickerTemplateId;
                      const draftTemplateId = productPickerDraft[pid];
                      const otherTemplateName = draftTemplateId && draftTemplateId !== productPickerTemplateId ? (profitTemplates[draftTemplateId]?.name || "其他模板") : null;
                      const currentTemplateName = isAssignedToThis ? pickerTemplate.name : otherTemplateName;
                      const categoryLabel = product.category || product.productType || "其他";
                      const catColors: Record<string, string> = { "门槛品": "bg-blue-50 text-blue-600", "引流品": "bg-orange-50 text-orange-600", "利润品": "bg-green-50 text-green-700", "组合产品": "bg-purple-50 text-purple-600", "其他": "bg-gray-50 text-gray-500" };
                      const retailPrice = product.retailPrice || product.salePrice || product.price || product.marketPrice || 0;
                      const bulkPrice = product.bulkPrice || product.cost || product.purchasePrice || product.supplyPrice || Math.round(retailPrice * 0.62);
                      const dropshipPrice = product.dropshipPrice || product.distributionPrice || bulkPrice;
                      const purchaseMargin = retailPrice ? Math.max(0, Math.round(((retailPrice - bulkPrice) / retailPrice) * 100)) : 0;
                      const unitProfit = Math.max(0, Math.round(retailPrice - bulkPrice));
                      const displayProfitConfig = isAssignedToThis && pickerTemplate?.config ? pickerTemplate.config : product.profitConfig;
                      const g4g5Ratio = (displayProfitConfig?.G4?.percentage || 0) + (displayProfitConfig?.G5?.percentage || 0);
                      const sourceLabel = product.sourceLabel || product.auditSource || product.platformLabel || product.originLabel || "生态";
                      const displayDate = product.date || product.createdAt || product.listedAt || "上品 24年01月15日";
                      const typeLabel =
                        product.productType === "组合产品"
                          ? "组合商品"
                          : product.productType === "单品" || product.productType === "实物商品" || product.productType === "normal" || product.productType === "physical"
                            ? "普通实物"
                            : product.productType || categoryLabel;
                      return (
                        <div
                          key={pid}
                          onClick={() => setProductPickerDraft((prev: any) => ({ ...prev, [pid]: isAssignedToThis ? null : productPickerTemplateId }))}
                          className={`rounded-xl px-3 py-2 cursor-pointer transition-all ${
                            isAssignedToThis
                              ? "bg-[#FBFFF2] border-2 border-[#CCFF00] shadow-md"
                              : "bg-white border border-gray-100 shadow-sm"
                          }`}
                        >
                          <div className="mb-1.5 flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-1.5">
                              <span className="shrink-0 rounded-[3px] bg-[#CCFF00] px-1.5 py-0.5 text-[8px] font-black leading-none text-black">
                                #{String(filteredPickerProducts.findIndex(([itemPid]) => itemPid === pid) + 1).padStart(2, "0")}
                              </span>
                              <span className="truncate font-mono text-[10px] font-bold text-gray-400">
                                {product.serialNumber || product.itemNumber || pid}
                              </span>
                              <span className="text-[8px] font-bold text-gray-400">·</span>
                              <span className="shrink-0 text-[10px] font-bold text-purple-600">{sourceLabel}</span>
                              <span className="shrink-0 text-[10px] font-bold text-gray-400">{displayDate}</span>
                            </div>
                            <span className={`flex h-6 shrink-0 items-center rounded-full px-2.5 text-[9px] font-black ${
                              isAssignedToThis ? "bg-black text-[#CCFF00]" : "bg-[#CCFF00] text-black"
                            }`}>
                              {isAssignedToThis ? "已选当前" : "选入模板"}
                            </span>
                          </div>

                          <div className="flex gap-2.5">
                            <div className="relative h-[66px] w-[66px] shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                              {product.image ? (
                                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-[9px] font-bold text-gray-300">无图</div>
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <h3 className="line-clamp-2 text-[14px] font-black leading-tight text-gray-950">
                                {product.name}
                              </h3>

                              <div className="mt-1 flex items-center gap-1">
                                <span className="inline-flex h-[17px] items-center rounded-[4px] bg-black px-1.5 text-[8px] font-black leading-none text-[#CCFF00]">
                                  {typeLabel}
                                </span>
                                <span className={`inline-flex h-[17px] items-center rounded-[4px] px-1.5 text-[8px] font-black leading-none ${catColors[categoryLabel] || "bg-gray-50 text-gray-500"}`}>
                                  {categoryLabel}
                                </span>
                              </div>

                              <div className="mt-1.5 flex items-end justify-between gap-2">
                                <div className="flex min-w-[52px] flex-col items-start gap-1">
                                  <div className="flex items-center gap-1">
                                    <span className="rounded-[4px] border border-black bg-[#CCFF00] px-1 py-0.5 text-[8px] font-black leading-none text-black shadow-[1px_1px_0_black]">进货价</span>
                                    <span className="rounded-[3px] bg-black px-1 py-0.5 text-[7px] font-black leading-none text-[#CCFF00]">~ {purchaseMargin}%</span>
                                  </div>
                                  <span className="font-mono text-[15px] font-black leading-none text-black">¥{bulkPrice}</span>
                                </div>
                                <div className="flex min-w-[52px] flex-col items-center gap-1">
                                  <span className="rounded-[4px] border border-black bg-[#CCFF00] px-1 py-0.5 text-[8px] font-black leading-none text-black shadow-[1px_1px_0_black]">代发价</span>
                                  <span className="font-mono text-[15px] font-black leading-none text-black">¥{dropshipPrice}</span>
                                </div>
                                <div className="flex min-w-[44px] flex-col items-end gap-1">
                                  <span className="text-[9px] font-black leading-none text-gray-500">成交价</span>
                                  <span className="font-mono text-[13px] font-black leading-none text-gray-500">¥{retailPrice}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-2 overflow-x-auto border-t border-gray-100 pt-1.5">
                            <div className="mb-1 flex items-center justify-between gap-2">
                              <div className="flex min-w-0 items-center gap-1 text-[8px] font-bold text-gray-400">
                                <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#6d8a00]" />
                                <span className="truncate">
                                  {currentTemplateName ? `特殊模式：${currentTemplateName}` : "默认模式：沿用平台默认模板"}
                                </span>
                              </div>
                              <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${
                                isAssignedToThis ? "bg-[#CCFF00] text-black" : "bg-gray-50 text-gray-400"
                              }`}>
                                {isAssignedToThis ? "本次选中" : "点击选择"}
                              </span>
                            </div>
                            <table className="w-full table-fixed">
                              <thead>
                                <tr>
                                  <th className="w-[68px] pb-1 text-left text-[9px] font-bold text-gray-500"></th>
                                  {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                                    const roleName = level === "G1" ? "总裁" : level === "G2" ? "总监" : level === "G3" ? "主席" : level === "G4" ? "经理" : "专员";
                                    return (
                                      <th key={level} className="pb-1 text-center text-[9px] font-bold text-gray-500">
                                        <span className="whitespace-nowrap">{level} {roleName}</span>
                                      </th>
                                    );
                                  })}
                                </tr>
                              </thead>
                              <tbody>
                                <tr className="border-t border-gray-100">
                                  <td className="py-1 pr-1 text-[9px] font-bold text-gray-600 whitespace-nowrap">分润比</td>
                                  {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                                    const config = displayProfitConfig[level];
                                    return (
                                      <td key={level} className="py-1 text-center text-[11px] font-black text-black">
                                        {config.percentage}%
                                      </td>
                                    );
                                  })}
                                </tr>
                                <tr className="border-t border-gray-100">
                                  <td className="py-1 pr-1 text-[9px] font-bold text-gray-600 whitespace-nowrap">利润/预估</td>
                                  {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                                    const config = displayProfitConfig[level];
                                    const estMonthlyEarning = (4000 * config.percentage / 100).toFixed(0);
                                    const levelProfit = Math.round(unitProfit * config.percentage / 100);
                                    return (
                                      <td key={level} className="py-1 text-center">
                                        <div className="text-[11px] font-black leading-none text-[#6d8a00]">¥{levelProfit}</div>
                                        <div className="mt-0.5 text-[7px] font-bold leading-none text-gray-400">月¥{estMonthlyEarning}</div>
                                      </td>
                                    );
                                  })}
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 底部操作栏 */}
              <div className="px-4 py-4 border-t border-gray-200 shrink-0 bg-white">
                <div className="flex gap-2">
                  <button onClick={() => setShowProductPicker(false)} className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-700 text-[12px] font-bold hover:bg-gray-200 transition-colors">取消</button>
                  <button onClick={() => { const updated = { ...productExceptions }; Object.entries(productPickerDraft).forEach(([pid, tid]) => { if (updated[pid]) updated[pid] = { ...updated[pid], templateId: tid }; }); setProductExceptions(updated); setShowProductPicker(false); toast.success(`已更新「${pickerTemplate.name}」的特殊商品`); }} className="flex-[2] py-2.5 rounded-xl bg-black text-[#CCFF00] text-[12px] font-bold hover:bg-gray-900 transition-colors shadow-sm">确认特殊商品（{pickerAssignedCount} 个）</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 分润编辑器弹窗 */}
      <AnimatePresence>
        {showProfitEditor && editingProduct && editingProductLevel && editingField && productExceptions[editingProduct] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/45 z-[70] flex items-end justify-center" onClick={() => setShowProfitEditor(false)}>
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} className="bg-white rounded-t-[28px] w-full max-h-[74vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-[16px] font-black text-gray-950">编辑分润配置</h3>
                    <p className="mt-0.5 text-[9px] font-bold text-gray-400">修改后会实时更新下方配置预览</p>
                  </div>
                  <button onClick={() => setShowProfitEditor(false)} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">✕</button>
                </div>
                <div className="bg-[#F5F7F9] rounded-2xl p-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <img src={productExceptions[editingProduct].image} alt={productExceptions[editingProduct].name} className="w-11 h-11 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[12px] font-black text-black truncate">{productExceptions[editingProduct].name}</h4>
                      <p className="text-[10px] font-bold text-gray-400">{productExceptions[editingProduct].serialNumber}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="rounded-full bg-black px-2 py-1 text-[9px] font-black text-[#CCFF00]">
                      {editingProductLevel === "G1" ? "G1 总裁" : editingProductLevel === "G2" ? "G2 总监" : editingProductLevel === "G3" ? "G3 主席" : editingProductLevel === "G4" ? "G4 经理" : "G5 专员"}
                    </span>
                    <span className="rounded-full bg-white px-2 py-1 text-[9px] font-black text-gray-500">
                      {editingField === "percentage" ? "分润比" : "利润金额"}
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="text-[11px] font-black text-gray-700">{editingField === "percentage" ? "分润比" : "利润金额"}</label>
                      <span className="text-[9px] font-bold text-gray-400">{editingField === "percentage" ? "单位 %" : "单位 ¥"}</span>
                    </div>
                    <div className="relative">
                      <input type="number" value={productExceptions[editingProduct].profitConfig[editingProductLevel][editingField]} onChange={(e) => { const value = parseFloat(e.target.value) || 0; setProductExceptions({ ...productExceptions, [editingProduct]: { ...productExceptions[editingProduct], profitConfig: { ...productExceptions[editingProduct].profitConfig, [editingProductLevel]: { ...productExceptions[editingProduct].profitConfig[editingProductLevel], [editingField]: value } } } }); }} className="w-full px-4 py-3.5 pr-10 border-2 border-gray-200 rounded-xl text-[18px] font-black focus:border-[#CCFF00] focus:outline-none" placeholder={editingField === "percentage" ? "输入百分比" : "输入金额"} />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-black text-gray-400">
                        {editingField === "percentage" ? "%" : "¥"}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      {(editingField === "percentage" ? [-5, -1, 1, 5] : [-10, -1, 1, 10]).map((delta) => (
                        <button
                          key={delta}
                          type="button"
                          onClick={() => {
                            const current = productExceptions[editingProduct].profitConfig[editingProductLevel][editingField] || 0;
                            const nextValue = Math.max(0, current + delta);
                            setProductExceptions({
                              ...productExceptions,
                              [editingProduct]: {
                                ...productExceptions[editingProduct],
                                profitConfig: {
                                  ...productExceptions[editingProduct].profitConfig,
                                  [editingProductLevel]: {
                                    ...productExceptions[editingProduct].profitConfig[editingProductLevel],
                                    [editingField]: nextValue,
                                  },
                                },
                              },
                            });
                          }}
                          className="rounded-lg bg-gray-100 py-1.5 text-[10px] font-black text-gray-600 active:bg-[#CCFF00]"
                        >
                          {delta > 0 ? `+${delta}` : delta}{editingField === "percentage" ? "%" : ""}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#F5F7F9] rounded-2xl p-3">
                    <div className="text-[10px] font-black text-gray-600 mb-2">配置预览</div>
                    <div className="grid grid-cols-5 gap-2">
                      {(["G1", "G2", "G3", "G4", "G5"] as const).map((level) => {
                        const config = productExceptions[editingProduct].profitConfig[level];
                        const isEditing = level === editingProductLevel;
                        return (
                          <div key={level} className={`bg-white rounded-xl px-1 py-2 text-center border-2 ${isEditing ? "border-[#CCFF00]" : "border-transparent"}`}>
                            <div className="text-[8px] text-gray-500 font-black mb-1">{level}</div>
                            <div className="text-[11px] font-black text-black">{config.percentage}%</div>
                            <div className="text-[9px] font-bold text-gray-600">¥{config.amount}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  {productExceptions[editingProduct].templateId === null && (
                    <div className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2">
                      <div className="text-[9px] font-bold text-blue-700">修改默认模式商品后，会自动转为单独配置。</div>
                    </div>
                  )}
                  <div className="grid grid-cols-[1fr_1.4fr] gap-2 pt-1">
                    <button onClick={() => setShowProfitEditor(false)} className="py-3 bg-gray-100 text-gray-700 rounded-xl text-[12px] font-black hover:bg-gray-200 transition-colors">取消</button>
                    <button onClick={() => { if (productExceptions[editingProduct].templateId === null) { setProductExceptions({ ...productExceptions, [editingProduct]: { ...productExceptions[editingProduct], templateId: "custom" } }); } setShowProfitEditor(false); setEditingProduct(null); setEditingProductLevel(null); setEditingField(null); }} className="py-3 bg-black text-[#CCFF00] rounded-xl text-[12px] font-black active:scale-95 transition-transform">确认修改</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 标签编辑器弹窗 */}
      <AnimatePresence>
        {showTagEditor && editingTagsProductId && productExceptions[editingTagsProductId] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50 z-[70] flex items-end justify-center" onClick={() => setShowTagEditor(false)}>
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[15px] font-bold">编辑商品标签</h3>
                  <button onClick={() => setShowTagEditor(false)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">✕</button>
                </div>
                <div className="bg-[#F5F7F9] rounded-lg p-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <img src={productExceptions[editingTagsProductId].image} alt={productExceptions[editingTagsProductId].name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[12px] font-bold text-black truncate">{productExceptions[editingTagsProductId].name}</h4>
                      <p className="text-[10px] text-gray-500">{productExceptions[editingTagsProductId].itemNumber}</p>
                    </div>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-[11px] font-bold text-gray-700 mb-2">当前标签</div>
                  <div className="flex items-center gap-2 flex-wrap min-h-[40px] bg-[#F5F7F9] rounded-lg p-2">
                    {(productExceptions[editingTagsProductId].customTags || []).length === 0 ? (
                      <span className="text-[10px] text-gray-400">暂无标签</span>
                    ) : (
                      (productExceptions[editingTagsProductId].customTags || []).map((tag: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 text-[10px] font-bold rounded-lg">
                          <span>{tag}</span>
                          <button onClick={() => { const updated = { ...productExceptions }; updated[editingTagsProductId].customTags = (updated[editingTagsProductId].customTags || []).filter((_: string, i: number) => i !== idx); setProductExceptions(updated); }} className="w-3.5 h-3.5 rounded-full bg-purple-200 hover:bg-purple-300 text-purple-700 flex items-center justify-center transition-colors">✕</button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-[11px] font-bold text-gray-700 mb-2">选择标签</div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "高利润", color: "bg-green-50 text-green-600 border-green-200" },
                      { label: "热销", color: "bg-red-50 text-red-600 border-red-200" },
                      { label: "推荐", color: "bg-blue-50 text-blue-600 border-blue-200" },
                      { label: "新品", color: "bg-yellow-50 text-yellow-600 border-yellow-200" },
                      { label: "爆款", color: "bg-orange-50 text-orange-600 border-orange-200" },
                      { label: "限时", color: "bg-pink-50 text-pink-600 border-pink-200" },
                      { label: "特价", color: "bg-purple-50 text-purple-600 border-purple-200" },
                      { label: "精选", color: "bg-indigo-50 text-indigo-600 border-indigo-200" },
                      { label: "优质", color: "bg-teal-50 text-teal-600 border-teal-200" },
                    ].map((tagOption) => {
                      const currentTags = productExceptions[editingTagsProductId].customTags || [];
                      const isAdded = currentTags.includes(tagOption.label);
                      return (
                        <button key={tagOption.label} onClick={() => { const updated = { ...productExceptions }; const tags = [...(updated[editingTagsProductId].customTags || [])]; if (isAdded) { updated[editingTagsProductId].customTags = tags.filter((t: string) => t !== tagOption.label); } else { updated[editingTagsProductId].customTags = [...tags, tagOption.label]; } setProductExceptions(updated); }} className={`px-3 py-2 rounded-xl border text-[10px] font-bold transition-all ${isAdded ? `${tagOption.color} border-current` : "bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300"}`}>
                          {isAdded ? "✓ " : ""}{tagOption.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-[11px] font-bold text-gray-700 mb-2">自定义标签</div>
                  <div className="flex gap-2">
                    <input type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyPress={(e) => { if (e.key === "Enter" && tagInput.trim()) { const updated = { ...productExceptions }; const tags = [...(updated[editingTagsProductId].customTags || [])]; if (!tags.includes(tagInput.trim())) { updated[editingTagsProductId].customTags = [...tags, tagInput.trim()]; setProductExceptions(updated); } setTagInput(""); } }} placeholder="输入自定义标签..." className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-[12px] focus:border-[#CCFF00] focus:outline-none" />
                    <button onClick={() => { if (tagInput.trim()) { const updated = { ...productExceptions }; const tags = [...(updated[editingTagsProductId].customTags || [])]; if (!tags.includes(tagInput.trim())) { updated[editingTagsProductId].customTags = [...tags, tagInput.trim()]; setProductExceptions(updated); } setTagInput(""); } }} className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-[11px] font-bold active:scale-95 transition-transform">添加</button>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <button onClick={() => { setShowTagEditor(false); setEditingTagsProductId(null); }} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg text-[12px] font-bold hover:bg-gray-200 transition-colors">取消</button>
                  <button onClick={() => { setShowTagEditor(false); setEditingTagsProductId(null); toast.success("标签已保存"); }} className="flex-1 py-3 bg-black text-[#CCFF00] rounded-lg text-[12px] font-bold active:scale-95 transition-transform">确认保存</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 确认对话框 - 白色底色风格 */}
      <AnimatePresence>
        {showConfirmDialog && confirmDialogConfig && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 z-[90] flex items-center justify-center p-4"
            onClick={() => setShowConfirmDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5">
                <h3 className="text-[15px] font-black text-black mb-3">{confirmDialogConfig.title}</h3>
                <p className="text-[12px] text-gray-600 leading-relaxed whitespace-pre-line mb-5">
                  {confirmDialogConfig.message}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setShowConfirmDialog(false);
                      setConfirmDialogConfig(null);
                    }}
                    className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-[12px] font-bold hover:bg-gray-200 transition-colors"
                  >
                    取消
                  </button>
                  <button
                    onClick={() => {
                      confirmDialogConfig.onConfirm();
                      setShowConfirmDialog(false);
                      setConfirmDialogConfig(null);
                    }}
                    className="flex-1 py-2.5 bg-black text-[#CCFF00] rounded-xl text-[12px] font-bold hover:bg-gray-900 transition-colors"
                  >
                    确认
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 新增/编辑模板配置弹窗 */}
      <AnimatePresence>
        {showNewTemplateDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 z-[90] flex items-end justify-center"
            onClick={() => {
              setShowNewTemplateDialog(false);
              setEditingTemplateId(null);
            }}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white rounded-t-[28px] w-full max-h-[86vh] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex max-h-[86vh] flex-col">
                <div className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-4 py-4">
                  <div>
                    <h3 className="text-[17px] font-black text-black">{editingTemplateId ? "编辑分润模板" : "新增分润模板"}</h3>
                    <div className="mt-1 text-[9px] font-bold text-gray-400">
                      配置后可给特殊商品单独套用
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setShowNewTemplateDialog(false);
                      setEditingTemplateId(null);
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600 active:bg-gray-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-4 py-3">
                  <div className="mb-3">
                    <label className="mb-1.5 block text-[10px] font-black text-gray-600">模板名称</label>
                    <input
                      type="text"
                      value={newTemplateForm.name}
                      onChange={(e) => setNewTemplateForm({ ...newTemplateForm, name: e.target.value })}
                      placeholder="例如：高利润模板"
                      className="h-11 w-full rounded-2xl border-2 border-gray-100 bg-white px-3 text-[13px] font-bold text-black outline-none transition-colors placeholder:text-gray-300 focus:border-[#CCFF00]"
                    />
                  </div>

                  <div className="mb-3">
                    <div className="mb-1.5 flex items-center justify-between">
                      <label className="text-[10px] font-black text-gray-600">快捷方案</label>
                      <span className="text-[9px] font-bold text-gray-400">可再手动微调</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {templateConfigPresets.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setNewTemplateForm({ ...newTemplateForm, config: preset.config })}
                          className="rounded-2xl border border-gray-100 bg-[#F8FAFC] px-2 py-2 text-left active:border-[#CCFF00] active:bg-[#F7FFE8]"
                        >
                          <div className="text-[11px] font-black text-gray-950">{preset.label}</div>
                          <div className="mt-0.5 text-[8px] font-bold text-[#6d8a00]">{preset.hint}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="mb-1.5 flex items-center justify-between">
                      <label className="text-[10px] font-black text-gray-600">分润配置</label>
                      <div className="flex items-center gap-1">
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[8px] font-black text-gray-500">
                          占比合计 {templateLevels.reduce((sum, { id }) => sum + (newTemplateForm.config[id]?.percentage || 0), 0)}%
                        </span>
                        <span className="rounded-full bg-[#F7FFE8] px-2 py-0.5 text-[8px] font-black text-[#6d8a00]">
                          单件 ¥{templateLevels.reduce((sum, { id }) => sum + (newTemplateForm.config[id]?.amount || 0), 0)}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2 rounded-2xl bg-[#F5F7F9] p-2">
                      {templateLevels.map(({ id, role }) => {
                        const config = newTemplateForm.config[id];
                        return (
                          <div key={id} className="grid grid-cols-[62px_1fr_1fr] items-center gap-2 rounded-xl bg-white px-2 py-2">
                            <div>
                              <div className="text-[11px] font-black leading-none text-black">{id} {role}</div>
                              <div className="mt-1 text-[8px] font-bold text-gray-400">等级角色</div>
                            </div>
                            <label className="min-w-0">
                              <span className="mb-1 block text-[8px] font-black text-gray-400">分润比</span>
                              <div className="flex h-8 items-center rounded-lg border border-gray-100 bg-[#F8FAFC] px-2 focus-within:border-[#CCFF00]">
                                <input
                                  type="number"
                                  value={config.percentage}
                                  onChange={(e) => {
                                    const v = parseInt(e.target.value) || 0;
                                    setNewTemplateForm({
                                      ...newTemplateForm,
                                      config: {
                                        ...newTemplateForm.config,
                                        [id]: { ...config, percentage: v }
                                      }
                                    });
                                  }}
                                  className="w-full bg-transparent text-center text-[13px] font-black text-black outline-none"
                                />
                                <span className="text-[10px] font-bold text-gray-400">%</span>
                              </div>
                            </label>
                            <label className="min-w-0">
                              <span className="mb-1 block text-[8px] font-black text-gray-400">单件利润</span>
                              <div className="flex h-8 items-center rounded-lg border border-gray-100 bg-[#F8FAFC] px-2 focus-within:border-[#CCFF00]">
                                <span className="text-[10px] font-bold text-gray-400">¥</span>
                                <input
                                  type="number"
                                  value={config.amount}
                                  onChange={(e) => {
                                    const v = parseInt(e.target.value) || 0;
                                    setNewTemplateForm({
                                      ...newTemplateForm,
                                      config: {
                                        ...newTemplateForm.config,
                                        [id]: { ...config, amount: v }
                                      }
                                    });
                                  }}
                                  className="w-full bg-transparent text-center text-[13px] font-black text-gray-700 outline-none"
                                />
                              </div>
                            </label>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-bold leading-relaxed text-blue-700">
                    创建后可直接在模板卡片里选择特殊商品；编辑模板会同步影响已使用该模板的商品。
                  </div>
                </div>

                <div className="grid shrink-0 grid-cols-[1fr_1.5fr] gap-2 border-t border-gray-100 bg-white px-4 py-3">
                  <button
                    onClick={() => {
                      setShowNewTemplateDialog(false);
                      setEditingTemplateId(null);
                    }}
                    className="h-12 rounded-2xl bg-gray-100 text-[12px] font-black text-gray-700 active:bg-gray-200"
                  >
                    取消
                  </button>
                  <button
                    onClick={() => {
                      if (!newTemplateForm.name.trim()) {
                        toast.error("请输入模板名称");
                        return;
                      }
                      if (editingTemplateId) {
                        const currentTemplate = profitTemplates[editingTemplateId];
                        setProfitTemplates({
                          ...profitTemplates,
                          [editingTemplateId]: {
                            ...currentTemplate,
                            name: newTemplateForm.name.trim(),
                            config: newTemplateForm.config,
                          }
                        });
                        toast.success(`已更新模板「${newTemplateForm.name.trim()}」`);
                      } else {
                        const newTemplateId = `template_${Date.now()}`;
                        setProfitTemplates({
                          ...profitTemplates,
                          [newTemplateId]: {
                            name: newTemplateForm.name.trim(),
                            color: "#8b5cf6",
                            icon: "",
                            description: "",
                            config: newTemplateForm.config
                          }
                        });
                        setSelectedTemplateId(newTemplateId);
                        toast.success(`已创建模板「${newTemplateForm.name.trim()}」`);
                      }
                      setIsTemplateEditMode(false);
                      setEditingTemplateId(null);
                      setShowNewTemplateDialog(false);
                    }}
                    className="h-12 rounded-2xl bg-black text-[12px] font-black text-[#CCFF00] shadow-sm active:scale-[0.98]"
                  >
                    {editingTemplateId ? "确认保存" : "确认创建"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
