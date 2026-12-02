import React, { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Box,
  Calendar,
  Check,
  ChevronRight,
  ClipboardList,
  Clock,
  HelpCircle,
  Key,
  Image as ImageIcon,
  List,
  MapPin,
  Minus,
  Package,
  Plus,
  Search,
  Truck,
  User,
  Users,
  Warehouse,
  X,
  Zap,
} from "lucide-react";
import { AddAddressDialog } from "../product/AddAddressDialog";
import { OrderDetailDialog } from "../product/OrderDetailDialog";

interface PickupDialogProps {
  open: boolean;
  onClose: () => void;
  sourceOrders?: Array<{ id: string; orderNo: string; quantity: number; status: string }>;
  onConfirm?: (result: {
    productId: string;
    quantity: number;
    pickupMode: "self" | "agent" | "mail" | "customer";
    selectedAgent?: string;
    selectedAgentName?: string;
    sourceOrderId?: string;
  }) => void;
  flow?: "purchase" | "pickup" | "replenish";
  product: {
    id: string;
    name: string;
    image: string;
    stock: number;
    sourceOriginalPrice: number;
    type: "physical" | "virtual" | "knowledge";
    category?: string;
    sku?: string;
    sourceMode?: "self" | "dropship";
    sourceName?: string;
    supplyMethod?: string;
    supplyMethods?: string[];
    tags?: string[];
    marketPrice?: number;
    productType?: string;
    orderChannel?: string;
    inStock?: number;
    outStock?: number;
    marketStock?: number;
    presaleCount?: number;
    expiryDate?: string;
    expiryDays?: number;
    inventoryBatches?: Array<{
      id: string;
      warehouseId?: string;
      name: string;
      stock: number;
      expiryDate?: string;
    }>;
    warehouses?: Array<{
      id: string;
      name: string;
      stock: number;
    }>;
  };
}

const agents = [
  { id: "a1", parentChannelId: "channel-current", name: "张伟", level: "金牌渠道", phone: "138****1234", address: "广州市", boss: "Boss D2", project: "项目 D3", relation: "核心合伙人 · 事业合伙人", stats: "库存 156 · 入库 1280 · 出库 1124", deliveryEta: "明天 15:00" },
  { id: "a2", parentChannelId: "channel-current", name: "陈明", level: "银牌渠道", phone: "135****7890", address: "东莞市", boss: "Boss D2", project: "项目 D2", relation: "核心合伙人 · 核心合伙人", stats: "库存 112 · 入库 890 · 出库 778", deliveryEta: "明天 18:00" },
  { id: "a3", parentChannelId: "a1", name: "周杰", level: "普通渠道", phone: "133****6789", address: "珠海市", boss: "张伟 · D4", project: "项目 D5", relation: "下属渠道 · 分公司合伙人", stats: "库存 78 · 入库 480 · 出库 402", deliveryEta: "后天 18:00" },
];
const pickupOwnerChannelId = "channel-current";

const getDescendantChannels = (ownerId: string) => {
  const descendants = new Set<string>();
  let frontier = [ownerId];
  while (frontier.length) {
    const children = agents.filter((agent) => frontier.includes(agent.parentChannelId));
    frontier = children.map((agent) => agent.id).filter((id) => !descendants.has(id));
    frontier.forEach((id) => descendants.add(id));
  }
  return agents.filter((agent) => descendants.has(agent.id));
};

const cloudWarehouses = [
  { id: "cloud-1", name: "广州天河仓库", tag: "产品所在仓", address: "广州市天河区科技园 1 号", shippingFee: 0 },
  { id: "cloud-2", name: "深圳南山仓库", address: "深圳市南山区高新园", shippingFee: 15 },
  { id: "cloud-3", name: "北京朝阳仓库", address: "北京市朝阳区 CBD", shippingFee: 15 },
];

const defaultStoreAddresses = [
  { id: "store-1", tag: "门店", name: "广州番禺实体仓", contact: "李经理", phone: "138****6789", address: "广州市番禺区大石街道工业园 8 号", code: "OPC-A882***-W001", shippingFee: 25, deliveryEta: "明天 16:00" },
  { id: "store-2", tag: "公司", name: "深圳宝安实体仓", contact: "王经理", phone: "139****4321", address: "深圳市宝安区西乡街道物流园区 A 栋", code: "OPC-A882***-W002", shippingFee: 25, deliveryEta: "明天 19:00" },
  { id: "store-3", tag: "家", name: "东莞厚街实体仓", contact: "陈经理", phone: "137****8765", address: "东莞市厚街镇家具大道物流中心", code: "OPC-A882***-W003", shippingFee: 25, deliveryEta: "后天 12:00" },
];

const defaultCustomerRecords = [
  { id: "customer-1", name: "赵先生", phone: "138****1234", address: "广东省广州市天河区珠江新城花城大道123号", tag: "高复购", orders: 12, memberId: "会员 M-1028" },
  { id: "customer-2", name: "李女士", phone: "139****5678", address: "广东省深圳市南山区科技园南区 5 栋", tag: "VIP", orders: 8, memberId: "会员 M-0986" },
  { id: "customer-3", name: "王先生", phone: "136****9012", address: "广东省东莞市南城区鸿福路188号", tag: "新客", orders: 2, memberId: "会员 M-1132" },
];

