import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ShoppingCart,
  Plus,
  Minus,
  MapPin,
  Building,
  User,
  Check,
  ChevronDown,
  Star,
  Clock,
  Zap,
  Package,
  AlertCircle,
  Users,
  Warehouse,
  Calendar,
} from "lucide-react";

interface ReplenishDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    stock: number;
    marketPrice: number;
    sourceOriginalPrice: number;
    sourceMode: string;
    sourceName: string;
  };
}

export function ReplenishDialog({ open, onClose, product }: ReplenishDialogProps) {
  const [quantity, setQuantity] = useState(100);
  const [selectedSupplier, setSelectedSupplier] = useState("platform");
  const [addressMode, setAddressMode] = useState<"cloud" | "physical" | "agent">("cloud");
  const [selectedWarehouse, setSelectedWarehouse] = useState("guangzhou");
  const [selectedAgent, setSelectedAgent] = useState("");

  // Mock suppliers
  const suppliers = [
    {
      id: "platform",
      name: "平台自营",
      tag: "自营",
      rating: 5.0,
      price: 65,
      deliveryTime: "24小时",
      description: "平台自有库存 · 品质保证",
    },
    {
      id: "supplier1",
      name: "深圳供应商",
      tag: "认证",
      rating: 4.8,
      price: 62,
      deliveryTime: "48小时",
      description: "大型供应商 · 库存充足",
    },
  ];

  // Mock warehouses
  const warehouses = [
    { id: "guangzhou", name: "广州天河仓库", address: "广州市天河区科技园1号", tag: "主仓" },
    { id: "shenzhen", name: "深圳南山仓库", address: "深圳市南山区高新园", tag: "" },
    { id: "beijing", name: "北京朝阳仓库", address: "北京市朝阳区CBD", tag: "" },
  ];

  // Mock agents
  const agents = [
    { id: "a1", name: "张伟", level: "金牌代理", phone: "138****1234" },
    { id: "a2", name: "李娜", level: "银牌代理", phone: "139****5678" },
  ];

  const currentSupplier = suppliers.find((s) => s.id === selectedSupplier)!;
  const shippingFee = 15;
  const totalCost = currentSupplier.price * quantity + shippingFee;
  const expectedRevenue = 96 * quantity;
  const expectedProfit = expectedRevenue - totalCost;

  const quickQuantities = [50, 100, 200, 500];

  const handleConfirm = () => {
    console.log("Replenish confirmed", {
      product: product.id,
      quantity,
      supplier: selectedSupplier,
      addressMode,
      selectedWarehouse,
      selectedAgent,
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
                  <ShoppingCart className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">🛒 一键补货</h3>
                  <p className="text-[10px] text-gray-400 font-medium">智能补货系统 · 自动匹配</p>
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
              {/* Product Image + Title */}
              <div className="flex gap-3 mb-3">
                <div className="w-16 h-16 bg-white/10 rounded-xl overflow-hidden flex-shrink-0 border border-white/20">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[15px] font-bold text-white mb-1 line-clamp-2">{product.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-[#CCFF00]/20 text-[#CCFF00] text-[11px] font-bold">
                      当前库存 {product.stock}
                    </span>
                    {product.stock < 50 && (
                      <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[11px] font-bold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        库存紧张
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Price Grid - 4 Columns */}
              <div className="grid grid-cols-4 gap-2 pt-3 border-t border-white/10">
                <div className="text-center">
                  <div className="text-[10px] text-gray-400 mb-1">市场价</div>
                  <div className="text-[13px] text-white font-black">¥{product.marketPrice}</div>
                </div>
                <div className="text-center border-l border-white/10">
                  <div className="text-[10px] text-gray-400 mb-1">我的进货价</div>
                  <div className="text-[13px] text-[#CCFF00] font-black">¥{currentSupplier.price}</div>
                </div>
                <div className="text-center border-l border-white/10">
                  <div className="text-[10px] text-gray-400 mb-1">下级分销价</div>
                  <div className="text-[13px] text-blue-400 font-black">¥{Math.round(currentSupplier.price * 1.2)}</div>
                </div>
                <div className="text-center border-l border-white/10">
                  <div className="text-[10px] text-gray-400 mb-1">单件毛利</div>
                  <div className="text-[13px] text-green-400 font-black">¥{Math.round(currentSupplier.price * 0.2)}</div>
                </div>
              </div>

              {/* Source Mode */}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10 text-[11px]">
                <span className="text-gray-400">货源模式</span>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-full font-bold ${
                    product.sourceMode === "self" 
                      ? "bg-[#CCFF00]/20 text-[#CCFF00]" 
                      : "bg-blue-500/20 text-blue-400"
                  }`}>
                    {product.sourceMode === "self" ? "自营囤货" : "一件代发"}
                  </span>
                  <span className="text-white font-bold">{product.sourceName}</span>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <Package className="w-4 h-4 text-[#CCFF00]" />
                <span className="text-[14px] font-bold text-white">补货数量</span>
              </label>
              <div className="flex items-center gap-3 mb-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 10))}
                  className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white text-xl font-bold hover:bg-white/20 active:scale-95 transition-all"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 h-12 px-4 bg-white/10 border border-white/20 rounded-xl text-center text-xl font-black text-white focus:border-[#CCFF00] focus:outline-none transition-colors"
                />
                <button
                  onClick={() => setQuantity(quantity + 10)}
                  className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white text-xl font-bold hover:bg-white/20 active:scale-95 transition-all"
                >
                  +
                </button>
              </div>
              <div className="flex gap-2">
                {[50, 100, 200, 500].map((q) => (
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

            {/* Supplier Selection */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-[#CCFF00]" />
                <span className="text-[14px] font-bold text-white">选择供应商</span>
              </label>
              <div className="space-y-2">
                {suppliers.map((supplier) => (
                  <button
                    key={supplier.id}
                    onClick={() => setSelectedSupplier(supplier.id)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      selectedSupplier === supplier.id
                        ? "border-[#CCFF00] bg-[#CCFF00]/10"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h5 className="text-[14px] font-bold text-white">{supplier.name}</h5>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          supplier.tag === "自营" 
                            ? "bg-[#CCFF00] text-black"
                            : supplier.tag === "代发"
                            ? "bg-blue-600 text-white"
                            : "bg-orange-500 text-white"
                        }`}>
                          {supplier.tag}
                        </span>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          selectedSupplier === supplier.id
                            ? "border-[#CCFF00] bg-[#CCFF00]"
                            : "border-white/30"
                        }`}
                      >
                        {selectedSupplier === supplier.id && <Check className="w-3 h-3 text-black" />}
                      </div>
                    </div>
                    {supplier.description && (
                      <p className="text-[11px] text-gray-400 mb-2">{supplier.description}</p>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-[16px] font-black text-[#CCFF00]">¥{supplier.price}</span>
                        <div className="flex items-center gap-1 text-[11px] text-gray-400">
                          <span>⭐</span>
                          <span>{supplier.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-gray-400">
                        <Clock className="w-3 h-3" />
                        <span>{supplier.deliveryTime}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Address Selection */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-[#CCFF00]" />
                <span className="text-[14px] font-bold text-white">收货地址</span>
              </label>
              <div className="space-y-2">
                {/* Cloud Warehouse */}
                <button
                  onClick={() => setAddressMode("cloud")}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    addressMode === "cloud"
                      ? "border-[#CCFF00] bg-[#CCFF00]/10"
                      : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Warehouse className="w-5 h-5 text-[#CCFF00]" />
                      <h5 className="text-[14px] font-bold text-white">补充到云仓</h5>
                      <span className="px-2 py-0.5 bg-[#CCFF00]/20 text-[#CCFF00] text-[10px] font-black rounded-full">
                        推荐
                      </span>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        addressMode === "cloud"
                          ? "border-[#CCFF00] bg-[#CCFF00]"
                          : "border-white/30"
                      }`}
                    >
                      {addressMode === "cloud" && <Check className="w-3 h-3 text-black" />}
                    </div>
                  </div>
                  {selectedWarehouse && (
                    <div className="flex items-center gap-1.5 mb-1">
                      <MapPin className="w-3 h-3 text-[#CCFF00]" />
                      <span className="text-[11px] text-[#CCFF00] font-bold">
                        {warehouses.find((w) => w.id === selectedWarehouse)?.name}
                      </span>
                    </div>
                  )}
                  <p className="text-[11px] text-gray-400">虚拟库存管理 · 支持多仓统一调度 · 实时查看总库存</p>
                  {addressMode === "cloud" && (
                    <div className="mt-3 pt-3 border-t border-white/10 space-y-2">
                      {warehouses.map((wh) => (
                        <button
                          key={wh.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedWarehouse(wh.id);
                          }}
                          className={`w-full p-2 rounded-lg text-left transition-all ${
                            selectedWarehouse === wh.id
                              ? "bg-black text-white"
                              : "bg-white/5 hover:bg-white/10 text-gray-300"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold">{wh.name}</span>
                                {wh.tag && (
                                  <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[8px] font-black rounded">
                                    {wh.tag}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] opacity-70 mt-0.5">{wh.address}</p>
                            </div>
                            {selectedWarehouse === wh.id && <Check className="w-4 h-4" />}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </button>

                {/* Physical Warehouse */}
                <button
                  onClick={() => setAddressMode("physical")}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    addressMode === "physical"
                      ? "border-[#CCFF00] bg-[#CCFF00]/10"
                      : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Warehouse className="w-5 h-5 text-blue-400" />
                      <h5 className="text-[14px] font-bold text-white">发到我的实体仓</h5>
                      <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-[10px] font-bold rounded-full">
                        3个仓库
                      </span>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        addressMode === "physical"
                          ? "border-[#CCFF00] bg-[#CCFF00]"
                          : "border-white/30"
                      }`}
                    >
                      {addressMode === "physical" && <Check className="w-3 h-3 text-black" />}
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400">选择实体仓库地址 · 线下收货自提</p>
                </button>

                {/* Agent Address */}
                <button
                  onClick={() => setAddressMode("agent")}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    addressMode === "agent"
                      ? "border-[#CCFF00] bg-[#CCFF00]/10"
                      : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <User className="w-5 h-5 text-purple-400" />
                      <h5 className="text-[14px] font-bold text-white">发送到我代理的地址</h5>
                      <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-[10px] font-bold rounded-full">
                        {agents.length}个代理
                      </span>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        addressMode === "agent"
                          ? "border-[#CCFF00] bg-[#CCFF00]"
                          : "border-white/30"
                      }`}
                    >
                      {addressMode === "agent" && <Check className="w-3 h-3 text-black" />}
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400">直接发货给下级代理 · 快速分销</p>
                </button>
              </div>
            </div>

            {/* Expected Delivery Time */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#CCFF00]" />
                  <span className="text-[13px] text-white font-bold">预计到货时间</span>
                </div>
                <span className="text-[14px] text-[#CCFF00] font-black">明天 15:00</span>
              </div>
              <p className="text-[11px] text-gray-400">
                预计补货后总库存: {product.stock + quantity} 件
              </p>
            </div>

            {/* Cost Summary */}
            <div className="bg-gradient-to-br from-[#CCFF00]/10 to-transparent border border-[#CCFF00]/30 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-[13px]">
                <span className="text-gray-400">商品金额（单价 ¥{currentSupplier.price}）</span>
                <span className="text-white font-bold">¥{(currentSupplier.price * quantity).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-gray-400">运费</span>
                <span className="text-white font-bold">¥{shippingFee.toFixed(2)}</span>
              </div>
              <div className="border-t border-white/10 pt-2 flex justify-between">
                <span className="text-[15px] text-white font-bold">合计金额</span>
                <span className="text-[20px] text-[#CCFF00] font-black">¥{totalCost.toLocaleString()}</span>
              </div>
              <div className="pt-1">
                <p className="text-[11px] text-gray-400">
                  预估毛利空间: ¥{expectedProfit.toLocaleString()} （按分销价计算）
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
              <Zap className="w-4 h-4" />
              ⚡ 确认补货
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}