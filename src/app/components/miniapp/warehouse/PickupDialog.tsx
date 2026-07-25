import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Truck,
  Plus,
  Minus,
  MapPin,
  User,
  Check,
  Package,
  Box,
  Key,
  BookOpen,
} from "lucide-react";

interface PickupDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    stock: number;
    sourceOriginalPrice: number;
    type: 'physical' | 'virtual' | 'knowledge';
    category?: string;
    sku?: string;
    sourceMode?: 'self' | 'dropship';
    productType?: string;
    orderChannel?: string;
    inStock?: number;
    outStock?: number;
    marketStock?: number;
    presaleCount?: number;
  };
}

export function PickupDialog({ open, onClose, product }: PickupDialogProps) {
  const [quantity, setQuantity] = useState(1);
  const [pickupMode, setPickupMode] = useState<"self" | "agent" | "mail">("self");
  const [selectedAgent, setSelectedAgent] = useState("");
  const [mailAddress, setMailAddress] = useState("");

  // Mock agents
  const agents = [
    { id: "a1", name: "张伟", level: "金牌代理", phone: "138****1234", address: "广东省广州市天河区..." },
    { id: "a2", name: "李娜", level: "银牌代理", phone: "139****5678", address: "广东省深圳市南山区..." },
    { id: "a3", name: "王强", level: "普通代理", phone: "137****9012", address: "广东省珠海市香洲区..." },
  ];

  const shippingFee = pickupMode === "mail" ? 12 : 0;
  const remainingStock = product.stock - quantity;

  // 根据库存动态过滤快捷数量选项
  const quickQuantities = [1, 5, 10, 20].filter(q => q <= product.stock);

  const handleConfirm = () => {
    console.log("Pickup confirmed", {
      product: product.id,
      quantity,
      mode: pickupMode,
      selectedAgent,
      mailAddress,
    });
    onClose();
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Dialog */}
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="relative w-full max-h-[90vh] bg-white rounded-t-[32px] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-br from-black via-gray-900 to-black px-5 py-4 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            </div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#CCFF00] rounded-xl flex items-center justify-center">
                  <Truck className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">🚚 直接提货</h3>
                  <p className="text-[10px] text-gray-400 font-medium">从云仓直接提货 · 实时出库</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 bg-black">
            {/* Product Info Card */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <div className="flex gap-3 mb-3">
                <div className="relative w-16 h-16 bg-white/10 rounded-xl overflow-hidden flex-shrink-0 border border-white/20">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  {/* Product Type Tag - Absolute positioned at top-right */}
                  <span className={`absolute -top-1 -right-1 px-1.5 py-0.5 rounded-md text-[9px] font-black ${
                    product.type === 'physical' 
                      ? 'bg-black text-[#CCFF00]'
                      : product.type === 'virtual'
                      ? 'bg-blue-600 text-white'
                      : 'bg-purple-600 text-white'
                  }`}>
                    {product.type === 'physical' ? '实体' : product.type === 'virtual' ? '虚拟' : '授权'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[15px] font-bold text-white mb-1 line-clamp-2">{product.name}</h4>
                  {/* SKU */}
                  {product.sku && (
                    <p className="text-[10px] text-gray-500 mb-2">货号: {product.sku}</p>
                  )}
                  {/* Tags Row 1: Source Mode, Product Type, Order Channel */}
                  <div className="flex items-center gap-1.5 flex-wrap mb-2">
                    {/* Source Mode - 白底灰字筛选器风格 */}
                    {product.sourceMode && (
                      <span className="px-2 py-0.5 rounded-full bg-white text-gray-600 text-[10px] font-bold">
                        {product.sourceMode === 'self' ? '自营囤货' : '一件代发'}
                      </span>
                    )}
                    {/* Product Type - 7种动态配色 */}
                    {product.productType && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        product.productType === '新品' 
                          ? 'bg-[#CCFF00] text-black'
                          : product.productType === '爆款'
                          ? 'bg-red-500 text-white'
                          : product.productType === '热销'
                          ? 'bg-orange-500 text-white'
                          : product.productType === '促销'
                          ? 'bg-purple-500 text-white'
                          : product.productType === '清仓'
                          ? 'bg-blue-500 text-white'
                          : product.productType === '预售'
                          ? 'bg-pink-500 text-white'
                          : 'bg-gray-500 text-white'
                      }`}>
                        {product.productType}
                      </span>
                    )}
                    {/* Order Channel - 白底灰字筛选器风格 */}
                    {product.orderChannel && (
                      <span className="px-2 py-0.5 rounded-full bg-white text-gray-600 text-[10px] font-bold">
                        {product.orderChannel}
                      </span>
                    )}
                  </div>
                  {/* Tags Row 2: Stock Status */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {/* Stock */}
                    <span className="px-2 py-0.5 rounded-full bg-[#CCFF00]/20 text-[#CCFF00] text-[10px] font-bold">
                      库存 {product.stock}
                    </span>
                    {/* In Stock */}
                    {product.inStock !== undefined && product.inStock > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-[10px] font-bold">
                        ↑入 {product.inStock}
                      </span>
                    )}
                    {/* Out Stock */}
                    {product.outStock !== undefined && product.outStock > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold">
                        ↓出 {product.outStock}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Market Stock Alert - 选品中心数据（紧迫感） */}
              {(product.marketStock !== undefined || product.presaleCount !== undefined) && (
                <div className="pt-3 border-t border-white/10">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-gray-400">选品中心</span>
                    <div className="flex items-center gap-2">
                      {product.marketStock !== undefined && (
                        <span className="text-gray-300">
                          现货 <span className="font-bold text-white">{product.marketStock}</span>
                        </span>
                      )}
                      {product.presaleCount !== undefined && product.presaleCount > 0 && (
                        <span className="text-red-400">
                          预售 <span className="font-bold">{product.presaleCount}</span>
                        </span>
                      )}
                    </div>
                  </div>
                  {product.presaleCount !== undefined && product.presaleCount > 0 && (
                    <p className="text-[9px] text-red-400 mt-1">
                      ⚠️ 已有 {product.presaleCount} 人预售，建议尽快备货
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Quantity Selector */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <Box className="w-4 h-4 text-[#CCFF00]" />
                <span className="text-[14px] font-bold text-white">提货数量</span>
              </label>
              <div className="flex items-center gap-3 mb-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white text-xl font-bold hover:bg-white/20 active:scale-95 transition-all"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                  className="flex-1 h-12 px-4 bg-white/10 border border-white/20 rounded-xl text-center text-xl font-black text-white focus:border-[#CCFF00] focus:outline-none transition-colors"
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white text-xl font-bold hover:bg-white/20 active:scale-95 transition-all"
                >
                  +
                </button>
              </div>
              <div className="flex gap-2">
                {quickQuantities.map((q) => (
                  <button
                    key={q}
                    onClick={() => setQuantity(q)}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                      quantity === q
                        ? "bg-[#CCFF00] text-black"
                        : "bg-white/5 text-gray-400 hover:bg-white/10"
                    }`}
                  >
                    {q}件
                  </button>
                ))}
              </div>
            </div>

            {/* Pickup Mode Selection - Only for physical products */}
            {product.type === 'physical' && (
              <div>
                <label className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-[#CCFF00]" />
                  <span className="text-[14px] font-bold text-white">提货方式</span>
                </label>
                <div className="space-y-2">
                  {/* Self Pickup */}
                  <button
                    onClick={() => setPickupMode("self")}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      pickupMode === "self"
                        ? "border-[#CCFF00] bg-[#CCFF00]/10"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Truck className="w-5 h-5 text-[#CCFF00]" />
                        <h5 className="text-[14px] font-bold text-white">自提到仓</h5>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          pickupMode === "self"
                            ? "border-[#CCFF00] bg-[#CCFF00]"
                            : "border-white/30"
                        }`}
                      >
                        {pickupMode === "self" && <Check className="w-3 h-3 text-black" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-400">从云仓提货，无物流费用</p>
                  </button>

                  {/* Agent Delivery */}
                  <button
                    onClick={() => setPickupMode("agent")}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      pickupMode === "agent"
                        ? "border-[#CCFF00] bg-[#CCFF00]/10"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <User className="w-5 h-5 text-purple-400" />
                        <h5 className="text-[14px] font-bold text-white">提给下级代理</h5>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          pickupMode === "agent"
                            ? "border-[#CCFF00] bg-[#CCFF00]"
                            : "border-white/30"
                        }`}
                      >
                        {pickupMode === "agent" && <Check className="w-3 h-3 text-black" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-400 mb-2">直接提货给下级代理，方便快捷</p>
                    {pickupMode === "agent" && (
                      <div className="mt-3 pt-3 border-t border-white/10 space-y-2">
                        {agents.map((agent) => (
                          <button
                            key={agent.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedAgent(agent.id);
                            }}
                            className={`w-full p-3 rounded-lg text-left transition-all border ${
                              selectedAgent === agent.id
                                ? "bg-[#CCFF00]/10 border-[#CCFF00]"
                                : "bg-white/5 hover:bg-white/10 border-transparent hover:border-white/10"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-xs font-bold text-white">{agent.name}</span>
                                  <span className={`px-1.5 py-0.5 text-[9px] font-bold rounded-full ${
                                    agent.level === "金牌代理"
                                      ? "bg-yellow-500/20 text-yellow-300"
                                      : agent.level === "银牌代理"
                                      ? "bg-gray-400/20 text-gray-300"
                                      : "bg-blue-500/20 text-blue-400"
                                  }`}>
                                    {agent.level}
                                  </span>
                                </div>
                                <p className="text-[10px] text-gray-400">{agent.phone}</p>
                              </div>
                              {selectedAgent === agent.id && (
                                <Check className="w-4 h-4 ml-2 text-[#CCFF00]" />
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </button>

                  {/* Mail Delivery */}
                  <button
                    onClick={() => setPickupMode("mail")}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      pickupMode === "mail"
                        ? "border-[#CCFF00] bg-[#CCFF00]/10"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-blue-400" />
                        <h5 className="text-[14px] font-bold text-white">邮寄到门店</h5>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          pickupMode === "mail"
                            ? "border-[#CCFF00] bg-[#CCFF00]"
                            : "border-white/30"
                        }`}
                      >
                        {pickupMode === "mail" && <Check className="w-3 h-3 text-black" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-400 mb-2">直接邮寄到指定地址，需支付物流费</p>
                    {pickupMode === "mail" && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <label className="text-[14px] font-bold text-white mb-2 block">收货地址</label>
                        <textarea
                          placeholder="请输入详细收货地址（省市区街道门牌号）"
                          value={mailAddress}
                          onChange={(e) => setMailAddress(e.target.value)}
                          className="w-full h-24 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-[13px] text-white placeholder-gray-500 focus:border-[#CCFF00] focus:outline-none transition-colors resize-none leading-relaxed"
                        />
                      </div>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Virtual Product Special Notice */}
            {product.type === 'virtual' && (
              <div className="bg-blue-600/10 border border-blue-600/30 rounded-xl p-4 flex items-start gap-3">
                <Key className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-[13px] text-white font-bold mb-1">卡密提取说明</h5>
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    提取后将生成 {quantity} 个激活码，可在"我的卡密"中查看和管理。激活码有效期为1年，请及时使用。
                  </p>
                </div>
              </div>
            )}

            {/* Knowledge Product Special Notice */}
            {product.type === 'knowledge' && (
              <div className="bg-purple-600/10 border border-purple-600/30 rounded-xl p-4 flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-[13px] text-white font-bold mb-1">课程授权说明</h5>
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    提取后将为 {quantity} 个用户开通课程权限。课程为永久有效，可反复观看学习。
                  </p>
                </div>
              </div>
            )}

            {/* Pickup Summary */}
            <div className="bg-gradient-to-br from-[#CCFF00]/10 to-transparent border border-[#CCFF00]/30 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-[13px]">
                <span className="text-gray-400">商品单价</span>
                <span className="text-white font-bold">¥{product.sourceOriginalPrice}</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-gray-400">提货数量</span>
                <span className="text-white font-bold">× {quantity}</span>
              </div>
              {pickupMode === "mail" && (
                <div className="flex justify-between text-[13px]">
                  <span className="text-gray-400">物流费用</span>
                  <span className="text-white font-bold">¥{shippingFee.toFixed(2)}</span>
                </div>
              )}
              <div className="border-t border-white/10 pt-2 flex justify-between">
                <span className="text-[15px] text-white font-bold">预计出库</span>
                <span className="text-[20px] text-[#CCFF00] font-black">{quantity} 件</span>
              </div>
              <div className="pt-1">
                <p className="text-[11px] text-gray-400">
                  提货后剩余库存: {remainingStock} 件
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 px-5 py-4 bg-white flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-200 active:scale-95 transition-all"
            >
              取消
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 py-3 bg-[#CCFF00] text-black rounded-xl text-sm font-black hover:bg-[#B8E600] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Package className="w-4 h-4" />
              确认提货
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}