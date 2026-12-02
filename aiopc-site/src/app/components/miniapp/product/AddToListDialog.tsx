import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Check,
  Package,
  List,
  Star,
} from "lucide-react";

interface AddToListDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    stock: number;
    sourceOriginalPrice: number;
    type: 'physical' | 'virtual' | 'knowledge';
  };
}

export function AddToListDialog({ open, onClose, product }: AddToListDialogProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedList, setSelectedList] = useState("");
  const [newListName, setNewListName] = useState("");
  const [createNewList, setCreateNewList] = useState(false);

  // Mock shopping lists
  const shoppingLists = [
    { id: "l1", name: "📋 我的常备清单", count: 12, icon: "📋" },
    { id: "l2", name: "⭐ 热销爆款清单", count: 8, icon: "⭐" },
    { id: "l3", name: "💎 高利润清单", count: 15, icon: "💎" },
    { id: "l4", name: "🎁 节日促销清单", count: 6, icon: "🎁" },
  ];

  const quickQuantities = [1, 5, 10, 20];

  const handleConfirm = () => {
    console.log("Add to list confirmed", {
      product: product.id,
      quantity,
      listId: createNewList ? "new" : selectedList,
      newListName: createNewList ? newListName : undefined,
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
                  <ShoppingBag className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">🛒 加入清单</h3>
                  <p className="text-[10px] text-gray-400 font-medium">添加到我的选品清单 · 稍后处理</p>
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
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {/* Product Info Card */}
            <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 rounded-2xl p-4">
              <div className="flex gap-3">
                <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-black text-black mb-2 line-clamp-2">{product.name}</h4>
                  <div className="flex items-center gap-3 text-xs">
                    <div>
                      <span className="text-gray-500">库存:</span>
                      <span className="ml-1 font-black text-green-600">{product.stock}件</span>
                    </div>
                    <div>
                      <span className="text-gray-500">单价:</span>
                      <span className="ml-1 font-black text-black">¥{product.sourceOriginalPrice}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <label className="text-xs font-black text-gray-700 mb-2 block">📦 加入数量</label>
              <div className="flex items-center gap-3 mb-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-700 hover:bg-gray-200 active:scale-95 transition-all"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                  className="flex-1 h-10 px-4 bg-gray-50 border-2 border-gray-200 rounded-xl text-center text-lg font-black text-black focus:border-[#CCFF00] focus:outline-none transition-colors"
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-700 hover:bg-gray-200 active:scale-95 transition-all"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="flex gap-2">
                {quickQuantities.filter(q => q <= product.stock).map((q) => (
                  <button
                    key={q}
                    onClick={() => setQuantity(q)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                      quantity === q
                        ? "bg-black text-[#CCFF00]"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Shopping List Selection */}
            <div>
              <label className="text-xs font-black text-gray-700 mb-2 block">📝 选择清单</label>
              
              {/* Create New List Option */}
              <button
                onClick={() => setCreateNewList(!createNewList)}
                className={`w-full p-3 rounded-xl border-2 transition-all text-left mb-2 ${
                  createNewList
                    ? "border-[#CCFF00] bg-[#CCFF00]/5"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      createNewList
                        ? "border-[#CCFF00] bg-[#CCFF00]"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {createNewList && <Check className="w-3 h-3 text-black" />}
                  </div>
                  <div className="flex items-center gap-2">
                    <Plus className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-black text-black">✨ 创建新清单</span>
                  </div>
                </div>
                {createNewList && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <input
                      type="text"
                      placeholder="输入新清单名称..."
                      value={newListName}
                      onChange={(e) => setNewListName(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-50 border-2 border-gray-200 rounded-xl text-xs text-black placeholder-gray-400 focus:border-[#CCFF00] focus:outline-none transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                )}
              </button>

              {/* Existing Lists */}
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {shoppingLists.map((list) => (
                  <button
                    key={list.id}
                    onClick={() => {
                      setSelectedList(list.id);
                      setCreateNewList(false);
                    }}
                    className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                      selectedList === list.id && !createNewList
                        ? "border-[#CCFF00] bg-[#CCFF00]/5"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          selectedList === list.id && !createNewList
                            ? "border-[#CCFF00] bg-[#CCFF00]"
                            : "border-gray-300 bg-white"
                        }`}
                      >
                        {selectedList === list.id && !createNewList && <Check className="w-3 h-3 text-black" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-black">{list.name}</span>
                          <span className="text-[10px] text-gray-500 font-medium">{list.count}件商品</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 rounded-2xl p-4">
              <div className="flex items-start gap-2">
                <List className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-sm font-black text-blue-900 mb-1">💡 温馨提示</h5>
                  <p className="text-xs text-blue-700 leading-relaxed">
                    清单中的商品可以批量处理，支持一键下单、批量调价等功能。帮助您高效管理选品。
                  </p>
                </div>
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
              disabled={!createNewList && !selectedList}
              className="flex-1 py-3 bg-black text-[#CCFF00] rounded-xl text-sm font-black hover:bg-gray-900 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingBag className="w-4 h-4" />
              🛒 加入清单
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
