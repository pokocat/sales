import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, MapPin, Clipboard, Check, AlertCircle, Hash } from "lucide-react";

interface AddAddressDialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  defaultLabel?: string;
  confirmText?: string;
  newAddress: {
    name: string;
    phone: string;
    address: string;
    isDefault: boolean;
  };
  setNewAddress: React.Dispatch<React.SetStateAction<{
    name: string;
    phone: string;
    address: string;
    isDefault: boolean;
  }>>;
  pasteText: string;
  setPasteText: React.Dispatch<React.SetStateAction<string>>;
  onSmartPaste: () => void;
  onConfirm: () => void;
  warehouseMeta?: {
    code: string;
    fullCode: string;
    tag: string;
    customTag: string;
  };
  setWarehouseMeta?: React.Dispatch<React.SetStateAction<{
    code: string;
    fullCode: string;
    tag: string;
    customTag: string;
  }>>;
}

export function AddAddressDialog({
  open,
  onClose,
  title = "添加新地址",
  subtitle = "填写或粘贴完整地址信息",
  defaultLabel = "设为默认地址",
  confirmText = "确认添加",
  newAddress,
  setNewAddress,
  pasteText,
  setPasteText,
  onSmartPaste,
  onConfirm,
  warehouseMeta,
  setWarehouseMeta,
}: AddAddressDialogProps) {
  const isWarehouseDialog = title.includes("实体仓");
  const [submitState, setSubmitState] = React.useState<'form' | 'success'>('form');
  const [submittedAddress, setSubmittedAddress] = React.useState(newAddress);
  const [submittedWarehouseMeta, setSubmittedWarehouseMeta] = React.useState(warehouseMeta);
  const [errors, setErrors] = React.useState<Partial<Record<'name' | 'phone' | 'address', string>>>({});

  React.useEffect(() => {
    if (open) {
      setSubmitState('form');
      setSubmittedAddress(newAddress);
      setSubmittedWarehouseMeta(warehouseMeta);
      setErrors({});
    }
  }, [open]);

  if (!open) return null;

  const handleClose = () => {
    setSubmitState('form');
    setErrors({});
    onClose();
  };

  const updateAddressField = (field: 'name' | 'phone' | 'address', value: string) => {
    setNewAddress(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateAddress = () => {
    const nextErrors: Partial<Record<'name' | 'phone' | 'address', string>> = {};
    if (!newAddress.name.trim()) nextErrors.name = "请填写收货人姓名";
    if (!newAddress.phone.trim()) {
      nextErrors.phone = "请填写联系电话";
    } else if (!/^1\d{10}$/.test(newAddress.phone.trim())) {
      nextErrors.phone = "请输入正确的11位手机号";
    }
    if (!newAddress.address.trim()) nextErrors.address = "请填写详细地址";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const warehouseTags = ["家", "公司", "门店", "自定义"];

  return (
    <AnimatePresence>
      <div className={`fixed inset-0 z-[60] flex items-center justify-center px-5 ${isWarehouseDialog ? "py-3" : "py-8"}`}>
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-black/45 backdrop-blur-sm"
        />

        {/* Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 18 }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className={`relative w-full max-w-[390px] ${isWarehouseDialog ? "max-h-[94vh] rounded-[22px]" : "max-h-[84vh] rounded-[28px]"} bg-white overflow-hidden flex flex-col shadow-2xl border border-gray-100`}
        >
          {/* Header */}
          <div className={`bg-white ${isWarehouseDialog ? "px-4 py-3" : "px-5 py-4"} relative border-b border-gray-100`}>
            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`${isWarehouseDialog ? "w-8 h-8 rounded-lg" : "w-10 h-10 rounded-xl"} bg-[#CCFF00] flex items-center justify-center border border-black/10 flex-shrink-0`}>
                  <MapPin className={`${isWarehouseDialog ? "w-4 h-4" : "w-5 h-5"} text-black`} />
                </div>
                <div className="min-w-0">
                  <h3 className={`${isWarehouseDialog ? "text-base leading-5" : "text-lg leading-6"} font-black text-gray-900`}>{title}</h3>
                  <p className={`${isWarehouseDialog ? "text-[9px] leading-3 truncate" : "text-[10px] leading-4"} text-gray-500 font-medium`}>{subtitle}</p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className={`${isWarehouseDialog ? "w-7 h-7" : "w-8 h-8"} bg-gray-100 rounded-full flex items-center justify-center border border-gray-200 hover:bg-gray-200 transition-all flex-shrink-0`}
              >
                <X className={`${isWarehouseDialog ? "w-4 h-4" : "w-5 h-5"} text-gray-700`} />
              </button>
            </div>
          </div>

          {submitState === 'success' ? (
            <>
              <div className="flex-1 bg-gray-50 px-5 py-8">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center shadow-sm">
                    <Check className="w-8 h-8 text-[#CCFF00]" />
                  </div>
                  <h4 className="mt-4 text-[18px] font-black text-gray-900">
                    {title.includes("实体仓") ? "实体仓已添加" : "地址已添加"}
                  </h4>
	                  <p className="mt-1 text-[11px] text-gray-500 leading-relaxed">
	                    {title.includes("实体仓") ? "该收货地址已自动作为你的实体仓，可在本次进货中直接选择。" : "地址已保存，可在当前流程中继续使用。"}
	                  </p>

                    {submittedWarehouseMeta && (
                      <div className="mt-3 flex items-center justify-center gap-2 text-[10px]">
                        <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-700 font-black">
                          {submittedWarehouseMeta.code}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-[#F7FFE8] text-[#668000] font-black">
                          {submittedWarehouseMeta.tag === "自定义"
                            ? submittedWarehouseMeta.customTag || "自定义"
                            : submittedWarehouseMeta.tag}
                        </span>
                      </div>
                    )}

                  <div className="mt-5 w-full rounded-2xl bg-white border border-gray-100 p-4 text-left shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[13px] font-black text-gray-900">
                          {submittedAddress.isDefault ? "默认实体仓" : `${submittedAddress.name}的实体仓`}
                        </div>
                        <div className="mt-1 text-[11px] text-gray-600">
                          {submittedAddress.name} {submittedAddress.phone}
                        </div>
                      </div>
                      {submittedAddress.isDefault && (
                        <span className="px-2 py-0.5 rounded-full bg-[#F7FFE8] text-[#668000] text-[9px] font-bold">
                          默认
                        </span>
                      )}
                    </div>
	                    <div className="mt-3 rounded-xl bg-gray-50 p-3 text-[11px] text-gray-600 leading-relaxed">
	                      {submittedAddress.address}
	                    </div>
		                  </div>
                </div>
              </div>
              <div className="border-t border-gray-100 px-5 py-4 bg-white">
                <button
                  onClick={handleClose}
                  className="w-full py-3 bg-black text-[#CCFF00] rounded-xl text-sm font-black active:scale-95 transition-all"
                >
                  完成
                </button>
              </div>
            </>
          ) : (
          <>
          {/* Content */}
	          <div className={`flex-1 ${isWarehouseDialog ? "overflow-visible px-4 py-3 space-y-2.5" : "overflow-y-auto px-5 py-5 space-y-4"} bg-gray-50`}>
	            {Object.keys(errors).length > 0 && (
	              <div className="rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 flex items-start gap-2">
	                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
	                <div className="min-w-0">
	                  <div className="text-[12px] font-black text-red-700">请检查地址信息</div>
	                  <div className="mt-0.5 text-[10px] text-red-600 leading-relaxed">
	                    {Object.values(errors)[0]}
	                  </div>
	                </div>
	              </div>
	            )}
	            {/* 智能粘贴区域 */}
		            <div className={`bg-white border border-lime-200 rounded-xl ${isWarehouseDialog ? "p-2 space-y-1.5" : "p-3 space-y-2"} shadow-sm`}>
		              <div className="flex items-center gap-1.5">
		                <Clipboard className="w-4 h-4 text-[#8AA800]" />
		                <span className={`${isWarehouseDialog ? "text-[12px]" : "text-[13px]"} font-bold text-gray-900`}>智能粘贴</span>
		                <span className="px-2 py-0.5 bg-lime-100 text-[#668000] text-[9px] font-bold rounded-full">
		                  AI识别
		                </span>
	              </div>
	              <div className="relative">
	                <textarea
	                  placeholder="粘贴：姓名 手机号 详细地址"
		                  value={pasteText}
		                  onChange={(e) => setPasteText(e.target.value)}
		                  rows={2}
		                  className={`w-full ${isWarehouseDialog ? "h-[46px] px-2.5 py-1.5 pr-[86px]" : "h-[62px] px-3 py-2 pr-[92px]"} bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-black focus:outline-none transition-colors resize-none`}
		                />
	                <button
	                  onClick={onSmartPaste}
	                  disabled={!pasteText.trim()}
		                  className={`absolute right-2 bottom-2 ${isWarehouseDialog ? "h-6 px-2" : "h-7 px-2.5"} bg-black text-[#CCFF00] rounded-lg text-[10px] font-black active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1`}
		                >
	                  <Check className="w-3.5 h-3.5" />
	                  识别填充
	                </button>
	              </div>
		            </div>

	            {/* 手动填写区域 */}
		            <div className={isWarehouseDialog ? "space-y-2" : "space-y-3"}>
	              <div className={`items-center gap-2 ${isWarehouseDialog ? "hidden" : "flex"}`}>
                <div className="h-px flex-1 bg-gray-200"></div>
                <span className="text-[11px] text-gray-500 font-medium">或手动填写</span>
                <div className="h-px flex-1 bg-gray-200"></div>
              </div>

	              <div className={isWarehouseDialog ? "grid grid-cols-2 gap-2" : "space-y-3"}>
	              {/* 收货人姓名 */}
	              <div>
	                <label className="block text-[11px] text-gray-600 mb-1.5 font-medium">
	                  收货人姓名 <span className="text-red-500">*</span>
	                </label>
                <input
	                  type="text"
	                  placeholder="请输入收货人姓名"
	                  value={newAddress.name}
	                  onChange={(e) => updateAddressField('name', e.target.value)}
		                  className={`w-full ${isWarehouseDialog ? "px-2.5 py-2" : "px-3 py-2.5"} bg-white border rounded-lg text-[13px] text-gray-900 placeholder-gray-400 focus:outline-none transition-colors ${
		                    errors.name ? "border-red-300 focus:border-red-500" : "border-gray-200 focus:border-black"
		                  }`}
		                />
		                {errors.name && <p className="mt-1 text-[10px] font-medium text-red-500">{errors.name}</p>}
		              </div>

	              {/* 联系电话 */}
	              <div>
                <label className="block text-[11px] text-gray-600 mb-1.5 font-medium">
                  联系电话 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
	                  placeholder="请输入11位手机号码"
	                  value={newAddress.phone}
	                  onChange={(e) => updateAddressField('phone', e.target.value)}
	                  maxLength={11}
		                  className={`w-full ${isWarehouseDialog ? "px-2.5 py-2" : "px-3 py-2.5"} bg-white border rounded-lg text-[13px] text-gray-900 placeholder-gray-400 focus:outline-none transition-colors ${
		                    errors.phone ? "border-red-300 focus:border-red-500" : "border-gray-200 focus:border-black"
		                  }`}
		                />
		                {errors.phone && <p className="mt-1 text-[10px] font-medium text-red-500">{errors.phone}</p>}
		              </div>
		              </div>

	              {/* 详细地址 */}
	              <div>
                <label className="block text-[11px] text-gray-600 mb-1.5 font-medium">
                  详细地址 <span className="text-red-500">*</span>
                </label>
                <textarea
	                  placeholder="请输入省市区街道门牌号等详细地址"
	                  value={newAddress.address}
	                  onChange={(e) => updateAddressField('address', e.target.value)}
		                  rows={isWarehouseDialog ? 2 : 3}
		                  className={`w-full ${isWarehouseDialog ? "h-[58px] px-2.5 py-2" : "px-3 py-2.5"} bg-white border rounded-lg text-[13px] text-gray-900 placeholder-gray-400 focus:outline-none transition-colors resize-none ${
		                    errors.address ? "border-red-300 focus:border-red-500" : "border-gray-200 focus:border-black"
		                  }`}
		                />
		                {errors.address && <p className="mt-1 text-[10px] font-medium text-red-500">{errors.address}</p>}
		              </div>

		              {warehouseMeta && setWarehouseMeta && (
			                <div className={`rounded-xl border border-gray-100 bg-white ${isWarehouseDialog ? "p-2 space-y-1.5" : "p-2.5 space-y-2"} shadow-sm`}>
		                  <div className="flex items-center gap-1.5">
			                    <div className={`${isWarehouseDialog ? "h-7 px-2" : "h-8 px-2.5"} flex-1 min-w-0 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-between gap-2`}>
		                      <div className="flex items-center gap-1 text-[9px] text-gray-500 flex-shrink-0">
		                        <Hash className="w-3 h-3" />
		                        <span>仓库编号</span>
		                      </div>
		                      <span className="text-[11px] font-black text-gray-900 font-mono truncate">{warehouseMeta.code}</span>
		                    </div>
		                  </div>

	                  <div className="grid grid-cols-4 gap-1">
	                    {warehouseTags.map((tag) => {
	                      const isSelected = warehouseMeta.tag === tag;
	                      return (
		                        <button
		                          key={tag}
		                          type="button"
		                          onClick={() => setWarehouseMeta(prev => ({ ...prev, tag }))}
		                          className={`${isWarehouseDialog ? "h-6" : "h-7"} rounded-lg text-[10px] font-black border transition-all ${
	                            isSelected
	                              ? "bg-black text-[#CCFF00] border-black"
	                              : "bg-white text-gray-700 border-gray-200"
	                          }`}
	                        >
	                          {tag}
	                        </button>
	                      );
	                    })}
	                  </div>

		                  {warehouseMeta.tag === "自定义" && (
		                    <input
		                      type="text"
		                      placeholder="自定义标签，如体验店、备用仓"
		                      value={warehouseMeta.customTag}
		                      onChange={(e) => setWarehouseMeta(prev => ({ ...prev, customTag: e.target.value }))}
		                      className={`w-full ${isWarehouseDialog ? "px-2 py-1.5" : "px-2.5 py-2"} bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-black focus:outline-none transition-colors`}
		                    />
		                  )}
		                </div>
		              )}

	              {/* 设为默认地址 */}
              <button
                onClick={() => setNewAddress(prev => ({ ...prev, isDefault: !prev.isDefault }))}
	                className="flex items-center gap-2"
              >
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                  newAddress.isDefault
                    ? "border-black bg-black"
                    : "border-gray-300 bg-white"
                }`}>
                  {newAddress.isDefault && <Check className="w-3 h-3 text-[#CCFF00]" />}
                </div>
                <span className="text-[12px] text-gray-700 font-medium">{defaultLabel}</span>
              </button>
            </div>
          </div>

          {/* Footer */}
	          <div className={`border-t border-gray-100 ${isWarehouseDialog ? "px-4 py-3" : "px-5 py-4"} bg-white flex items-center gap-3`}>
            <button
              onClick={handleClose}
              className={`flex-1 ${isWarehouseDialog ? "py-2.5" : "py-3"} bg-gray-100 text-gray-800 rounded-xl text-sm font-bold hover:bg-gray-200 active:scale-95 transition-all`}
            >
              取消
            </button>
	            <button
		              onClick={() => {
		                if (!validateAddress()) return;
		                setSubmittedAddress({ ...newAddress });
		                setSubmittedWarehouseMeta(warehouseMeta ? { ...warehouseMeta } : undefined);
	                onConfirm();
	                setSubmitState('success');
	              }}
              className={`flex-1 ${isWarehouseDialog ? "py-2.5" : "py-3"} bg-black text-[#CCFF00] rounded-xl text-sm font-black active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm`}
            >
              <Check className="w-4 h-4" />
              {confirmText}
            </button>
          </div>
          </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
