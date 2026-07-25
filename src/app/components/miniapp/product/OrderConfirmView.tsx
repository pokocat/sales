import React from "react";
import { MapPin, Zap, Clock, MessageSquare, Shield } from "lucide-react";
import { ImageWithFallback } from "../../figma/ImageWithFallback";

interface OrderConfirmViewProps {
  product: any;
  quantity: number;
  addressMode: string;
  selectedWarehouse: string;
  selectedPhysicalWarehouse: string;
  selectedAgent: string;
  cloudWarehouses: any[];
  physicalWarehouses: any[];
  mockAgents: any[];
  onCancel: () => void;
  onSubmit: () => void;
}

export function OrderConfirmView({
  product,
  quantity,
  addressMode,
  selectedWarehouse,
  selectedPhysicalWarehouse,
  selectedAgent,
  cloudWarehouses,
  physicalWarehouses,
  mockAgents,
  onCancel,
  onSubmit,
}: OrderConfirmViewProps) {
  const unitPrice = quantity >= 1000 ? 58 : quantity >= 200 ? 62 : quantity >= 50 ? 65 : quantity >= 10 ? 68 : 75;
  const totalAmount = unitPrice * quantity;

  // 获取收货信息
  const getDeliveryInfo = () => {
    if (addressMode === 'cloud') {
      const warehouse = cloudWarehouses.find((w: any) => w.id === selectedWarehouse);
      return {
        type: '云仓配送',
        address: warehouse?.address || '',
        name: warehouse?.name || '',
      };
    } else if (addressMode === 'physical') {
      const warehouse = physicalWarehouses.find((w: any) => w.id === selectedPhysicalWarehouse);
      return {
        type: '实体仓',
        address: warehouse?.address || '',
        name: warehouse?.name || '',
      };
    } else if (addressMode === 'agent') {
      const agent = mockAgents.find((a: any) => a.id === selectedAgent);
      return {
        type: '代理发货',
        address: agent?.address || '',
        name: agent?.name || '',
      };
    }
    return { type: '客户地址', address: '', name: '' };
  };

  const deliveryInfo = getDeliveryInfo();

  return (
    <div className="flex-1 overflow-y-auto bg-black">
      {/* 订单商品信息 */}
      <div className="p-5 space-y-4">
        {/* 商品卡片 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex gap-3 mb-3">
            <div className="w-20 h-20 bg-white/10 rounded-xl overflow-hidden flex-shrink-0 border border-white/20">
              <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-[15px] font-bold text-white mb-2 line-clamp-2">{product.name}</h4>
              {product.sku && (
                <p className="text-[10px] text-gray-400 font-mono">货号: {product.sku}</p>
              )}
            </div>
          </div>
          
          {/* 价格和数量 */}
          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-gray-400">单价</span>
              <span className="text-[16px] font-bold text-[#CCFF00]">¥{unitPrice}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-gray-400">数量</span>
              <span className="text-[16px] font-bold text-white">×{quantity}</span>
            </div>
          </div>
        </div>

        {/* 收货信息 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-[#CCFF00]" />
            <h5 className="text-[14px] font-bold text-white">收货信息</h5>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[12px] text-gray-400 w-16">配送方式</span>
              <span className="text-[13px] text-white font-bold">{deliveryInfo.type}</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[12px] text-gray-400 w-16">收货地址</span>
              <span className="text-[13px] text-white flex-1">{deliveryInfo.address || deliveryInfo.name}</span>
            </div>
          </div>
        </div>

        {/* 配送/服务/留言 合并卡片 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-3 space-y-2.5">
          {/* 配送 */}
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#CCFF00] shrink-0" />
            <span className="text-[12px] text-gray-400 w-10 shrink-0">配送</span>
            <span className="text-[12px] text-white font-bold">24小时内发货</span>
          </div>
          
          {/* 服务 */}
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#CCFF00] shrink-0" />
            <span className="text-[12px] text-gray-400 w-10 shrink-0">服务</span>
            <span className="text-[11px] text-[#CCFF00]">✓ 7天退换 ✓ 正品保障 ✓ 48h售后</span>
          </div>
          
          {/* 留言 */}
          <div className="flex items-start gap-2">
            <MessageSquare className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
            <span className="text-[12px] text-gray-400 w-10 shrink-0">留言</span>
            <input
              type="text"
              placeholder="给卖家留言（选填）"
              className="flex-1 bg-black/30 border border-white/20 rounded-lg px-2 py-1 text-[12px] text-white placeholder-gray-500 focus:outline-none focus:border-[#CCFF00]/50 transition-all"
            />
          </div>
        </div>

        {/* 订单金额 */}
        <div className="bg-gradient-to-br from-[#CCFF00]/20 via-[#CCFF00]/10 to-transparent border border-[#CCFF00]/30 rounded-2xl p-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-gray-300">商品金额</span>
              <span className="text-[14px] text-white">¥{totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-gray-300">运费</span>
              <span className="text-[14px] text-white">¥15</span>
            </div>
            <div className="h-px bg-white/10 my-2"></div>
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-bold text-white">订单总额</span>
              <span className="text-[22px] font-black text-[#CCFF00]">¥{(totalAmount + 15).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 底部按钮 */}
      <div className="border-t border-white/10 px-5 py-4 bg-black flex items-center gap-3">
        <button
          onClick={onCancel}
          className="flex-1 py-3 bg-white/10 text-white rounded-xl text-sm font-bold hover:bg-white/20 active:scale-95 transition-all"
        >
          返回修改
        </button>
        <button
          onClick={onSubmit}
          className="flex-1 py-3 bg-[#CCFF00] text-black rounded-xl text-sm font-black hover:bg-[#B8E600] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg"
        >
          <Zap className="w-4 h-4" />
          提交订单
        </button>
      </div>
    </div>
  );
}