export function PickupDialog({ open, onClose, onConfirm, sourceOrders = [], flow = "purchase", product }: PickupDialogProps) {
  const isPickupFlow = flow === "pickup";
  const isReplenishFlow = flow === "replenish";
  const isVirtualPickupFlow = isPickupFlow && product.type === "virtual";
  const isChannelPickupFlow = isPickupFlow && !isVirtualPickupFlow;
  const [quantity, setQuantity] = useState(1);
  const [selectedSourceOrderId, setSelectedSourceOrderId] = useState(sourceOrders[0]?.id ?? "");
  const [skuQuantities, setSkuQuantities] = useState<Record<string, number>>({});
  const [pickupMode, setPickupMode] = useState<"self" | "agent" | "mail" | "customer">(isPickupFlow ? "agent" : "self");
  const [selectedAgent, setSelectedAgent] = useState("");
  const [selectedCloudWarehouse, setSelectedCloudWarehouse] = useState("cloud-1");
  const [selectedStoreAddress, setSelectedStoreAddress] = useState("store-1");
  const [storeAddresses, setStoreAddresses] = useState(defaultStoreAddresses);
  const [showAddAddressDialog, setShowAddAddressDialog] = useState(false);
  const [newAddress, setNewAddress] = useState({ name: "", phone: "", address: "", isDefault: false });
  const [pasteText, setPasteText] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");
  const [customerRecords, setCustomerRecords] = useState(defaultCustomerRecords);
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [showNewCustomerForm, setShowNewCustomerForm] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: "", phone: "", address: "" });
  const [createdMemberId, setCreatedMemberId] = useState("");
  const [agentSearch, setAgentSearch] = useState("");
  const [showReceivingHelp, setShowReceivingHelp] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [showReplenishSuccess, setShowReplenishSuccess] = useState(false);
  const [showKeySuccess, setShowKeySuccess] = useState(false);
  const [showOrderDetail, setShowOrderDetail] = useState(false);
  const [showBatchDetails, setShowBatchDetails] = useState(false);
  const [skuView, setSkuView] = useState<"list" | "image">("list");
  const flowCopy = isPickupFlow
    ? isVirtualPickupFlow
      ? {
          title: "提取卡密",
          subtitle: "选择生成数量，确认后进入我的卡密",
          quantity: "生成数量",
          quantityAria: "生成卡密数量",
          helper: "选择本次卡密交付方式",
          summaryTitle: "卡密摘要",
          summaryCount: "本次生成",
          confirm: "确认生成卡密",
        }
      : {
          title: "提货",
          subtitle: "从已有云仓货权中提货给下属渠道",
          quantity: "提货数量",
          quantityAria: "提货数量",
          helper: "选择提货对象",
          summaryTitle: "提货摘要",
          summaryCount: "本次提货",
          confirm: "确认提货",
        }
    : isReplenishFlow
      ? {
        title: "一键补货",
        subtitle: "选择规格和收货地址",
        quantity: "补货数量",
        quantityAria: "补货数量",
        helper: "选择补货后的库存去向",
        summaryTitle: "补货摘要",
        summaryCount: "本次补货",
        unitPrice: "补货单价",
        count: "补货数量",
        confirm: "确认补货",
      }
      : {
        title: "立即进货",
        subtitle: "选择数量、收货方式和下单地址",
        quantity: "进货数量",
        quantityAria: "进货数量",
        helper: "选择本次进货的去向",
        summaryTitle: "订单摘要",
        summaryCount: "本次进货",
        unitPrice: "进货单价",
        count: "进货数量",
        confirm: "立即下单",
      };

  const selectedAgentInfo = useMemo(
    () => agents.find((agent) => agent.id === selectedAgent),
    [selectedAgent],
  );
  const selectedStoreAddressInfo = useMemo(
    () => storeAddresses.find((address) => address.id === selectedStoreAddress),
    [selectedStoreAddress],
  );
  const selectedCloudWarehouseInfo = useMemo(
    () => cloudWarehouses.find((warehouse) => warehouse.id === selectedCloudWarehouse),
    [selectedCloudWarehouse],
  );
  const pickupSourceWarehouse = isChannelPickupFlow
    ? product.warehouses
      ? product.warehouses.find((warehouse) => warehouse.id === "cloud")
      : selectedCloudWarehouseInfo
    : product.warehouses?.find((warehouse) => warehouse.stock > 0) ?? selectedCloudWarehouseInfo;
  const pickupEligibleAgents = useMemo(() => getDescendantChannels(pickupOwnerChannelId), []);
  const selectableAgents = isChannelPickupFlow ? pickupEligibleAgents : agents;
  const selectedSourceOrder = sourceOrders.find((order) => order.id === selectedSourceOrderId);
  const sourceOrderKey = sourceOrders.map((order) => `${order.id}:${order.quantity}`).join("|");
  useEffect(() => {
    if (!sourceOrders.some((order) => order.id === selectedSourceOrderId)) {
      setSelectedSourceOrderId(sourceOrders[0]?.id ?? "");
      setQuantity(1);
    }
  }, [sourceOrderKey, selectedSourceOrderId, sourceOrders]);
  const filteredAgents = useMemo(() => {
    const query = agentSearch.trim();
    if (!query) return selectableAgents;
    return selectableAgents.filter((agent) => [agent.name, agent.phone, agent.address, agent.level].some((value) => value.includes(query)));
  }, [agentSearch, selectableAgents]);
  const filteredCustomers = useMemo(() => {
    const query = customerSearch.trim();
    if (!query) return customerRecords;
    return customerRecords.filter((customer) => [customer.name, customer.phone, customer.address, customer.tag].some((value) => value.includes(query)));
  }, [customerSearch]);
  const unitPrice = product.sourceOriginalPrice;
  const supplyMethodTags = product.supplyMethods?.filter(Boolean).slice(0, 4) ?? ["预采购+官方代销", "预采", "独家授权", "一件代发"];
  const replenishSkus = [
    { id: "sku-300", color: "科技蓝", size: "300ml", stock: 560, priceOffset: 10, colorCode: "#00D9FF" },
    { id: "sku-500", color: "科技蓝", size: "500ml", stock: 1280, priceOffset: 3, colorCode: "#00D9FF" },
    { id: "sku-1000", color: "科技蓝", size: "1000ml", stock: 328, priceOffset: 0, colorCode: "#00D9FF" },
  ].map((sku) => ({ ...sku, price: Math.max(1, product.sourceOriginalPrice + sku.priceOffset) }));
  const selectedSkuTotal = replenishSkus.reduce((total, sku) => total + (skuQuantities[sku.id] || 0), 0);
  const selectedSkuAmount = replenishSkus.reduce((total, sku) => total + (skuQuantities[sku.id] || 0) * sku.price, 0);
  const replenishmentDetailItems = replenishSkus
    .filter((sku) => (skuQuantities[sku.id] || 0) > 0)
    .map((sku) => ({
      id: sku.id,
      name: `${sku.color} · ${sku.size}`,
      image: product.image,
      price: sku.price,
      quantity: skuQuantities[sku.id] || 0,
      sku: `${product.sku || product.id}-${sku.size}`,
    }));
  const effectiveQuantity = isReplenishFlow ? selectedSkuTotal : quantity;
  const shippingFee = pickupMode === "mail" ? selectedStoreAddressInfo?.shippingFee ?? 0 : pickupMode === "customer" ? 22 : 0;
  const customerDeliveryEta = customerAddress.includes("广州") ? "明天 18:00" : customerAddress.includes("东莞") ? "后天 12:00" : "后天 18:00";
  const deliveryEta = pickupMode === "mail" ? selectedStoreAddressInfo?.deliveryEta : pickupMode === "agent" ? selectedAgentInfo?.deliveryEta : pickupMode === "customer" && customerAddress ? customerDeliveryEta : undefined;
  const totalAmount = (isReplenishFlow ? selectedSkuAmount : unitPrice * quantity) + shippingFee;
  const pickupSourceStock = pickupSourceWarehouse?.stock ?? (isChannelPickupFlow ? 0 : product.stock);
  const remainingPickupStock = Math.max(0, pickupSourceStock - quantity);
  const pickupBatches = (product.inventoryBatches ?? []).filter((batch) => !batch.warehouseId || batch.warehouseId === pickupSourceWarehouse?.id);
  const earliestPickupBatch = [...pickupBatches].sort((left, right) => (left.expiryDate ?? "9999-12-31").localeCompare(right.expiryDate ?? "9999-12-31"))[0];
  const pickupExpiryDate = earliestPickupBatch?.expiryDate ?? product.expiryDate;
  const pickupExpiryDays = pickupExpiryDate
    ? Math.max(0, Math.ceil((new Date(`${pickupExpiryDate}T00:00:00`).getTime() - Date.now()) / 86_400_000))
    : product.expiryDays;
  const quantityMax = isReplenishFlow
    ? 9999
    : isChannelPickupFlow
      ? Math.min(pickupSourceStock, selectedSourceOrder?.quantity ?? 0)
      : isPickupFlow ? pickupSourceStock : product.stock;
  const quickQuantities = isReplenishFlow ? [50, 100, 200, 500] : [1, 5, 10, 20].filter((value) => value <= quantityMax);
  const requiresDestination = product.type === "physical";
  const hasDestination =
    !requiresDestination ||
    (!isPickupFlow && pickupMode === "self" && Boolean(selectedCloudWarehouseInfo)) ||
    (isChannelPickupFlow && pickupSourceStock > 0 && Boolean(selectedSourceOrder) && quantity <= quantityMax && pickupMode === "agent" && Boolean(selectedAgentInfo)) ||
    (!isPickupFlow && pickupMode === "agent" && Boolean(selectedAgentInfo)) ||
    (!isPickupFlow && pickupMode === "mail" && Boolean(selectedStoreAddressInfo)) ||
    (!isPickupFlow && pickupMode === "customer" && customerAddress.trim().length >= 8);
  const canConfirm = hasDestination && (!isReplenishFlow || selectedSkuTotal > 0);

  const destinationLabel =
    pickupMode === "self"
      ? selectedCloudWarehouseInfo?.name || "待选择云仓"
      : pickupMode === "agent"
        ? selectedAgentInfo?.name || "待选择下级渠道商"
        : pickupMode === "mail"
          ? selectedStoreAddressInfo?.name || "待选择实体仓"
          : customerAddress.trim() || "待填写客户地址";

  const changePickupMode = (mode: "self" | "agent" | "mail" | "customer") => {
    setPickupMode(mode);
    setShowValidation(false);
  };

  const closeDialog = () => {
    setShowCancelConfirm(false);
    setShowReplenishSuccess(false);
    setShowKeySuccess(false);
    setShowOrderDetail(false);
    onClose();
  };

  const handleCancel = () => {
    if (isReplenishFlow && selectedSkuTotal > 0) {
      setShowCancelConfirm(true);
      return;
    }
    closeDialog();
  };

  const handleConfirm = () => {
    if (!canConfirm) {
      setShowValidation(true);
      return;
    }

    console.log(isPickupFlow ? "Pickup confirmed" : "Purchase confirmed", {
      product: product.id,
      quantity: effectiveQuantity,
      skuQuantities: isReplenishFlow ? skuQuantities : undefined,
      mode: pickupMode,
      selectedAgent,
      cloudWarehouse: selectedCloudWarehouseInfo,
      pickupSourceWarehouse,
      pickupStockBefore: pickupSourceStock,
      pickupStockAfter: remainingPickupStock,
      storeAddress: selectedStoreAddressInfo,
      customerAddress,
    });
    if (isReplenishFlow) {
      setShowReplenishSuccess(true);
      return;
    }
    if (isVirtualPickupFlow) {
      setShowKeySuccess(true);
      return;
    }
    if (isPickupFlow) {
      onConfirm?.({
        productId: product.id,
        quantity: effectiveQuantity,
        pickupMode,
        selectedAgent: selectedAgent || undefined,
        selectedAgentName: selectedAgentInfo?.name,
        sourceOrderId: selectedSourceOrder?.id,
      });
    }
    closeDialog();
  };

  if (!open) return null;

  const dialog = (
    <AnimatePresence>
      <div className="pointer-events-auto absolute inset-0 z-[1000] flex items-end">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCancel}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-[28px] bg-white"
        >
          <div className="border-b border-gray-100 bg-white px-5 pb-4 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#CCFF00]">
                  {isVirtualPickupFlow ? <Key className="h-5 w-5 text-black" /> : <Truck className="h-5 w-5 text-black" />}
                </div>
                <div className="min-w-0">
                  <h3 className="text-[19px] font-black leading-6 text-gray-900">{flowCopy.title}</h3>
                  <p className="mt-0.5 text-[11px] font-medium leading-4 text-gray-500">{flowCopy.subtitle}</p>
                </div>
              </div>
              <button
                onClick={handleCancel}
                aria-label={`关闭${flowCopy.title}`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-gray-700 transition-colors hover:bg-gray-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7F8FA] px-5 py-4">
            <section className={`rounded-2xl border border-gray-100 bg-white shadow-sm ${isReplenishFlow ? "p-4" : "p-4"}`}>
              {isReplenishFlow ? (
                <div className="flex items-center gap-3">
                  <div className="relative h-[86px] w-[86px] shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    <span className="absolute left-1.5 top-1.5 rounded-[4px] bg-black px-2 py-1 text-[10px] font-black leading-none text-[#CCFF00]">实体</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="line-clamp-1 text-[17px] font-black leading-6 text-gray-900">{product.name}</h4>
                    <p className="mt-1 text-[11px] font-bold leading-none text-gray-400">货号：{product.sku || product.id}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-2 py-0.5 text-[10px] font-bold leading-4 text-gray-600"><Package className="h-3 w-3" />{product.productType || "普通商品"}</span>
                      <span className="rounded-full border border-gray-200 bg-white px-2 py-0.5 text-[10px] font-bold leading-4 text-gray-600">{(product.tags ?? ["引流品"])[0] || "引流品"}</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {supplyMethodTags.map((tag) => (
                        <span key={tag} className="rounded-[3px] border border-[#CCFF00]/30 bg-black px-1.5 py-0.5 text-[9px] font-black leading-4 text-[#CCFF00]">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex gap-3">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    <span className="absolute left-1 top-1 rounded bg-black px-1.5 py-0.5 text-[9px] font-black text-[#CCFF00]">
                      {product.type === "physical" ? "实体" : product.type === "virtual" ? "虚拟" : "授权"}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="line-clamp-2 text-[15px] font-bold leading-5 text-gray-900">{product.name}</h4>
                    <p className="mt-1 text-[10px] font-medium text-gray-400">货号：{product.sku || product.id}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {product.productType && <span className="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] font-bold leading-none text-gray-600"><Package className="h-2.5 w-2.5" />{product.productType}</span>}
                      {(product.tags ?? [product.sourceMode === "self" ? "自营囤货" : "一件代发"]).slice(0, 2).map((tag) => <span key={tag} className="rounded-full border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] font-bold leading-none text-gray-600">{tag}</span>)}
                    </div>
                    <div className="mt-1.5 flex flex-nowrap gap-1 overflow-hidden">
                      {supplyMethodTags.map((tag) => <span key={tag} className="shrink-0 rounded-[2px] border border-[#CCFF00]/30 bg-black px-1.5 py-0.5 text-[9px] font-bold leading-none text-[#CCFF00]">{tag}</span>)}
                    </div>
                    {product.orderChannel && <div className="mt-1.5 flex items-center gap-1 text-[9px] text-gray-400"><span>收单渠道：</span><span className="rounded-full bg-gray-100 px-1.5 py-0.5 font-bold leading-none text-gray-700">{product.orderChannel}</span></div>}
                  </div>
                </div>
              )}
            </section>

            {isReplenishFlow ? (
              <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <div className="border-b border-gray-100 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="flex items-center gap-2 text-[14px] font-bold text-gray-900"><Box className="h-4 w-4 text-[#668000]" />选择规格</h4>
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-600">已选 {selectedSkuTotal} 件</span>
                      </div>
                      <p className="mt-1 text-[11px] text-gray-500">按颜色和容量选择本次补货数量</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-[11px] font-medium text-gray-400">补货后 {product.stock + selectedSkuTotal} 件</span>
                      <div className="flex rounded-xl bg-gray-100 p-1">
                        <button type="button" aria-label="列表浏览规格" onClick={() => setSkuView("list")} className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${skuView === "list" ? "bg-black text-[#CCFF00]" : "text-gray-500"}`}><List className="h-4 w-4" /></button>
                        <button type="button" aria-label="图片浏览规格" onClick={() => setSkuView("image")} className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${skuView === "image" ? "bg-black text-[#CCFF00]" : "text-gray-500"}`}><ImageIcon className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </div>
                </div>
                {skuView === "list" ? <div className="space-y-2 p-3">
                  {replenishSkus.map((sku) => {
                    const skuQuantity = skuQuantities[sku.id] || 0;
                    const subtotal = skuQuantity * sku.price;
                    const active = skuQuantity > 0;
                    return (
                      <div key={sku.id} className={`rounded-xl border p-3 transition-colors ${active ? "border-[#99CC00] bg-[#F7FFE8]" : "border-gray-100 bg-white"}`}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="h-9 w-9 shrink-0 rounded-lg border border-black/10" style={{ backgroundColor: sku.colorCode }} />
                            <div className="min-w-0">
                              <p className="text-[13px] font-black text-gray-900">{sku.color} · {sku.size}</p>
                              <div className="mt-1 flex items-center gap-1.5"><span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">库存 {sku.stock}</span><span className="text-[10px] text-gray-500">10件起批</span></div>
                            </div>
                          </div>
                          <div className="shrink-0 text-right"><p className="text-[10px] text-gray-500">补货价</p><p className="text-[16px] font-black leading-5 text-gray-950">¥{sku.price}</p></div>
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <span className="text-[11px] text-gray-500">小计 <b className="text-gray-950">¥{subtotal.toLocaleString()}</b></span>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button type="button" aria-label={`减少${sku.color}${sku.size}数量`} onClick={() => setSkuQuantities((current) => ({ ...current, [sku.id]: Math.max(0, (current[sku.id] || 0) - 1) }))} className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-800"><Minus className="h-3.5 w-3.5" /></button>
                            <input type="number" min={0} max={sku.stock} value={skuQuantity} onChange={(event) => setSkuQuantities((current) => ({ ...current, [sku.id]: Math.max(0, Math.min(sku.stock, Number(event.target.value) || 0)) }))} aria-label={`${sku.color}${sku.size}数量`} className="h-8 w-14 rounded-lg border border-gray-200 bg-white text-center text-[12px] font-black text-gray-900 outline-none focus:border-black" />
                            <button type="button" aria-label={`增加${sku.color}${sku.size}数量`} onClick={() => setSkuQuantities((current) => ({ ...current, [sku.id]: Math.min(sku.stock, (current[sku.id] || 0) + 1) }))} className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-[#CCFF00]"><Plus className="h-3.5 w-3.5" /></button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div> : <div className="flex gap-3 overflow-x-auto p-3 pb-4">
                  {replenishSkus.map((sku) => {
                    const skuQuantity = skuQuantities[sku.id] || 0;
                    const active = skuQuantity > 0;
                    return (
                      <div key={sku.id} className={`w-48 shrink-0 overflow-hidden rounded-2xl border p-3 ${active ? "border-[#99CC00] bg-[#F7FFE8]" : "border-gray-100 bg-white"}`}>
                        <div className="flex h-28 items-center justify-center rounded-xl bg-gray-50"><img src={product.image} alt={`${sku.color} ${sku.size}`} className="h-full w-full object-contain" /></div>
                        <div className="mt-3 flex items-start justify-between gap-2"><div><p className="text-[13px] font-black text-gray-900">{sku.color} · {sku.size}</p><p className="mt-1 text-[10px] font-bold text-blue-700">库存 {sku.stock}</p></div><p className="text-[14px] font-black text-gray-950">¥{sku.price}</p></div>
                        <div className="mt-3 flex items-center justify-between gap-1.5"><button type="button" aria-label={`减少${sku.color}${sku.size}数量`} onClick={() => setSkuQuantities((current) => ({ ...current, [sku.id]: Math.max(0, (current[sku.id] || 0) - 1) }))} className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100"><Minus className="h-3.5 w-3.5" /></button><span className="flex h-8 flex-1 items-center justify-center rounded-lg border border-gray-200 bg-white text-[12px] font-black text-gray-900">{skuQuantity}</span><button type="button" aria-label={`增加${sku.color}${sku.size}数量`} onClick={() => setSkuQuantities((current) => ({ ...current, [sku.id]: Math.min(sku.stock, (current[sku.id] || 0) + 1) }))} className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-[#CCFF00]"><Plus className="h-3.5 w-3.5" /></button></div>
                      </div>
                    );
                  })}
                </div>}
              </section>
            ) : (
              <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                {isPickupFlow && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-lime-200 bg-[#F7FFE8] p-3">
                      <div className="flex items-center gap-1.5 text-[12px] font-bold text-gray-900"><Box className="h-4 w-4 text-[#668000]" />{isVirtualPickupFlow ? "卡密库存" : "库存情况"}</div>
                      <div className="mt-2 flex items-end justify-between"><div><p className="text-[10px] text-gray-500">{isVirtualPickupFlow ? "可生成卡密" : "可提库存"}</p><p className="mt-0.5 text-[22px] font-black leading-none text-gray-950">{pickupSourceStock}<span className="ml-1 text-[11px] text-gray-500">{isVirtualPickupFlow ? "个" : "件"}</span></p></div><div className="text-right"><p className="text-[10px] text-gray-500">{isVirtualPickupFlow ? "生成后" : "提货后"}</p><p className="mt-0.5 text-[15px] font-black leading-none text-[#668000]">{remainingPickupStock} {isVirtualPickupFlow ? "个" : "件"}</p></div></div>
                      {pickupExpiryDate && <div className="mt-2 flex items-center justify-between gap-2 border-t border-lime-200/80 pt-2 text-[10px]"><span className="flex min-w-0 items-center gap-1 text-gray-600"><Clock className="h-3.5 w-3.5 shrink-0 text-[#668000]" /><span className="truncate">效期 {pickupExpiryDate}</span></span><span className={`shrink-0 font-bold ${pickupExpiryDays !== undefined && pickupExpiryDays <= 60 ? "text-orange-700" : "text-green-700"}`}>{pickupExpiryDays !== undefined ? `${pickupExpiryDays}天` : ""}</span></div>}
                      {pickupBatches.length > 1 && <button type="button" onClick={() => setShowBatchDetails((value) => !value)} className="mt-2 flex items-center gap-0.5 text-[10px] font-bold text-[#668000]">{showBatchDetails ? "收起批次" : `查看 ${pickupBatches.length} 个批次`}<ChevronRight className={`h-3 w-3 transition-transform ${showBatchDetails ? "rotate-90" : ""}`} /></button>}
                    </div>
                    <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                      <div className="flex items-center justify-between"><label className="text-[12px] font-bold text-gray-900">{flowCopy.quantity}</label><span className="text-[10px] font-medium text-gray-400">本次 {quantity} {isVirtualPickupFlow ? "个" : "件"}</span></div>
                      <div className="mt-2 flex items-center gap-2"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="减少提货数量" className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700"><Minus className="h-3.5 w-3.5" /></button><input type="number" min={1} max={quantityMax} value={quantity} onChange={(event) => setQuantity(Math.max(1, Math.min(quantityMax, Number(event.target.value) || 1)))} aria-label={flowCopy.quantityAria} className="h-9 min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-2 text-center text-[16px] font-black text-gray-900 outline-none focus:border-[#99CC00]" /><button onClick={() => setQuantity((value) => Math.min(quantityMax, value + 1))} aria-label="增加提货数量" className="flex h-9 w-9 items-center justify-center rounded-lg bg-black text-[#CCFF00]"><Plus className="h-3.5 w-3.5" /></button></div>
                      {isVirtualPickupFlow && <p className="mt-2 rounded-lg bg-blue-50 px-2 py-1.5 text-[10px] font-bold leading-4 text-blue-700">确认后自动进入「我的卡密」，支持查看、复制和分配。</p>}
                    </div>
                    {isChannelPickupFlow && (
                      <div className="col-span-2 rounded-xl border border-gray-100 bg-white p-3">
                        <label className="block text-[11px] font-black text-gray-800" htmlFor="pickup-source-order">关联待提货订单</label>
                        {sourceOrders.length ? (
                          <select
                            id="pickup-source-order"
                            value={selectedSourceOrderId}
                            onChange={(event) => {
                              const nextOrder = sourceOrders.find((order) => order.id === event.target.value);
                              setSelectedSourceOrderId(event.target.value);
                              setQuantity(Math.min(quantity, nextOrder?.quantity ?? 1));
                              setShowValidation(false);
                            }}
                            className="mt-2 h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-[11px] font-bold text-gray-800"
                          >
                            {sourceOrders.map((order) => (
                              <option key={order.id} value={order.id}>
                                {order.orderNo} · 待提 {order.quantity} 件
                              </option>
                            ))}
                          </select>
                        ) : (
                          <p className="mt-2 rounded-lg bg-amber-50 px-2.5 py-2 text-[10px] font-bold leading-4 text-amber-800">没有关联的待提货订单，不能直接从库存发起下级渠道提货。</p>
                        )}
                      </div>
                    )}
                    {showBatchDetails && <div className="col-span-2 space-y-1.5 rounded-xl border border-lime-200 bg-[#F7FFE8] p-2.5">{pickupBatches.map((batch) => <div key={batch.id} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2 text-[10px]"><span className="font-bold text-gray-700">{batch.name}</span><span className="text-gray-500">库存 {batch.stock} · {batch.expiryDate ? `效期至 ${batch.expiryDate}` : "未登记效期"}</span></div>)}</div>}
                  </div>
                )}
                {!isPickupFlow && <><div className="mb-3 flex items-center justify-between"><label className="flex items-center gap-2 text-[14px] font-bold text-gray-900"><Box className="h-4 w-4 text-[#668000]" />{flowCopy.quantity}</label><span className="text-[11px] font-medium text-gray-400">库存 {product.stock} 件</span></div><div className="flex items-center gap-3"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label={`减少${flowCopy.quantity}`} className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-lg font-bold text-gray-700 transition-colors hover:bg-gray-100"><Minus className="h-4 w-4" /></button><input type="number" min={1} max={quantityMax} value={quantity} onChange={(event) => setQuantity(Math.max(1, Math.min(quantityMax, Number(event.target.value) || 1)))} aria-label={flowCopy.quantityAria} className="h-11 flex-1 rounded-xl border border-gray-200 bg-white px-4 text-center text-lg font-black text-gray-900 outline-none focus:border-[#99CC00]" /><button onClick={() => setQuantity((value) => Math.min(quantityMax, value + 1))} aria-label={`增加${flowCopy.quantity}`} className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-lg font-bold text-gray-700 transition-colors hover:bg-gray-100"><Plus className="h-4 w-4" /></button></div><div className="mt-3 grid grid-cols-4 gap-2">{quickQuantities.map((value) => <button key={value} onClick={() => setQuantity(value)} className={`rounded-lg py-2 text-xs font-bold transition-colors ${quantity === value ? "bg-black text-[#CCFF00]" : "bg-gray-50 text-gray-600 hover:bg-gray-100"}`}>{value}件</button>)}</div></>}
              </section>
            )}

            {requiresDestination && (
              <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="flex items-center gap-2 text-[14px] font-bold text-gray-900">
                    <MapPin className="h-4 w-4 text-[#668000]" />
                    {isPickupFlow ? "提货对象" : "收货方式"}
                    <button
                      type="button"
                      aria-label="查看收货方式说明"
                      onClick={() => setShowReceivingHelp((value) => !value)}
                      className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-gray-500"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                    </button>
                  </h4>
                  <span className="text-[11px] font-medium text-gray-400">{flowCopy.helper}</span>
                </div>
                {showReceivingHelp && (
                  <div className="mb-3 rounded-xl border border-lime-200 bg-[#F7FFE8] p-3 text-[10px] leading-5 text-gray-700">
                    {isPickupFlow
                      ? `本次货物从${pickupSourceWarehouse?.name || "货源云仓"}发出；请选择最终收货去向。`
                      : "补充到云仓用于统一库存调度；实体仓、下级渠道商和客户地址均会按选中对象创建进货订单。"}
                  </div>
                )}
                <div className="space-y-3">
                  {!isPickupFlow && <div
                    onClick={() => changePickupMode("self")}
                    className={`cursor-pointer rounded-2xl border-2 p-4 transition-colors ${pickupMode === "self" ? "border-[#99CC00] bg-[#F7FFE8]" : "border-gray-200 bg-white hover:bg-gray-50"}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Warehouse className="h-5 w-5 text-[#799C00]" />
                        <div>
                          <p className="text-[15px] font-black text-gray-900">补充到云仓</p>
                          <p className="mt-1 text-[11px] text-gray-500">虚拟库存管理·支持多仓统一调度·实时查看总库存</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-black text-green-700">运费¥0</span>
                        <div className={`flex h-7 w-7 items-center justify-center rounded-full border-2 ${pickupMode === "self" ? "border-black bg-black" : "border-gray-300"}`}>
                          {pickupMode === "self" && <Check className="h-4 w-4 text-[#CCFF00]" />}
                        </div>
                      </div>
                    </div>
                    {pickupMode === "self" && (
                      <div className="mt-4 space-y-2 border-t border-[#D9EEA4] pt-4" onClick={(event) => event.stopPropagation()}>
                        {cloudWarehouses.map((warehouse) => {
                          const active = selectedCloudWarehouse === warehouse.id;
                          return (
                            <button
                              type="button"
                              key={warehouse.id}
                              onClick={() => setSelectedCloudWarehouse(warehouse.id)}
                              className={`flex w-full items-center justify-between rounded-xl p-3 text-left transition-colors ${active ? "bg-black text-[#CCFF00]" : "bg-white text-gray-700 hover:bg-gray-100"}`}
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[13px] font-black">{warehouse.name}</span>
                                  {warehouse.tag && <span className="rounded bg-[#CCFF00] px-1.5 py-0.5 text-[9px] font-black text-black">{warehouse.tag}</span>}
                                </div>
                                <p className={`mt-1 text-[10px] ${active ? "text-[#CCFF00]/75" : "text-gray-500"}`}>{warehouse.address}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`rounded-full px-2 py-1 text-[10px] font-black ${active ? "bg-white text-green-700" : "bg-green-50 text-green-700"}`}>运费¥{warehouse.shippingFee}</span>
                                {active && <Check className="h-4 w-4" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>}

                  {!isPickupFlow && <div
                    onClick={() => changePickupMode("mail")}
                    className={`cursor-pointer rounded-2xl border-2 p-4 transition-colors ${pickupMode === "mail" ? "border-[#99CC00] bg-[#F7FFE8]" : "border-gray-200 bg-white hover:bg-gray-50"}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Warehouse className="h-5 w-5 text-[#1769FF]" />
                        <div>
                          <p className="text-[15px] font-black text-gray-900">发到我的实体仓</p>
                          <p className="mt-1 text-[11px] text-gray-500">发至本人收货地址，库存归入实体仓管理</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setNewAddress({ name: "", phone: "", address: "", isDefault: false });
                            setPasteText("");
                            setShowAddAddressDialog(true);
                          }}
                          className="flex items-center gap-1 rounded-full bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00] shadow-sm"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          新增实体仓
                        </button>
                        <div className={`flex h-7 w-7 items-center justify-center rounded-full border-2 ${pickupMode === "mail" ? "border-black bg-black" : "border-gray-300"}`}>
                          {pickupMode === "mail" && <Check className="h-4 w-4 text-[#CCFF00]" />}
                        </div>
                      </div>
                    </div>
                    {pickupMode === "mail" && (
                      <div className="mt-4 space-y-2 border-t border-[#D9EEA4] pt-4" onClick={(event) => event.stopPropagation()}>
                        {storeAddresses.map((address) => {
                          const active = selectedStoreAddress === address.id;
                          return (
                            <button
                              type="button"
                              key={address.id}
                              onClick={() => {
                                setSelectedStoreAddress(address.id);
                                setShowValidation(false);
                              }}
                              className={`flex w-full items-start justify-between gap-3 rounded-xl p-3 text-left transition-colors ${active ? "bg-black text-[#CCFF00]" : "bg-white text-gray-700 hover:bg-gray-100"}`}
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-[13px] font-black">{address.name}</span>
                                  <span className={`rounded px-1.5 py-0.5 text-[9px] font-black ${active ? "bg-[#CCFF00] text-black" : "bg-blue-50 text-blue-700"}`}>{address.tag}</span>
                                </div>
                                <p className={`mt-1 text-[10px] ${active ? "text-[#CCFF00]/75" : "text-gray-500"}`}>{address.address}</p>
                                <p className={`mt-1 text-[10px] font-bold ${active ? "text-[#CCFF00]/90" : "text-blue-600"}`}>{address.contact} {address.phone} <span className="mx-1 text-gray-400">|</span> {address.code}</p>
                              </div>
                              <div className="flex shrink-0 flex-col items-end gap-1">
                                <span className={`rounded-full px-2 py-1 text-[10px] font-black ${active ? "bg-white text-orange-600" : "bg-orange-50 text-orange-600"}`}>运费¥{address.shippingFee}</span>
                                {isPickupFlow && <span className={`flex items-center gap-1 text-[9px] font-bold ${active ? "text-[#CCFF00]" : "text-[#668000]"}`}><Clock className="h-3 w-3" />预计 {address.deliveryEta}</span>}
                                {active && <Check className="h-4 w-4" />}
                              </div>
                            </button>
                          );
                        })}
                        <p className="px-1 text-[10px] leading-4 text-gray-500">新增的收货地址会自动作为你的实体仓，用于后续进货和发货选择。</p>
                      </div>
                    )}
                  </div>}

                  <div
                    onClick={() => changePickupMode("agent")}
                    className={`cursor-pointer rounded-2xl border-2 p-4 transition-colors ${pickupMode === "agent" ? "border-[#99CC00] bg-[#F7FFE8]" : "border-gray-200 bg-white hover:bg-gray-50"}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-[#799C00]" />
                        <div>
                          <p className="text-[15px] font-black text-gray-900">{isPickupFlow ? "选择下属提货渠道" : "发送到我渠道商的地址"}</p>
                          <p className="mt-1 text-[11px] text-gray-500">{isPickupFlow ? "仅可选择当前渠道关系下的下属渠道；货权从你的云仓库存转给该渠道。" : "选择下级渠道商的默认收货地址，库存同步归入该渠道商。"}</p>
                        </div>
                      </div>
                      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${pickupMode === "agent" ? "border-black bg-black" : "border-gray-300"}`}>
                        {pickupMode === "agent" && <Check className="h-4 w-4 text-[#CCFF00]" />}
                      </div>
                    </div>
                    {pickupMode === "agent" && (
                      <div className="mt-4 space-y-3 border-t border-[#D9EEA4] pt-4" onClick={(event) => event.stopPropagation()}>
                        <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-black/5">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-[12px] font-black text-gray-900">选择渠道商</span>
                            <span className="text-[10px] text-gray-500">旗下 {filteredAgents.length} 位</span>
                          </div>
                          <div className="flex items-center rounded-xl border border-gray-200 bg-white px-3">
                            <Search className="h-4 w-4 text-gray-400" />
                            <input aria-label="搜索渠道商" value={agentSearch} onChange={(event) => setAgentSearch(event.target.value)} placeholder="搜索渠道商姓名、电话、地址..." className="h-10 min-w-0 flex-1 bg-transparent px-2 text-[12px] outline-none placeholder:text-gray-400" />
                          </div>
                        </div>
                        <div className="space-y-2 rounded-xl bg-white/60 p-2 ring-1 ring-lime-100">
                          {filteredAgents.map((agent) => {
                            const active = selectedAgent === agent.id;
                            return (
                              <button
                                type="button"
                                key={agent.id}
                                onClick={() => {
                                  setSelectedAgent(agent.id);
                                  setShowValidation(false);
                                }}
                                className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${active ? "border-[#99CC00] bg-white shadow-sm" : "border-gray-100 bg-white hover:border-gray-200"}`}
                              >
                                <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-gray-400" />
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[14px] font-black text-gray-700">{agent.name.slice(0, 1)}</div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[14px] font-black text-gray-900">{agent.name}</span>
                                    <span className="rounded-full bg-violet-50 px-1.5 py-0.5 text-[9px] font-bold text-violet-700">{agent.boss}</span>
                                    <span className="rounded-full bg-blue-50 px-1.5 py-0.5 text-[9px] font-bold text-blue-700">{agent.project}</span>
                                  </div>
                                  <p className="mt-1 text-[10px] font-medium text-gray-600">{agent.relation} <span className="mx-1 text-gray-300">|</span> {agent.phone} <span className="mx-1 text-gray-300">|</span> {agent.address}</p>
                                  <p className="mt-1 text-[10px] font-bold text-gray-500">{agent.stats}</p>
                                  {isPickupFlow && <p className="mt-1 flex items-center gap-1 text-[10px] font-bold text-[#668000]"><Clock className="h-3 w-3" />预计送达 {agent.deliveryEta}</p>}
                                </div>
                                {active && <Check className="mt-1 h-4 w-4 shrink-0 text-[#668000]" />}
                              </button>
                            );
                          })}
                          {filteredAgents.length === 0 && <p className="py-5 text-center text-[11px] text-gray-400">未找到匹配的下级渠道商</p>}
                        </div>
                      </div>
                    )}
                  </div>

                  {!isPickupFlow && <div
                    onClick={() => changePickupMode("customer")}
                    className={`cursor-pointer rounded-2xl border-2 p-4 transition-colors ${pickupMode === "customer" ? "border-[#99CC00] bg-[#F7FFE8]" : "border-gray-200 bg-white hover:bg-gray-50"}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50"><MapPin className="h-4 w-4 text-[#FF6B35]" /></div>
                        <div>
                          <div className="flex items-center gap-2"><p className="text-[15px] font-black text-gray-900">发送到我的客户地址</p><span className="rounded-full bg-orange-50 px-2 py-1 text-[10px] font-black text-orange-600">运费¥22</span></div>
                          <p className="mt-1 text-[11px] text-gray-500">直接发给终端客户 · 支持历史客户和地址识别</p>
                        </div>
                      </div>
                      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${pickupMode === "customer" ? "border-[#CCFF00] bg-[#CCFF00]" : "border-gray-300"}`}>
                        {pickupMode === "customer" && <Check className="h-4 w-4 text-black" />}
                      </div>
                    </div>
                    {pickupMode === "customer" && (
                      <div className="mt-4 border-t border-[#D9EEA4] pt-4" onClick={(event) => event.stopPropagation()}>
                        <div className="rounded-2xl border border-gray-200 bg-white p-3">
                          <div className="mb-2 flex items-center justify-between">
                            <label className="flex items-center gap-2 text-[12px] font-black text-gray-900"><Search className="h-4 w-4 text-[#799C00]" />客户信息或收货地址</label>
                            <span className="rounded bg-lime-100 px-2 py-1 text-[10px] font-bold text-[#668000]">{customerRecords.length}位历史客户</span>
                          </div>
                          <div className="flex items-center rounded-xl border border-gray-200 bg-white px-3">
                            <Search className="h-4 w-4 text-gray-400" />
                            <input aria-label="搜索客户" value={customerSearch} onChange={(event) => setCustomerSearch(event.target.value)} placeholder="搜索姓名、手机号或地址..." className="h-10 min-w-0 flex-1 bg-transparent px-2 text-[12px] outline-none placeholder:text-gray-400" />
                            <button type="button" onClick={() => { setShowNewCustomerForm(true); setSelectedCustomerId(""); setCustomerAddress(""); }} className="flex shrink-0 items-center gap-1 rounded-lg bg-black px-2.5 py-1.5 text-[10px] font-black text-[#CCFF00]"><Plus className="h-3 w-3" />新增客户</button>
                          </div>
                          {!showNewCustomerForm && (
                            <div className="mt-2 max-h-44 space-y-1.5 overflow-y-auto">
                              {filteredCustomers.map((customer) => {
                                const active = selectedCustomerId === customer.id;
                                return (
                                  <button type="button" key={customer.id} onClick={() => { setSelectedCustomerId(customer.id); setCustomerAddress(`${customer.name} ${customer.phone} ${customer.address}`); setShowValidation(false); }} className={`flex w-full items-start gap-2 rounded-xl border p-2.5 text-left ${active ? "border-[#99CC00] bg-[#F7FFE8]" : "border-gray-100 bg-gray-50"}`}>
                                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${active ? "bg-black text-[#CCFF00]" : "bg-white text-gray-500"}`}><User className="h-4 w-4" /></div>
                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-center gap-1.5"><span className="text-[12px] font-black text-gray-900">{customer.name}</span><span className="rounded-full bg-orange-50 px-1.5 py-0.5 text-[9px] font-bold text-orange-600">{customer.tag}</span><span className="text-[9px] text-gray-400">{customer.memberId}</span></div>
                                      <p className="mt-0.5 truncate text-[10px] text-gray-500">{customer.phone} · {customer.address}</p>
                                      <p className="mt-0.5 text-[9px] text-gray-400">已下单 {customer.orders} 次</p>
                                    </div>
                                    {active && <Check className="mt-1 h-4 w-4 shrink-0 text-[#668000]" />}
                                  </button>
                                );
                              })}
                              {filteredCustomers.length === 0 && <p className="py-4 text-center text-[10px] text-gray-400">未找到客户，可点击“新增客户”建立会员档案</p>}
                            </div>
                          )}
                          {showNewCustomerForm && (
                            <div className="mt-2 rounded-xl border border-lime-200 bg-[#F7FFE8] p-3">
                              <div className="mb-2 flex items-center justify-between"><span className="text-[12px] font-black text-gray-900">新增客户并创建会员</span><button type="button" onClick={() => setShowNewCustomerForm(false)} className="text-[10px] font-bold text-gray-500">返回历史客户</button></div>
                              <div className="grid grid-cols-2 gap-2">
                                <input aria-label="新客户姓名" value={newCustomer.name} onChange={(event) => setNewCustomer((value) => ({ ...value, name: event.target.value }))} placeholder="客户姓名" className="h-9 rounded-lg border border-gray-200 bg-white px-2.5 text-[11px] outline-none focus:border-[#99CC00]" />
                                <input aria-label="新客户手机号" value={newCustomer.phone} onChange={(event) => setNewCustomer((value) => ({ ...value, phone: event.target.value }))} placeholder="手机号" className="h-9 rounded-lg border border-gray-200 bg-white px-2.5 text-[11px] outline-none focus:border-[#99CC00]" />
                              </div>
                              <textarea aria-label="新客户收货地址" value={newCustomer.address} onChange={(event) => setNewCustomer((value) => ({ ...value, address: event.target.value }))} placeholder="省市区 + 详细收货地址" className="mt-2 h-16 w-full resize-none rounded-lg border border-gray-200 bg-white p-2.5 text-[11px] outline-none focus:border-[#99CC00]" />
                              <div className="mt-2 flex items-center justify-between gap-2"><span className="text-[9px] leading-4 text-[#668000]">保存后自动生成会员账号，并同步到客户管理</span><button type="button" disabled={!newCustomer.name.trim() || !newCustomer.phone.trim() || newCustomer.address.trim().length < 8} onClick={() => { const id = `customer-new-${Date.now()}`; const memberId = `会员 M-${String(Date.now()).slice(-4)}`; const customer = { id, name: newCustomer.name, phone: newCustomer.phone, address: newCustomer.address, tag: "新客", orders: 0, memberId }; setCustomerRecords((current) => [customer, ...current]); setCreatedMemberId(memberId); setSelectedCustomerId(id); setCustomerAddress(`${newCustomer.name} ${newCustomer.phone} ${newCustomer.address}`); setShowNewCustomerForm(false); setShowValidation(false); }} className="shrink-0 rounded-lg bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00] disabled:cursor-not-allowed disabled:opacity-40">保存客户</button></div>
                            </div>
                          )}
                          {customerAddress && !showNewCustomerForm && <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-blue-50 px-3 py-2 text-[10px] font-bold text-blue-700"><span className="min-w-0 truncate">已选收货人：{customerAddress}{createdMemberId && <span className="ml-2 text-green-700">· 已创建{createdMemberId}</span>}</span>{isPickupFlow && <span className="flex shrink-0 items-center gap-1 text-[#668000]"><Clock className="h-3 w-3" />预计 {customerDeliveryEta}</span>}</div>}
                        </div>
                      </div>
                    )}
                  </div>}
                </div>
                {showValidation && !canConfirm && (
                  <p className="mt-3 text-[11px] font-medium text-red-600">
                    {isChannelPickupFlow && sourceOrders.length === 0
                      ? "没有关联的待提货订单"
                      : isChannelPickupFlow && pickupSourceStock <= 0
                        ? "当前没有可提的云仓货权库存"
                        : isChannelPickupFlow
                        ? "请选择该渠道旗下的下属渠道"
                        : pickupMode === "agent"
                          ? "请选择收货渠道商"
                          : pickupMode === "customer"
                            ? "请填写客户收货地址"
                            : "请选择收货地址"}
                  </p>
                )}
              </section>
            )}

            {product.type === "virtual" && !isVirtualPickupFlow && (
              <section className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex gap-3">
                  <Key className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <h4 className="text-[13px] font-bold text-blue-950">卡密提取说明</h4>
                    <p className="mt-1 text-[11px] leading-5 text-blue-700">确认后将生成 {quantity} 个激活码，可在“我的卡密”中继续管理。</p>
                  </div>
                </div>
              </section>
            )}

            {product.type === "knowledge" && (
              <section className="rounded-2xl border border-violet-100 bg-violet-50 p-4">
                <div className="flex gap-3">
                  <Package className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />
                  <div>
                    <h4 className="text-[13px] font-bold text-violet-950">课程授权说明</h4>
                    <p className="mt-1 text-[11px] leading-5 text-violet-700">确认后将为 {quantity} 位用户开通课程权限。</p>
                  </div>
                </div>
              </section>
            )}

            {!isReplenishFlow && (
            <section className="rounded-2xl border border-[#D9EEA4] bg-[#FBFFEF] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[13px] font-bold text-gray-900">{flowCopy.summaryTitle}</span>
                <span className="text-[11px] font-bold text-[#668000]">{flowCopy.summaryCount} {effectiveQuantity} 件</span>
              </div>
              <div className="space-y-2 text-[12px]">
                {isVirtualPickupFlow ? (
                  <>
                    <div className="flex justify-between"><span className="text-gray-500">生成数量</span><span className="font-bold text-gray-900">{quantity} 个激活码</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">交付方式</span><span className="font-bold text-gray-900">存入我的卡密</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">库存变动</span><span className="font-bold text-gray-900">{pickupSourceStock} → {remainingPickupStock} 个</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">服务费</span><span className="font-bold text-gray-900">¥0</span></div>
                    <div className="flex justify-between border-t border-[#D9EEA4] pt-2"><span className="font-bold text-gray-900">完成后</span><span className="text-[15px] font-black text-[#668000]">去我的卡密管理</span></div>
                  </>
                ) : isPickupFlow ? (
                  <>
                    {pickupSourceWarehouse && <div className="flex justify-between gap-4"><span className="text-gray-500">提货云仓</span><span className="text-right font-bold text-gray-900">{pickupSourceWarehouse.name}</span></div>}
                    <div className="flex justify-between gap-4"><span className="text-gray-500">收货去向</span><span className="text-right font-bold text-gray-900">{destinationLabel}</span></div>
                    {deliveryEta && <div className="flex justify-between gap-4"><span className="text-gray-500">预计送达</span><span className="flex items-center gap-1 text-right font-bold text-[#668000]"><Clock className="h-3.5 w-3.5" />{deliveryEta}</span></div>}
                    <div className="flex justify-between"><span className="text-gray-500">本次出库</span><span className="font-bold text-gray-900">{quantity} 件</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">库存变动</span><span className="font-bold text-gray-900">{pickupSourceStock} → {remainingPickupStock} 件</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">配送服务费</span><span className="font-bold text-gray-900">{shippingFee > 0 ? `¥${shippingFee.toFixed(2)}` : "免运费"}</span></div>
                    <div className="flex justify-between border-t border-[#D9EEA4] pt-2"><span className="font-bold text-gray-900">本次待支付</span><span className="text-[15px] font-black text-[#668000]">{shippingFee > 0 ? `¥${shippingFee.toFixed(2)}` : "无需支付"}</span></div>
                  </>
                ) : (
                  <>
                    {isReplenishFlow ? (
                      <>
                        <div className="flex justify-between"><span className="text-gray-500">已选规格</span><span className="font-bold text-gray-900">{selectedSkuTotal} 件</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">商品金额</span><span className="font-bold text-gray-900">¥{selectedSkuAmount.toLocaleString()}</span></div>
                      </>
                    ) : (
                      <>
                        <div className="flex justify-between"><span className="text-gray-500">{flowCopy.unitPrice}</span><span className="font-bold text-gray-900">¥{product.sourceOriginalPrice}</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">{flowCopy.count}</span><span className="font-bold text-gray-900">× {quantity}</span></div>
                      </>
                    )}
                    {(pickupMode === "mail" || pickupMode === "customer") && <div className="flex justify-between"><span className="text-gray-500">物流费用</span><span className="font-bold text-gray-900">¥{shippingFee.toFixed(2)}</span></div>}
                    <div className="flex justify-between border-t border-[#D9EEA4] pt-2"><span className="font-bold text-gray-900">订单合计</span><span className="text-[15px] font-black text-[#668000]">¥{totalAmount.toLocaleString()}</span></div>
                  </>
                )}
              </div>
            </section>
            )}
            {isReplenishFlow && (
              <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-[#CCFF00]" /><h4 className="text-[13px] font-bold text-gray-900">预计到货时间</h4></div>
                  <span className="text-[14px] font-black text-[#CCFF00]">明天 15:00</span>
                </div>
                <p className="text-[11px] text-gray-400">预计补货后总库存：{product.stock + selectedSkuTotal} 件</p>
              </section>
            )}
          </div>

          {isReplenishFlow ? (
            <div className="flex items-center gap-3 border-t border-gray-100 bg-white px-5 py-3">
              <div className="relative shrink-0">
                <div className="flex items-center justify-center"><ClipboardList className="h-6 w-6 text-gray-900" /></div>
                <div className="absolute -right-1.5 -top-1.5 min-w-[22px] rounded-full border-2 border-white bg-[#CCFF00] px-2 py-0.5 text-center text-[11px] font-black text-black shadow-lg">{selectedSkuTotal}</div>
              </div>
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-baseline gap-2"><span className="text-[11px] text-gray-500">应付合计</span><span className="font-mono text-base font-bold text-gray-950">¥{totalAmount.toLocaleString()}</span></div>
                  <div className="flex items-baseline gap-2"><span className="text-[11px] text-gray-500">含运费</span><span className="text-sm font-bold text-green-600">{shippingFee > 0 ? `¥${shippingFee.toFixed(2)}` : "免运费"}</span></div>
                </div>
                <button type="button" onClick={() => setShowOrderDetail(true)} className="mx-1 flex shrink-0 items-center gap-1 px-2 py-1 text-xs font-bold text-gray-900 transition-all hover:opacity-80 active:scale-95">明细<ChevronRight className="h-3.5 w-3.5" /></button>
              </div>
              <button onClick={handleConfirm} className={`flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-xl px-5 text-sm font-black shadow-sm transition-all active:scale-95 ${canConfirm ? "bg-black text-[#CCFF00] hover:bg-gray-800" : "cursor-not-allowed bg-gray-200 text-gray-400"}`}><Zap className="h-4 w-4 fill-current" />立即补货</button>
            </div>
          ) : (
            <div className="flex items-center gap-3 border-t border-gray-200 bg-white px-5 py-4"><button onClick={handleCancel} className="flex-1 rounded-xl bg-gray-100 py-3 text-sm font-bold text-gray-700 transition-colors hover:bg-gray-200">取消</button><button onClick={handleConfirm} className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-black transition-colors ${canConfirm ? "bg-black text-[#CCFF00] hover:bg-gray-800" : "cursor-not-allowed bg-gray-200 text-gray-400"}`}>{isVirtualPickupFlow ? <Key className="h-4 w-4" /> : <Package className="h-4 w-4" />}{flowCopy.confirm}</button></div>
          )}

          <AnimatePresence>
            {showKeySuccess && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 flex flex-col bg-white px-6 py-7">
                <div className="flex justify-end"><button type="button" onClick={closeDialog} aria-label="关闭卡密生成结果" className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700"><X className="h-5 w-5" /></button></div>
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#CCFF00] text-black"><Key className="h-8 w-8 stroke-[2.6]" /></div>
                  <h3 className="mt-5 text-[22px] font-black text-gray-950">卡密已生成</h3>
                  <p className="mt-2 text-[13px] leading-5 text-gray-500">已生成 {quantity} 个激活码，已自动存入「我的卡密」。</p>
                  <div className="mt-6 w-full rounded-2xl border border-[#D9EEA4] bg-[#FBFFEF] p-4 text-left text-[12px]">
                    <div className="flex justify-between"><span className="text-gray-500">生成数量</span><span className="font-bold text-gray-900">{quantity} 个</span></div>
                    <div className="mt-3 flex justify-between"><span className="text-gray-500">库存变动</span><span className="font-bold text-gray-900">{pickupSourceStock} → {remainingPickupStock} 个</span></div>
                    <div className="mt-3 flex justify-between border-t border-[#D9EEA4] pt-3"><span className="font-bold text-gray-900">管理入口</span><span className="text-[16px] font-black text-[#668000]">我的卡密</span></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3"><button type="button" onClick={closeDialog} className="rounded-xl bg-gray-100 py-3 text-sm font-bold text-gray-700">返回列表</button><button type="button" onClick={closeDialog} className="rounded-xl bg-black py-3 text-sm font-black text-[#CCFF00]">查看我的卡密</button></div>
              </motion.div>
            )}
            {isReplenishFlow && showReplenishSuccess && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 flex flex-col bg-white px-6 py-7">
                <div className="flex justify-end"><button type="button" onClick={closeDialog} aria-label="关闭补货结果" className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700"><X className="h-5 w-5" /></button></div>
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#CCFF00] text-black"><Check className="h-9 w-9 stroke-[3]" /></div>
                  <h3 className="mt-5 text-[22px] font-black text-gray-950">补货已提交</h3>
                  <p className="mt-2 text-[13px] text-gray-500">已选择 {selectedSkuTotal} 件商品，等待入库处理</p>
                  <div className="mt-6 w-full rounded-2xl border border-[#D9EEA4] bg-[#FBFFEF] p-4 text-left text-[12px]">
                    <div className="flex justify-between"><span className="text-gray-500">补货去向</span><span className="font-bold text-gray-900">{destinationLabel}</span></div>
                    <div className="mt-3 flex justify-between"><span className="text-gray-500">已选规格</span><span className="font-bold text-gray-900">{selectedSkuTotal} 件</span></div>
                    <div className="mt-3 flex justify-between border-t border-[#D9EEA4] pt-3"><span className="font-bold text-gray-900">补货合计</span><span className="text-[16px] font-black text-[#668000]">¥{totalAmount.toLocaleString()}</span></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3"><button type="button" onClick={() => { setSkuQuantities({}); setShowReplenishSuccess(false); }} className="rounded-xl bg-gray-100 py-3 text-sm font-bold text-gray-700">继续补货</button><button type="button" onClick={closeDialog} className="rounded-xl bg-black py-3 text-sm font-black text-[#CCFF00]">返回云仓</button></div>
              </motion.div>
            )}
            {isReplenishFlow && showCancelConfirm && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-30 flex items-center justify-center bg-black/45 px-6 backdrop-blur-sm">
                <motion.div initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} className="w-full rounded-2xl bg-white p-5 shadow-xl">
                  <h3 className="text-[18px] font-black text-gray-950">放弃本次补货？</h3>
                  <p className="mt-2 text-[12px] leading-5 text-gray-500">已选 {selectedSkuTotal} 件规格，取消后本次选择不会保存。</p>
                  <div className="mt-5 grid grid-cols-2 gap-3"><button type="button" onClick={() => setShowCancelConfirm(false)} className="rounded-xl bg-gray-100 py-3 text-sm font-bold text-gray-700">继续编辑</button><button type="button" onClick={closeDialog} className="rounded-xl bg-black py-3 text-sm font-black text-[#CCFF00]">放弃补货</button></div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <AddAddressDialog
          open={showAddAddressDialog}
          onClose={() => setShowAddAddressDialog(false)}
          title="新增实体仓"
          subtitle="填写收货地址，保存后自动作为实体仓"
          defaultLabel="设为默认实体仓"
          confirmText="保存实体仓"
          newAddress={newAddress}
          setNewAddress={setNewAddress}
          pasteText={pasteText}
          setPasteText={setPasteText}
          onSmartPaste={() => setNewAddress((current) => ({ ...current, address: pasteText }))}
          onConfirm={() => {
            const phone = newAddress.phone.replace(/^(\d{3})\d{4}(\d{4})$/, "$1****$2");
            const nextAddress = {
              id: `store-${Date.now()}`,
              tag: newAddress.isDefault ? "默认" : "新地址",
              name: `${newAddress.name}的门店`,
              contact: newAddress.name,
              phone,
              address: newAddress.address,
              code: `OPC-A882***-W${String(storeAddresses.length + 1).padStart(3, "0")}`,
              shippingFee: 25,
              deliveryEta: "后天 18:00",
            };
            setStoreAddresses((current) => [nextAddress, ...current]);
            setSelectedStoreAddress(nextAddress.id);
            setShowAddAddressDialog(false);
            setShowValidation(false);
          }}
        />

        {isReplenishFlow && (
          <OrderDetailDialog
            open={showOrderDetail}
            onClose={() => setShowOrderDetail(false)}
            flow="replenish"
            status="待确认"
            orderId="提交后生成补货单号"
            paymentMethod="账户余额"
            accountBalance={12800}
            product={product}
            quantity={selectedSkuTotal}
            shippingFee={shippingFee}
            items={replenishmentDetailItems}
          />
        )}
      </div>
    </AnimatePresence>
  );

  const modalRoot = typeof document === "undefined" ? null : document.getElementById("miniapp-modal-root");
  return modalRoot ? createPortal(dialog, modalRoot) : dialog;
}
