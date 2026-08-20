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
    <div className="flex-1 overflow-y-auto bg-[#F7F8FA]">
      {/* 订单商品信息 */}
      <div className="space-y-4 p-5">
        {/* 商品卡片 */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="flex gap-3 mb-3">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
              <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="mb-2 line-clamp-2 text-[15px] font-bold text-gray-950">{product.name}</h4>
              {product.sku && (
                <p className="text-[10px] text-gray-400 font-mono">货号: {product.sku}</p>
              )}
            </div>
          </div>
          
          {/* 价格和数量 */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-3">
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-gray-500">单价</span>
              <span className="text-[16px] font-bold text-[#668000]">¥{unitPrice}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-gray-500">数量</span>
              <span className="text-[16px] font-bold text-gray-950">×{quantity}</span>
            </div>
          </div>
        </div>

        {/* 收货信息 */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-[#668000]" />
            <h5 className="text-[14px] font-bold text-gray-950">收货信息</h5>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-16 text-[12px] text-gray-500">配送方式</span>
              <span className="text-[13px] font-bold text-gray-950">{deliveryInfo.type}</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-16 text-[12px] text-gray-500">收货地址</span>
              <span className="flex-1 text-[13px] text-gray-900">{deliveryInfo.address || deliveryInfo.name}</span>
            </div>
          </div>
        </div>

        {/* 配送/服务/留言 合并卡片 */}
        <div className="space-y-2.5 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
          {/* 配送 */}
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-[#668000]" />
            <span className="w-10 shrink-0 text-[12px] text-gray-500">配送</span>
            <span className="text-[12px] font-bold text-gray-950">24小时内发货</span>
          </div>
          
          {/* 服务 */}
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 shrink-0 text-[#668000]" />
            <span className="w-10 shrink-0 text-[12px] text-gray-500">服务</span>
            <span className="text-[11px] font-medium text-[#668000]">7天退换 · 正品保障 · 48h售后</span>
          </div>
          
          {/* 留言 */}
          <div className="flex items-start gap-2">
            <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#668000]" />
            <span className="w-10 shrink-0 text-[12px] text-gray-500">留言</span>
            <input
              type="text"
              placeholder="给卖家留言（选填）"
              className="flex-1 rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-[12px] text-gray-900 placeholder-gray-400 transition-all focus:border-[#A8D964] focus:outline-none"
            />
          </div>
        </div>

        {/* 订单金额 */}
        <div className="rounded-2xl border border-[#D9EEA4] bg-[#FBFFEF] p-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-gray-500">商品金额</span>
              <span className="text-[14px] text-gray-950">¥{totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-gray-500">运费</span>
              <span className="text-[14px] text-gray-950">¥15</span>
            </div>
            <div className="my-2 h-px bg-[#D9EEA4]"></div>
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-bold text-gray-950">订单总额</span>
              <span className="text-[22px] font-black text-[#668000]">¥{(totalAmount + 15).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 底部按钮 */}
      <div className="flex items-center gap-3 border-t border-gray-100 bg-white px-5 py-4">
        <button
          onClick={onCancel}
          className="flex-1 rounded-xl bg-gray-100 py-3 text-sm font-bold text-gray-700 transition-all hover:bg-gray-200 active:scale-95"
        >
          返回修改
        </button>
        <button
          onClick={onSubmit}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-black py-3 text-sm font-black text-[#CCFF00] shadow-lg transition-all hover:bg-gray-900 active:scale-95"
        >
          <Zap className="w-4 h-4" />
          提交订单
        </button>
      </div>
    </div>
  );
}
