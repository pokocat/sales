import { motion, AnimatePresence } from "motion/react";
import { X, Clock, CheckCircle2, AlertCircle, ChevronRight, Lock, Unlock } from "lucide-react";
import { useState } from "react";
import { toast } from 'sonner';
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface AddToListModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    dropshipPrice: number;
    price: number;
    profit: number;
    authStatus?: string;
    needsAuth?: boolean;
    needsChannel?: boolean;
    needsCPS?: boolean;
  };
  userRole?: "platform" | "agent";
  onConfirm: (productId: string, note?: string) => void;
}

export function AddToListModal({ isOpen, onClose, product, userRole = "agent", onConfirm }: AddToListModalProps) {
  const [note, setNote] = useState("");

  const listName = userRole === "platform" ? "待上架" : "待开卖";

  // 检查商品状态
  const canAdd = !product.needsAuth && !product.needsChannel && !product.needsCPS;
  const hasIssues = product.needsAuth || product.needsChannel || product.needsCPS;

  const handleConfirm = () => {
    onConfirm(product.id, note);
    onClose();
    toast.success(`已加入${listName}：${product.name}`);
  };

  const handleClose = () => {
    setNote("");
    onClose();
  };

  const issues = [
    product.needsAuth && {
      id: "auth",
      title: "需要完成授权",
      desc: "该商品需要先获得授权才能销售",
      icon: Lock,
      action: "去申请授权",
      color: "text-orange-600 bg-orange-50",
    },
    product.needsChannel && {
      id: "channel",
      title: "需要绑定收单渠道",
      desc: "请先配置收单渠道",
      icon: AlertCircle,
      action: "去绑定渠道",
      color: "text-blue-600 bg-blue-50",
    },
    product.needsCPS && {
      id: "cps",
      title: "需要配置CPS",
      desc: "该商品需要配置CPS推广设置",
      icon: AlertCircle,
      action: "去配置CPS",
      color: "text-purple-600 bg-purple-50",
    },
  ].filter(Boolean) as Array<{
    id: string;
    title: string;
    desc: string;
    icon: any;
    action: string;
    color: string;
  }>;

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
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-sm bg-white rounded-2xl z-[9999] overflow-hidden shadow-2xl"
          >
            {/* 头部 */}
            <div className="bg-gradient-to-r from-gray-50 to-white px-5 py-4 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <h3 className="text-[15px] font-bold text-black">加入{listName}</h3>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 内容 */}
            <div className="p-5 space-y-4">
              {/* 商品信息 */}
              <div className="flex gap-3">
                <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                  <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[13px] font-bold text-gray-900 line-clamp-2 leading-tight mb-2">
                    {product.name}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-500">建议售价</span>
                    <span className="text-[14px] font-black text-black">¥{product.price}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-green-600">预计利润</span>
                    <span className="text-[12px] font-bold text-green-600">¥{product.profit}</span>
                  </div>
                </div>
              </div>

              {/* 状态检查 */}
              {canAdd ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                    <div>
                      <div className="text-[12px] font-bold text-green-700">可以{listName === "待上架" ? "上架" : "开卖"}</div>
                      <div className="text-[10px] text-green-600 mt-0.5">
                        该商品已具备销售条件，可直接加入{listName}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-yellow-600 shrink-0" />
                    <span className="text-[11px] font-bold text-yellow-700">
                      存在{issues.length}个待解决项，仍可加入{listName}
                    </span>
                  </div>

                  {issues.map((issue) => {
                    const Icon = issue.icon;
                    return (
                      <div key={issue.id} className={`rounded-xl p-3 border ${issue.color} border-opacity-30`}>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <Icon className="w-4 h-4 shrink-0" />
                            <div>
                              <div className="text-[11px] font-bold">{issue.title}</div>
                              <div className="text-[9px] opacity-80 mt-0.5">{issue.desc}</div>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            toast.info(`跳转到${issue.action}页面...`);
                            handleClose();
                          }}
                          className="w-full h-7 rounded-lg bg-white border border-current text-[10px] font-bold hover:bg-opacity-10 transition-all flex items-center justify-center gap-1"
                        >
                          {issue.action}
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 备注 */}
              <div>
                <label className="text-[11px] font-bold text-gray-700 mb-2 block">
                  备注（选填）
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={`为什么要加入${listName}？可以在这里记录...`}
                  className="w-full h-20 px-3 py-2 text-[11px] border-2 border-gray-200 rounded-lg resize-none focus:border-black focus:outline-none transition-colors"
                  maxLength={100}
                />
                <div className="text-[9px] text-gray-400 text-right mt-1">
                  {note.length}/100
                </div>
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="px-5 pb-5">
              <button
                onClick={handleConfirm}
                className="w-full h-12 rounded-xl bg-black text-[#CCFF00] text-[14px] font-bold transition-all active:scale-95 hover:bg-gray-800"
              >
                确认加入{listName}
              </button>

              {hasIssues && (
                <p className="text-[9px] text-gray-500 text-center mt-2">
                  加入后可在{listName}中继续完善配置
                </p>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
