import { motion, AnimatePresence } from "motion/react";
import { X, Share2, Users, Send, Copy, QrCode, Image as ImageIcon, Link2 } from "lucide-react";
import { useState } from "react";
import { toast } from 'sonner';

interface ProductShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: any;
  userRole?: "platform" | "agent"; // 用户身份
}

export function ProductShareModal({ isOpen, onClose, product, userRole = "agent" }: ProductShareModalProps) {
  const [shareType, setShareType] = useState<"customer" | "agent" | "supplier" | null>(null);
  const [selectedLinkType, setSelectedLinkType] = useState<string | null>(null);

  const handleCopyLink = (linkType: string, link: string) => {
    navigator.clipboard.writeText(link);
    toast.success(`已复制${linkType}链接`);
  };

  const handleGenerateQRCode = (linkType: string) => {
    toast.success(`正在生成${linkType}二维码...`);
  };

  const handleCopyPoster = () => {
    toast.success("正在生成商品海报...");
  };

  // 重置状态并关闭
  const handleClose = () => {
    setShareType(null);
    setSelectedLinkType(null);
    onClose();
  };

  // 分享给客户的链接选项
  const customerLinks = [
    { id: "self-order", name: "自营收单链接", description: "客户直接下单给我" },
    { id: "official-order", name: "官方代收链接", description: "官方代收后分账" },
    { id: "cps-promotion", name: "CPS推广链接", description: "客户下单我拿佣金" },
    { id: "preview", name: "商品预览链接", description: "仅供查看不可下单" },
  ];

  // 分享给渠道商/下级的链接选项
  const agentLinks = userRole === "platform" ? [
    { id: "agent-select", name: "渠道选品链接", description: "渠道商查看并申请" },
    { id: "auth-apply", name: "商品授权申请链接", description: "申请单个商品授权" },
    { id: "project-auth", name: "项目授权申请链接", description: "申请整个项目授权" },
    { id: "recruit-poster", name: "招商海报", description: "渠道招募宣传" },
  ] : [
    { id: "sub-agent-share", name: "分享给二级渠道", description: "下级渠道选品链接" },
    { id: "auth-apply", name: "授权申请链接", description: "申请授权给下级" },
  ];

  // 发给上家的确认选项
  const supplierOptions = [
    { id: "confirm-supply", name: "确认供货", description: "向上家确认可供货" },
    { id: "confirm-stock", name: "确认库存", description: "查询当前库存情况" },
    { id: "confirm-restock", name: "确认补货", description: "申请补货到库" },
    { id: "confirm-dropship", name: "确认代发规则", description: "核对代发政策" },
    { id: "confirm-shipping", name: "确认运费规则", description: "核对运费标准" },
    { id: "confirm-channel", name: "确认收单渠道", description: "核对授权渠道" },
  ];
  const projectLink = product?.projectId
    ? `https://miniapp.platform.com/product/${encodeURIComponent(product.id)}?project=${encodeURIComponent(product.projectId)}&promoter=agent_default&source=product_share`
    : "";
  const getCustomerLink = (linkType: string) => projectLink ? `${projectLink}&route=${encodeURIComponent(linkType)}` : "";
  const getAgentLink = (linkType: string) => product?.projectId
    ? `https://miniapp.platform.com/project/${encodeURIComponent(product.projectId)}?view=agent&product=${encodeURIComponent(product.id)}&route=${encodeURIComponent(linkType)}`
    : "";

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
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-md bg-white rounded-2xl z-[9999] overflow-hidden shadow-2xl max-h-[85vh] flex flex-col"
          >
            {/* 顶部标题栏 */}
            <div className="bg-gradient-to-r from-gray-50 to-white px-5 py-4 flex items-center justify-between border-b border-gray-100">
              <div>
                <h3 className="text-[15px] font-bold text-black">分享商品</h3>
                <p className="text-[10px] text-gray-500 mt-0.5 line-clamp-1">{product.name}</p>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 滚动内容区 */}
            <div className="flex-1 overflow-y-auto p-4">
              {!shareType ? (
                // 第一层：选择分享对象
                <div className="space-y-2">
                  <button
                    onClick={() => setShareType("customer")}
                    className="w-full p-4 rounded-xl border-2 border-gray-200 hover:border-black hover:bg-gray-50 transition-all text-left flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-xl bg-green-50 border-2 border-green-200 flex items-center justify-center">
                      <Users className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[13px] font-bold text-black">分享给客户</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">生成收单链接、CPS推广链接等</div>
                    </div>
                  </button>

                  <button
                    onClick={() => setShareType("agent")}
                    className="w-full p-4 rounded-xl border-2 border-gray-200 hover:border-black hover:bg-gray-50 transition-all text-left flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-50 border-2 border-blue-200 flex items-center justify-center">
                      <Share2 className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[13px] font-bold text-black">
                        分享给{userRole === "platform" ? "渠道商" : "下级渠道商"}
                      </div>
                      <div className="text-[10px] text-gray-500 mt-0.5">
                        {userRole === "platform" ? "渠道选品、授权申请链接" : "分享给二级渠道"}
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setShareType("supplier")}
                    className="w-full p-4 rounded-xl border-2 border-gray-200 hover:border-black hover:bg-gray-50 transition-all text-left flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-xl bg-orange-50 border-2 border-orange-200 flex items-center justify-center">
                      <Send className="w-6 h-6 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[13px] font-bold text-black">发给上家</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">确认供货、库存、补货等</div>
                    </div>
                  </button>

                  <button
                    onClick={handleCopyPoster}
                    className="w-full p-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-black hover:bg-gray-50 transition-all text-left flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-xl bg-purple-50 border-2 border-purple-200 flex items-center justify-center">
                      <ImageIcon className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[13px] font-bold text-black">复制素材 / 海报</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">生成商品推广素材</div>
                    </div>
                  </button>
                </div>
              ) : shareType === "customer" ? (
                // 第二层：分享给客户
                <div className="space-y-3">
                  <button
                    onClick={() => setShareType(null)}
                    className="text-[11px] text-gray-500 hover:text-black mb-2"
                  >
                    ← 返回
                  </button>
                  {customerLinks.map((link) => (
                    <div key={link.id} className="p-3 rounded-lg border border-gray-200 bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-[12px] font-bold text-black">{link.name}</div>
                          <div className="text-[9px] text-gray-500 mt-0.5">{link.description}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => getCustomerLink(link.id) ? handleCopyLink(link.name, getCustomerLink(link.id)) : toast.info("请先配置商品所属项目的小程序收单入口")}
                          disabled={!getCustomerLink(link.id)}
                          className="flex-1 h-8 rounded bg-white border border-gray-300 hover:border-black text-[10px] font-bold flex items-center justify-center gap-1 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Copy className="w-3 h-3" />
                          复制链接
                        </button>
                        <button
                          onClick={() => handleGenerateQRCode(link.name)}
                          className="flex-1 h-8 rounded bg-black text-[#CCFF00] text-[10px] font-bold flex items-center justify-center gap-1 hover:bg-gray-800 transition-colors"
                        >
                          <QrCode className="w-3 h-3" />
                          生成二维码
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : shareType === "agent" ? (
                // 第二层：分享给渠道商/下级
                <div className="space-y-3">
                  <button
                    onClick={() => setShareType(null)}
                    className="text-[11px] text-gray-500 hover:text-black mb-2"
                  >
                    ← 返回
                  </button>
                  {agentLinks.map((link) => (
                    <div key={link.id} className="p-3 rounded-lg border border-gray-200 bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-[12px] font-bold text-black">{link.name}</div>
                          <div className="text-[9px] text-gray-500 mt-0.5">{link.description}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => getAgentLink(link.id) ? handleCopyLink(link.name, getAgentLink(link.id)) : toast.info("请先配置商品所属项目")}
                          disabled={!getAgentLink(link.id)}
                          className="flex-1 h-8 rounded bg-white border border-gray-300 hover:border-black text-[10px] font-bold flex items-center justify-center gap-1 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Copy className="w-3 h-3" />
                          复制链接
                        </button>
                        <button
                          onClick={() => handleGenerateQRCode(link.name)}
                          className="flex-1 h-8 rounded bg-black text-[#CCFF00] text-[10px] font-bold flex items-center justify-center gap-1 hover:bg-gray-800 transition-colors"
                        >
                          <QrCode className="w-3 h-3" />
                          生成二维码
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // 第二层：发给上家
                <div className="space-y-2">
                  <button
                    onClick={() => setShareType(null)}
                    className="text-[11px] text-gray-500 hover:text-black mb-2"
                  >
                    ← 返回
                  </button>
                  {supplierOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => {
                        toast.success(`正在向上家${option.name}...`);
                        handleClose();
                      }}
                      className="w-full p-3 rounded-lg border border-gray-200 hover:border-black hover:bg-gray-50 transition-all text-left flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center flex-shrink-0">
                        <Send className="w-4 h-4 text-orange-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[12px] font-bold text-black">{option.name}</div>
                        <div className="text-[9px] text-gray-500 mt-0.5">{option.description}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
