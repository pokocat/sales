import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";

// 从 MiniProfitConfigNew.tsx 抽离的三个底部弹窗组件
// 保持完全相同的 JSX 与交互行为,仅通过 props 接入外部 state

type ProductExceptions = { [productId: string]: any };

interface TemplateSelectorModalProps {
  open: boolean;
  selectedProductId: string | null;
  profitTemplates: { [templateId: string]: any };
  productExceptions: ProductExceptions;
  setProductExceptions: (v: ProductExceptions) => void;
  onClose: () => void;
}

export function TemplateSelectorModal({
  open,
  selectedProductId,
  profitTemplates,
  productExceptions,
  setProductExceptions,
  onClose,
}: TemplateSelectorModalProps) {
  const selectedProduct = selectedProductId ? productExceptions[selectedProductId] : null;

  return (
    <AnimatePresence>
      {open && selectedProductId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-[60] flex items-center justify-center bg-black/25 px-5"
          onClick={onClose}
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
                  <h2 className="text-[14px] font-black text-gray-950">选择分润模板</h2>
                  {selectedProduct && (
                    <p className="mt-0.5 truncate text-[9px] font-bold text-gray-400">
                      {selectedProduct.name || selectedProduct.serialNumber || selectedProductId}
                    </p>
                  )}
                </div>
                <button
                  onClick={onClose}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 active:bg-gray-200"
                >
                  <svg className="h-4 w-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="max-h-[62vh] space-y-1 overflow-y-auto px-3.5 py-3">
              {Object.entries(profitTemplates).map(([templateId, template]: [string, any]) => {
                const productCount = Object.values(productExceptions).filter((p: any) => p.templateId === templateId).length;
                const isCurrent = selectedProduct?.templateId === templateId;
                const externalTotal = (template.config.G4?.percentage || 0) + (template.config.G5?.percentage || 0);
                return (
                  <button
                    key={templateId}
                    onClick={() => {
                      const updated = { ...productExceptions };
                      updated[selectedProductId].templateId = templateId;
                      updated[selectedProductId].profitConfig = { ...template.config };
                      setProductExceptions(updated);
                      onClose();
                      toast.success(`已应用"${template.name}"模板`);
                    }}
                    className={`w-full rounded-xl border px-2.5 py-2 text-left transition-all active:scale-[0.99] ${
                      isCurrent
                        ? "border-[#CCFF00] bg-[#F8FFE8] ring-2 ring-[#CCFF00]/35"
                        : "border-gray-100 bg-white active:bg-gray-50"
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
                        <div className="mt-0.5 text-[9px] font-bold text-gray-400">
                          {productCount} 个商品 · G4/G5 {externalTotal}%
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ProfitEditorModalProps {
  open: boolean;
  editingProduct: string | null;
  editingProductLevel: 'G1' | 'G2' | 'G3' | 'G4' | 'G5' | null;
  editingField: 'percentage' | 'amount' | null;
  productExceptions: ProductExceptions;
  setProductExceptions: (v: ProductExceptions) => void;
  onClose: () => void;
  setEditingProduct: (v: string | null) => void;
  setEditingProductLevel: (v: 'G1' | 'G2' | 'G3' | 'G4' | 'G5' | null) => void;
  setEditingField: (v: 'percentage' | 'amount' | null) => void;
}

export function ProfitEditorModal({
  open,
  editingProduct,
  editingProductLevel,
  editingField,
  productExceptions,
  setProductExceptions,
  onClose,
  setEditingProduct,
  setEditingProductLevel,
  setEditingField,
}: ProfitEditorModalProps) {
  return (
    <AnimatePresence>
      {open && editingProduct && editingProductLevel && editingField && productExceptions[editingProduct] && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 z-[70] flex items-end justify-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[15px] font-bold">编辑分润配置</h3>
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="bg-[#F5F7F9] rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2.5 mb-2">
                  <img
                    src={productExceptions[editingProduct].image}
                    alt={productExceptions[editingProduct].name}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[12px] font-bold text-black truncate">
                      {productExceptions[editingProduct].name}
                    </h4>
                    <p className="text-[10px] text-gray-500">
                      {productExceptions[editingProduct].serialNumber}
                    </p>
                  </div>
                </div>
                <div className="text-[10px] text-gray-600">
                  正在编辑: <span className="font-bold text-black">
                    {editingProductLevel === 'G1' ? 'G1-平台总裁' :
                     editingProductLevel === 'G2' ? 'G2-选品总监' :
                     editingProductLevel === 'G3' ? 'G3-招商主席' :
                     editingProductLevel === 'G4' ? 'G4-招商经理' : 'G5-招商专员'}
                  </span> - {editingField === 'percentage' ? '利润占比' : '利润金额'}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-2 block">
                    {editingField === 'percentage' ? '利润占比 (%)' : '利润金额 (¥)'}
                  </label>
                  <input
                    type="number"
                    value={productExceptions[editingProduct].profitConfig[editingProductLevel][editingField]}
                    onChange={(e) => {
                      const value = parseFloat(e.target.value) || 0;
                      setProductExceptions({
                        ...productExceptions,
                        [editingProduct]: {
                          ...productExceptions[editingProduct],
                          profitConfig: {
                            ...productExceptions[editingProduct].profitConfig,
                            [editingProductLevel]: {
                              ...productExceptions[editingProduct].profitConfig[editingProductLevel],
                              [editingField]: value
                            }
                          }
                        }
                      });
                    }}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-[16px] font-bold focus:border-[#CCFF00] focus:outline-none"
                    placeholder={editingField === 'percentage' ? '输入百分比' : '输入金额'}
                  />
                </div>

                <div className="bg-[#F5F7F9] rounded-lg p-3">
                  <div className="text-[10px] font-bold text-gray-600 mb-2">当前完整配置</div>
                  <div className="grid grid-cols-5 gap-2">
                    {(['G1', 'G2', 'G3', 'G4', 'G5'] as const).map(level => {
                      const config = productExceptions[editingProduct].profitConfig[level];
                      const isEditing = level === editingProductLevel;
                      return (
                        <div
                          key={level}
                          className={`bg-white rounded-lg p-2 text-center border-2 ${
                            isEditing ? 'border-[#CCFF00]' : 'border-transparent'
                          }`}
                        >
                          <div className="text-[8px] text-gray-500 font-bold mb-1">{level}</div>
                          <div className="text-[10px] font-black text-black">{config.percentage}%</div>
                          <div className="text-[9px] text-gray-600">¥{config.amount}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {productExceptions[editingProduct].templateId === null && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="text-[10px] font-bold text-blue-700 mb-2">
                      💡 提示：修改后将自动变为特殊配置
                    </div>
                    <div className="text-[9px] text-blue-600">
                      你可以将此商品保存到自定义模板中，方便批量应用到其他商品
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg text-[12px] font-bold hover:bg-gray-200 transition-colors"
                  >
                    取消
                  </button>
                  <button
                    onClick={() => {
                      if (productExceptions[editingProduct].templateId === null) {
                        setProductExceptions({
                          ...productExceptions,
                          [editingProduct]: {
                            ...productExceptions[editingProduct],
                            templateId: 'custom'
                          }
                        });
                      }
                      onClose();
                      setEditingProduct(null);
                      setEditingProductLevel(null);
                      setEditingField(null);
                    }}
                    className="flex-1 py-3 bg-black text-[#CCFF00] rounded-lg text-[12px] font-bold active:scale-95 transition-transform"
                  >
                    确认修改
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface TagEditorModalProps {
  open: boolean;
  editingTagsProductId: string | null;
  productExceptions: ProductExceptions;
  setProductExceptions: (v: ProductExceptions) => void;
  onClose: () => void;
  setEditingTagsProductId: (v: string | null) => void;
}

export function TagEditorModal({
  open,
  editingTagsProductId,
  productExceptions,
  setProductExceptions,
  onClose,
  setEditingTagsProductId,
}: TagEditorModalProps) {
  return (
    <AnimatePresence>
      {open && editingTagsProductId && productExceptions[editingTagsProductId] && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 z-[70] flex items-end justify-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[15px] font-bold">编辑商品标签</h3>
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="bg-[#F5F7F9] rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={productExceptions[editingTagsProductId].image}
                    alt={productExceptions[editingTagsProductId].name}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[12px] font-bold text-black truncate">
                      {productExceptions[editingTagsProductId].name}
                    </h4>
                    <p className="text-[10px] text-gray-500">
                      {productExceptions[editingTagsProductId].itemNumber}
                    </p>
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
                      <div
                        key={idx}
                        className="flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 text-[10px] font-bold rounded-lg"
                      >
                        <span>{tag}</span>
                        <button
                          onClick={() => {
                            const updated = { ...productExceptions };
                            updated[editingTagsProductId].customTags = (updated[editingTagsProductId].customTags || []).filter((_: string, i: number) => i !== idx);
                            setProductExceptions(updated);
                          }}
                          className="w-3.5 h-3.5 rounded-full bg-purple-200 hover:bg-purple-300 text-purple-700 flex items-center justify-center transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="mb-4">
                <div className="text-[11px] font-bold text-gray-700 mb-2">选择标签</div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '高利润', color: 'bg-green-50 text-green-600 border-green-200' },
                    { label: '热销', color: 'bg-red-50 text-red-600 border-red-200' },
                    { label: '推荐', color: 'bg-blue-50 text-blue-600 border-blue-200' },
                    { label: '新品', color: 'bg-yellow-50 text-yellow-600 border-yellow-200' },
                    { label: '爆款', color: 'bg-orange-50 text-orange-600 border-orange-200' },
                    { label: '限时', color: 'bg-pink-50 text-pink-600 border-pink-200' },
                    { label: '特价', color: 'bg-purple-50 text-purple-600 border-purple-200' },
                    { label: '精选', color: 'bg-indigo-50 text-indigo-600 border-indigo-200' },
                    { label: '优质', color: 'bg-teal-50 text-teal-600 border-teal-200' },
                  ].map((tagOption) => {
                    const currentTags = productExceptions[editingTagsProductId].customTags || [];
                    const isAdded = currentTags.includes(tagOption.label);
                    return (
                      <button
                        key={tagOption.label}
                        onClick={() => {
                          if (isAdded) {
                            const updated = { ...productExceptions };
                            updated[editingTagsProductId].customTags = currentTags.filter((t: string) => t !== tagOption.label);
                            setProductExceptions(updated);
                          } else {
                            const updated = { ...productExceptions };
                            updated[editingTagsProductId].customTags = [...currentTags, tagOption.label];
                            setProductExceptions(updated);
                          }
                        }}
                        className={`py-2.5 rounded-lg text-[11px] font-bold border-2 transition-all ${
                          isAdded
                            ? 'bg-purple-100 text-purple-700 border-purple-300'
                            : tagOption.color + ' border-transparent hover:border-current'
                        }`}
                      >
                        {isAdded ? '✓ ' : ''}{tagOption.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mb-4">
                <div className="text-[11px] font-bold text-gray-700 mb-2">添加自定义标签</div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="输入标签名称..."
                    id={`custom-tag-input-${editingTagsProductId}`}
                    className="flex-1 px-3 py-2.5 bg-[#F5F7F9] rounded-lg text-[11px] outline-none focus:ring-2 focus:ring-purple-300"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const input = e.currentTarget;
                        const tagValue = input.value.trim();
                        if (tagValue) {
                          const currentTags = productExceptions[editingTagsProductId].customTags || [];
                          if (!currentTags.includes(tagValue)) {
                            const updated = { ...productExceptions };
                            updated[editingTagsProductId].customTags = [...currentTags, tagValue];
                            setProductExceptions(updated);
                            input.value = '';
                          } else {
                            toast.error('标签已存在');
                          }
                        }
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      const input = document.getElementById(`custom-tag-input-${editingTagsProductId}`) as HTMLInputElement;
                      if (input) {
                        const tagValue = input.value.trim();
                        if (tagValue) {
                          const currentTags = productExceptions[editingTagsProductId].customTags || [];
                          if (!currentTags.includes(tagValue)) {
                            const updated = { ...productExceptions };
                            updated[editingTagsProductId].customTags = [...currentTags, tagValue];
                            setProductExceptions(updated);
                            input.value = '';
                          } else {
                            toast.error('标签已存在');
                          }
                        }
                      }
                    }}
                    className="px-4 py-2.5 bg-black text-[#CCFF00] rounded-lg text-[11px] font-bold hover:bg-gray-900 transition-colors flex items-center gap-1"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    添加
                  </button>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    setEditingTagsProductId(null);
                  }}
                  className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg text-[12px] font-bold hover:bg-gray-200 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    onClose();
                    setEditingTagsProductId(null);
                    toast.success('标签已保存');
                  }}
                  className="flex-1 py-3 bg-black text-[#CCFF00] rounded-lg text-[12px] font-bold active:scale-95 transition-transform"
                >
                  确认保存
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
