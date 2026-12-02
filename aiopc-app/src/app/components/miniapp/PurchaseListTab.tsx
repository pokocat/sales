// 进货清单Tab组件 - 收藏夹/待上架/进货车/已采购四个子Tab
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Heart,
  Box,
  Layers,
  Sparkles,
  ShoppingCart,
  X,
  Plus,
  CheckCircle2,
  XCircle,
  Eye,
  Package,
  Trash2,
  Minus,
  TrendingUp,
  Gift,
  ArrowUpDown,
  Filter,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { ProductCard } from "./ProductCard";
import { QuickSelectDialog } from "./product/QuickSelectDialog";
import { RestockMenuDialog } from "./product/RestockMenuDialog";
import { AddToCartDialog } from "./product/AddToCartDialog";
import { useCartBadge } from "./CartBadgeContext";

type ListSubTab = "all" | "unauthorized" | "authorized" | "favorited" | "pending" | "listed" | "cart" | "purchased";

interface PurchaseListTabProps {
  listSubTab: ListSubTab;
  setListSubTab: (tab: ListSubTab) => void;
  enrichedProducts: any[];
  favoriteIds: string[];
  setFavoriteIds: React.Dispatch<React.SetStateAction<string[]>>;
  handleQuickSelect: (productId: string) => void;
  setActiveTab: (tab: string) => void;
  // Phase 3: 批量操作相关
  batchEditMode?: boolean;
  toggleBatchEditMode?: () => void;
  selectedProductIds?: string[];
  toggleProductSelection?: (productId: string) => void;
  // Phase 3: 数据分析相关
  showDataAnalytics?: boolean;
  setShowDataAnalytics?: React.Dispatch<React.SetStateAction<boolean>>;
  procurementOrdersList?: any[];
  handleViewOrderDetail?: (order: any) => void;
  handleAuthAction?: (product: any, action: string) => void;
  hasBoundChannels?: boolean;
  onNavigate?: (page: string, data?: any) => void;
  /** 角色身份：平台端进货时隐藏 CPS + 仅 2 去向 + 批量阶梯价 */
  role?: "agent" | "supplier" | "platform";
}

export function PurchaseListTab({
  listSubTab,
  setListSubTab,
  enrichedProducts,
  favoriteIds,
  setFavoriteIds,
  handleQuickSelect,
  setActiveTab,
  batchEditMode,
  toggleBatchEditMode,
  selectedProductIds,
  toggleProductSelection,
  showDataAnalytics,
  setShowDataAnalytics,
  procurementOrdersList,
  handleViewOrderDetail,
  handleAuthAction,
  hasBoundChannels,
  onNavigate,
  role = "agent",
}: PurchaseListTabProps) {
  return (
    <div className="flex-1 flex flex-col bg-[#F5F7F9] overflow-hidden">
      {/* 全部清单 */}
      {listSubTab === "all" && (
        <AllListSubTab
          enrichedProducts={enrichedProducts}
          favoriteIds={favoriteIds}
          handleQuickSelect={handleQuickSelect}
          setActiveTab={setActiveTab}
          handleAuthAction={handleAuthAction}
          hasBoundChannels={hasBoundChannels}
          role={role}
        />
      )}

      {/* 未授权候选 */}
      {listSubTab === "unauthorized" && (
        <UnauthorizedSubTab
          enrichedProducts={enrichedProducts}
          handleQuickSelect={handleQuickSelect}
          setActiveTab={setActiveTab}
          role={role}
        />
      )}

      {/* 已授权候选 */}
      {listSubTab === "authorized" && (
        <AuthorizedSubTab
          enrichedProducts={enrichedProducts}
          favoriteIds={favoriteIds}
          handleQuickSelect={handleQuickSelect}
          setActiveTab={setActiveTab}
          role={role}
        />
      )}

      {/* 收藏夹子Tab */}
      {listSubTab === "favorited" && (
        <FavoritedSubTab
          enrichedProducts={enrichedProducts}
          favoriteIds={favoriteIds}
          setFavoriteIds={setFavoriteIds}
          handleQuickSelect={handleQuickSelect}
          setActiveTab={setActiveTab}
          role={role}
        />
      )}

      {/* 待上架子Tab */}
      {listSubTab === "pending" && (
        <PendingSubTab
          enrichedProducts={enrichedProducts}
          favoriteIds={favoriteIds}
          handleQuickSelect={handleQuickSelect}
          setActiveTab={setActiveTab}
          handleAuthAction={handleAuthAction}
          hasBoundChannels={hasBoundChannels}
          role={role}
        />
      )}

      {/* 已上架子Tab */}
      {listSubTab === "listed" && (
        <ListedSubTab
          enrichedProducts={enrichedProducts}
          setActiveTab={setActiveTab}
          onNavigate={onNavigate}
        />
      )}

      {/* 进货车子Tab */}
      {listSubTab === "cart" && (
        <CartSubTab
          enrichedProducts={enrichedProducts}
          favoriteIds={favoriteIds}
          handleQuickSelect={handleQuickSelect}
          setActiveTab={setActiveTab}
          role={role}
        />
      )}

      {/* 已采购子Tab */}
      {listSubTab === "purchased" && (
        <PurchasedSubTab
          enrichedProducts={enrichedProducts}
          setListSubTab={setListSubTab}
          batchEditMode={batchEditMode}
          selectedProductIds={selectedProductIds}
          toggleProductSelection={toggleProductSelection}
          procurementOrdersList={procurementOrdersList}
          handleViewOrderDetail={handleViewOrderDetail}
          onNavigate={onNavigate}
          role={role}
        />
      )}
    </div>
  );
}

function ListedSubTab({ enrichedProducts, setActiveTab, onNavigate }: any) {
  const listedProducts = enrichedProducts.filter((product: any) => product.isListed);

  if (listedProducts.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-lime-50">
          <CheckCircle2 className="h-7 w-7 text-lime-700" />
        </div>
        <div className="text-[14px] font-black text-gray-900">暂无已上架商品</div>
        <p className="mt-2 text-[11px] leading-5 text-gray-500">完成待上架商品的发布配置后，会在这里查看上架结果。</p>
        <button onClick={() => setActiveTab("list")} className="mt-4 h-9 rounded-xl bg-black px-4 text-[11px] font-black text-[#CCFF00]">返回进货清单</button>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-20 pt-3">
      <div className="mb-2 rounded-xl border border-lime-100 bg-lime-50 px-3 py-2 text-[10px] font-bold text-lime-800">商品已完成发布，可在上架配置中继续管理库存、渠道与上下架状态。</div>
      <div className="space-y-2.5">
        {listedProducts.map((product: any) => (
          <div key={product.id} className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
            <div className="flex items-center gap-3">
              <img src={product.image} alt={product.name} className="h-14 w-14 rounded-xl border border-gray-100 bg-gray-50 object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[12px] font-black text-gray-950">{product.name}</span>
                  <span className="shrink-0 rounded-md bg-black px-1.5 py-0.5 text-[9px] font-black text-[#CCFF00]">已上架</span>
                </div>
                <div className="mt-1 flex gap-2 text-[10px] font-medium text-gray-500">
                  <span>建议价 ¥{product.marketPrice ?? product.price}</span>
                  <span>库存 {product.myStock ?? product.stock ?? 0}</span>
                </div>
                <div className="mt-1 text-[9px] font-bold text-lime-700">发布配置已完成</div>
                <button
                  onClick={() => onNavigate?.("platform_supply", { source: "listed", productData: { ...product, isListed: true, status: "listed" } })}
                  className="mt-2 h-7 rounded-lg bg-black px-2.5 text-[9px] font-black text-[#CCFF00]"
                >管理上架</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AllListSubTab({ enrichedProducts, favoriteIds, handleQuickSelect, setActiveTab, role }: any) {
  const candidateProducts = enrichedProducts.filter((p: any) =>
    favoriteIds.includes(p.id) || p.isPending || p.myStock > 0 || p.needsAuth || p.authStatus === "authorized"
  );

  if (candidateProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
          <ShoppingBag className="w-12 h-12 text-gray-300" />
        </div>
        <p className="text-gray-500 font-bold mb-2 text-lg">清单为空</p>
        <p className="text-gray-400 text-sm mb-6">先从选品中心筛选商品加入清单</p>
        <button
          onClick={() => setActiveTab("products")}
          className="px-8 py-3 bg-black text-[#CCFF00] rounded-xl text-sm font-black hover:bg-gray-800 transition-all shadow-lg"
        >
          去选品
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-20">
      {candidateProducts.map((product: any, index: number) => (
        <ProductCard
          role={role}
          key={product.id}
          product={{
            ...product,
            marketPrice: product.dropshipPrice,
            cost: product.bulkPrice,
          }}
          index={index}
          mode="supply"
          productTypes={[{ id: "all", name: "全部" }]}
          isBatchMode={false}
          isSelected={false}
          onToggleSelect={() => {}}
          onCardClick={() => console.log("View product detail", product.id)}
          onNavigate={(page, data) => console.log("Navigate to", page, data)}
          onAddToList={() => {}}
          onQuickSelect={handleQuickSelect}
          isInList={favoriteIds.includes(product.id)}
          initialFavorited={favoriteIds.includes(product.id)}
          authStatus={product.needsAuth && product.authStatus !== "authorized" ? {
            type: product.authStatus === "applying" ? "need_auth" : "need_auth",
            label: product.authStatus === "applying" ? "申请中" : "未授权",
            message: product.authStatus === "applying"
              ? `授权申请审核中 - ${product.authProject || ""}`
              : `未获得「${product.authProject || "项目"}」授权，申请通过后可经营`,
          } : undefined}
        />
      ))}
    </div>
  );
}

function AuthorizedSubTab({ enrichedProducts, favoriteIds, handleQuickSelect, setActiveTab, role }: any) {
  const authorizedProducts = enrichedProducts.filter((p: any) => p.needsAuth && p.authStatus === "authorized");

  if (authorizedProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
          <CheckCircle2 className="w-12 h-12 text-gray-300" />
        </div>
        <p className="text-gray-500 font-bold mb-2 text-lg">暂无已授权商品</p>
        <p className="text-gray-400 text-sm mb-6">授权通过后会进入这里，方便继续进货或上架</p>
        <button
          onClick={() => setActiveTab("products")}
          className="px-8 py-3 bg-black text-[#CCFF00] rounded-xl text-sm font-black hover:bg-gray-800 transition-all shadow-lg"
        >
          去选品
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-20">
      {authorizedProducts.map((product: any, index: number) => (
        <ProductCard
          role={role}
          key={product.id}
          product={{
            ...product,
            marketPrice: product.dropshipPrice,
            cost: product.bulkPrice,
          }}
          index={index}
          mode="supply"
          productTypes={[{ id: "all", name: "全部" }]}
          isBatchMode={false}
          isSelected={false}
          onToggleSelect={() => {}}
          onCardClick={() => console.log("View product detail", product.id)}
          onNavigate={(page, data) => console.log("Navigate to", page, data)}
          onAddToList={() => {}}
          onQuickSelect={handleQuickSelect}
          isInList={favoriteIds.includes(product.id)}
          initialFavorited={favoriteIds.includes(product.id)}
          authStatus={{
            type: "authorized",
            label: "已授权",
            message: `已获得「${product.authProject || "项目"}」授权，可继续进货或上架`,
          }}
        />
      ))}
    </div>
  );
}

function UnauthorizedSubTab({ enrichedProducts, handleQuickSelect, setActiveTab, role }: any) {
  const unauthorizedProducts = enrichedProducts.filter((p: any) => p.needsAuth && p.authStatus !== "authorized");

  if (unauthorizedProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
          <CheckCircle2 className="w-12 h-12 text-gray-300" />
        </div>
        <p className="text-gray-500 font-bold mb-2 text-lg">暂无未授权商品</p>
        <p className="text-gray-400 text-sm mb-6">可继续从选品中心寻找新项目商品</p>
        <button
          onClick={() => setActiveTab("products")}
          className="px-8 py-3 bg-black text-[#CCFF00] rounded-xl text-sm font-black hover:bg-gray-800 transition-all shadow-lg"
        >
          去选品
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-20">
      {unauthorizedProducts.map((product: any, index: number) => (
        <ProductCard
          role={role}
          key={product.id}
          product={{
            ...product,
            marketPrice: product.dropshipPrice,
            cost: product.bulkPrice,
          }}
          index={index}
          mode="supply"
          productTypes={[{ id: "all", name: "全部" }]}
          isBatchMode={false}
          isSelected={false}
          onToggleSelect={() => {}}
          onCardClick={() => console.log("View product detail", product.id)}
          onNavigate={(page, data) => console.log("Navigate to", page, data)}
          onAddToList={() => {}}
          onQuickSelect={handleQuickSelect}
          isInList={false}
          authStatus={{
            type: "need_auth",
            label: product.authStatus === "applying" ? "申请中" : "未授权",
            message: product.authStatus === "applying"
              ? `授权申请审核中 - ${product.authProject || ""}`
              : `未获得「${product.authProject || "项目"}」授权，申请通过后可经营`,
          }}
        />
      ))}
    </div>
  );
}

// 收藏夹子Tab组件
function FavoritedSubTab({
  enrichedProducts,
  favoriteIds,
  setFavoriteIds,
  handleQuickSelect,
  setActiveTab,
  role,
}: any) {
  const favoritedProducts = enrichedProducts.filter((p: any) =>
    favoriteIds.includes(p.id)
  );

  // 商品类型列表（收藏夹不需要筛选，但 ProductCard 需要这个 prop）
  const productTypes = [
    { id: "all", name: "全部" },
    { id: "hot", name: "热销" },
    { id: "new", name: "新品" },
  ];

  // 搜索和排序状态
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<"ai" | "profit" | "sales" | "price" | "stock">("ai");
  const [showFilters, setShowFilters] = React.useState(false);

  // 批量操作状态
  const [localBatchMode, setLocalBatchMode] = React.useState(false);
  const [localSelectedIds, setLocalSelectedIds] = React.useState<string[]>([]);

  // 添加到清单（收藏夹商品已在清单，保持当前状态）
  const handleAddToList = (productId: string) => {
    // 收藏夹的商品已经在清单中，不需要额外操作
    toast.success("商品已在收藏夹中");
  };

  // 搜索和排序逻辑
  const filteredAndSortedProducts = React.useMemo(() => {
    let result = [...favoritedProducts];

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((p: any) =>
        p.name.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query)
      );
    }

    // 排序
    result.sort((a: any, b: any) => {
      switch (sortBy) {
        case "ai":
          return (b.aiScore || 0) - (a.aiScore || 0);
        case "profit":
          const profitA = (a.price - a.bulkPrice) / a.price;
          const profitB = (b.price - b.bulkPrice) / b.price;
          return profitB - profitA;
        case "sales":
          return (b.sales || 0) - (a.sales || 0);
        case "price":
          return a.bulkPrice - b.bulkPrice;
        case "stock":
          return (b.stock || 0) - (a.stock || 0);
        default:
          return 0;
      }
    });

    return result;
  }, [favoritedProducts, searchQuery, sortBy]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* 批量操作工具栏 */}
      {favoritedProducts.length > 0 && (
        <div className="px-4 pb-2">
          <div className="flex gap-2">
            {/* 批量管理按钮已删除 */}
            
            {localBatchMode && localSelectedIds.length > 0 && (
              <button
                onClick={() => {
                  setFavoriteIds((prev: string[]) => 
                    prev.filter((id) => !localSelectedIds.includes(id))
                  );
                  setLocalSelectedIds([]);
                  toast.success(`已取消收藏 ${localSelectedIds.length} 件商品`);
                }}
                className="flex-1 py-2.5 bg-red-50 text-red-600 border border-red-200 rounded-xl text-xs font-black hover:bg-red-100 transition-all flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                取消收藏 ({localSelectedIds.length})
              </button>
            )}
          </div>
        </div>
      )}

      {/* 商品列表 */}
      {filteredAndSortedProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
            <Heart className="w-12 h-12 text-gray-300" />
          </div>
          <p className="text-gray-500 font-bold mb-2 text-lg">收藏夹为空</p>
          <p className="text-gray-400 text-sm mb-6">快去选品中心收藏心仪商品吧</p>
          <button
            onClick={() => setActiveTab("products")}
            className="px-8 py-3 bg-black text-[#CCFF00] rounded-xl text-sm font-black hover:bg-gray-800 transition-all shadow-lg"
          >
            去选品
          </button>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-4 pb-20">
          {filteredAndSortedProducts.map((product: any, index: number) => {
            const isSelected = localSelectedIds.includes(product.id);
            
            // 映射商品数据到 ProductCard 所需格式
            const mappedProduct = {
              ...product,
              status: 'favorited', // 收藏夹状态
              marketPrice: product.dropshipPrice, // 市场价使用代发价
              cost: product.bulkPrice, // 成本使用批发价
            };

            return (
              <ProductCard
                role={role}
                key={product.id}
                product={mappedProduct}
                index={index}
                mode="supply"
                productTypes={productTypes}
                isBatchMode={localBatchMode}
                isSelected={isSelected}
                onToggleSelect={() => {
                  if (localSelectedIds.includes(product.id)) {
                    setLocalSelectedIds((prev) => prev.filter((i) => i !== product.id));
                  } else {
                    setLocalSelectedIds((prev) => [...prev, product.id]);
                  }
                }}
                onCardClick={() => {
                  if (!localBatchMode) {
                    console.log("View product detail", product.id);
                  }
                }}
                onNavigate={(page, data) => {
                  console.log("Navigate to", page, data);
                }}
                onAddToList={handleAddToList}
                onQuickSelect={handleQuickSelect}
                isInList={true} // 收藏夹商品都在清单中
                initialFavorited={true} // 收藏夹中显示实心爱心（霓虹黄填充）
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

// 已采购子Tab组件  
function PurchasedSubTab({
  enrichedProducts,
  setListSubTab,
  batchEditMode,
  selectedProductIds,
  toggleProductSelection,
  procurementOrdersList,
  handleViewOrderDetail,
  onNavigate,
  role,
}: any) {
  const purchasedProducts = enrichedProducts.filter((p: any) => p.myStock > 0);
  const { incrementCartCount } = useCartBadge();
  
  // 补货相关状态
  const [restockMenuOpen, setRestockMenuOpen] = useState(false);
  const [restockDialogOpen, setRestockDialogOpen] = useState(false);
  const [addToCartDialogOpen, setAddToCartDialogOpen] = useState(false);
  const [selectedRestockProduct, setSelectedRestockProduct] = useState<any>(null);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* 商品列表 */}
      {purchasedProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
            <Box className="w-12 h-12 text-gray-300" />
          </div>
          <p className="text-gray-500 font-bold mb-2 text-lg">暂无囤货</p>
          <p className="text-gray-400 text-sm mb-6">从收藏夹批量进货到云仓</p>
          <button
            onClick={() => setListSubTab("favorited")}
            className="px-8 py-3 bg-black text-[#CCFF00] rounded-xl text-sm font-black hover:bg-gray-800 transition-all shadow-lg"
          >
            去收藏夹
          </button>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-4 pb-20 space-y-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {purchasedProducts.map((product: any, index: number) => {
            // 映射商品数据为 ProductCard 需要的格式
            const mappedProduct = {
              ...product,
              marketPrice: product.dropshipPrice, // 市场价使用代发价
              cost: product.bulkPrice, // 成本使用批发价
            };

            // 查找该商品的进货订单
            const orders = procurementOrdersList?.filter(
              (o: any) => o.productId === product.id
            ) || [];

            return (
              <ProductCard
                role={role}
                key={product.id}
                product={mappedProduct}
                index={index}
                mode="purchased"
                productTypes={[{ id: "all", name: "全部" }]}
                isBatchMode={batchEditMode}
                isSelected={selectedProductIds?.includes(product.id)}
                onToggleSelect={() => toggleProductSelection?.(product.id)}
                onCardClick={() => {
                  if (!batchEditMode) {
                    console.log("View product detail", product.id);
                  }
                }}
                purchasedProps={{
                  myStock: product.myStock,
                  lowStockAlert: product.lowStockAlert,
                  onShelf: product.onShelf,
                  bulkPrice: product.bulkPrice,
                  onRestock: () => {
                    setSelectedRestockProduct(mappedProduct);
                    setRestockMenuOpen(true);
                  },
                  onToggleShelf: () => {
                    const action = product.onShelf ? "下架" : "上架";
                    const message = product.onShelf 
                      ? "商品下架后，客户将无法看到此商品" 
                      : "商品上架后，客户即可看到并购买";
                    
                    // 这里应该调用实际的API更新商品状态
                    // 目前只是模拟效果
                    product.onShelf = !product.onShelf;
                    
                    toast.success(
                      `${action}成功！${message}`,
                      {
                        duration: 2000,
                        icon: product.onShelf ? '✅' : '⏸️'
                      }
                    );
                  },
                  onViewOrders: orders.length > 0 ? () => handleViewOrderDetail?.(orders[0]) : undefined,
                  ordersCount: orders.length,
                  procurementRecords: orders.map((order: any) => ({
                    id: order.id,
                    date: order.orderDate,
                    quantity: order.quantity,
                    unitPrice: order.unitPrice,
                    totalCost: order.totalCost,
                    status: order.status,
                    arrivalDate: order.actualArrivalDate || order.arrivalDate,
                    orderType: order.orderType,
                    addressType: order.addressType,
                    recipientName: order.recipientName,
                    recipientPhone: order.recipientPhone,
                    shippingAddress: order.shippingAddress,
                    addressTag: order.addressTag,
                  })),
                  onViewOrderDetail: (record: any) => {
                    // 从订单记录ID查找完整的订单对象
                    const fullOrder = orders.find((o: any) => o.id === record.id);
                    if (fullOrder && handleViewOrderDetail) {
                      handleViewOrderDetail(fullOrder);
                    }
                  },
                  onListingConfig: () => {
                    onNavigate?.("platform_supply", {
                      source: "purchased",
                      productData: mappedProduct,
                    });
                  },
                }}
              />
            );
          })}
        </div>
      )}
      
      {/* 补货选择菜单 */}
      {selectedRestockProduct && (
        <RestockMenuDialog
          open={restockMenuOpen}
          onClose={() => {
            setRestockMenuOpen(false);
            setSelectedRestockProduct(null);
          }}
          productName={selectedRestockProduct.name}
          onAddToCart={() => {
            setAddToCartDialogOpen(true);
          }}
          onQuickOrder={() => {
            setRestockDialogOpen(true);
          }}
        />
      )}
      
      {/* 加入购物车对话框 */}
      {selectedRestockProduct && (
        <AddToCartDialog
          open={addToCartDialogOpen}
          onClose={() => {
            setAddToCartDialogOpen(false);
            setSelectedRestockProduct(null);
          }}
          product={selectedRestockProduct}
          onConfirm={(quantity) => {
            console.log('加入购物车:', quantity);
            incrementCartCount();
            toast.success(`已加入购物车 ${quantity} 件`);
            setAddToCartDialogOpen(false);
            setSelectedRestockProduct(null);
          }}
        />
      )}
      
      {/* 立即下单对话框 */}
      {selectedRestockProduct && (
        <QuickSelectDialog
          open={restockDialogOpen}
          onClose={() => {
            setRestockDialogOpen(false);
            setSelectedRestockProduct(null);
          }}
          product={selectedRestockProduct}
          isPlatform={role === 'platform'}
          onConfirm={(data) => {
            console.log('补货数据:', data);
            toast.success(`补货成功！已添加 ${data.quantity} 件商品`);
            setRestockDialogOpen(false);
            setSelectedRestockProduct(null);
          }}
        />
      )}

    </div>
  );
}

// 购物车子Tab组件
function CartSubTab({ enrichedProducts, favoriteIds, handleQuickSelect, setActiveTab, role }: any) {
  const [selectedItems, setSelectedItems] = React.useState<string[]>([]);
  const [cartItems, setCartItems] = React.useState<any[]>([]);
  
  // 商品类型列表（ProductCard 需要这个 prop）
  const productTypes = [
    { id: "all", name: "全部" },
    { id: "hot", name: "热销" },
    { id: "new", name: "新品" },
  ];
  
  // 初始化购物车商品（模拟数据，实际应该从收藏夹自动添加）
  React.useEffect(() => {
    const mockCartItems = enrichedProducts.slice(0, 3).map((p: any) => ({
      ...p,
      cartQuantity: 10, // 购物车中的数量
      isChecked: true,
    }));
    setCartItems(mockCartItems);
    setSelectedItems(mockCartItems.map((item: any) => item.id));
  }, []);

  // 全选/取消全选
  const toggleSelectAll = () => {
    if (selectedItems.length === cartItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cartItems.map((item) => item.id));
    }
  };

  // 切换单个商品选中状态
  const toggleSelectItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((itemId) => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  // 修改商品数量
  const updateQuantity = (id: string, delta: number) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, cartQuantity: Math.max(1, Math.min(item.stock, item.cartQuantity + delta)) }
          : item
      )
    );
  };

  // 删除商品
  const removeItems = (ids: string[]) => {
    setCartItems(cartItems.filter((item) => !ids.includes(item.id)));
    setSelectedItems(selectedItems.filter((id) => !ids.includes(id)));
    toast.success(`已删除 ${ids.length} 件商品`);
  };

  // 计算选中商品的总价和数量
  const selectedProducts = cartItems.filter((item) => selectedItems.includes(item.id));
  const totalQuantity = selectedProducts.reduce((sum, item) => sum + item.cartQuantity, 0);
  const totalPrice = selectedProducts.reduce((sum, item) => sum + item.bulkPrice * item.cartQuantity, 0);
  const totalSavings = selectedProducts.reduce(
    (sum, item) => sum + (item.dropshipPrice - item.bulkPrice) * item.cartQuantity,
    0
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F5F7F9]">
      {cartItems.length === 0 ? (
        // 空购物车状态
        <div className="flex-1 flex flex-col items-center justify-center py-20">
          <div className="w-32 h-32 bg-gradient-to-br from-black via-gray-900 to-black rounded-3xl flex items-center justify-center mb-6 shadow-2xl relative overflow-hidden border border-[#CCFF00]/20">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            </div>
            <ShoppingCart className="w-16 h-16 text-[#CCFF00] relative z-10" />
          </div>
          <p className="text-gray-900 font-black mb-2 text-xl">购物车空空如也</p>
          <p className="text-gray-500 text-sm mb-8">快去选品中心挑选心仪商品吧</p>
          <button
            onClick={() => setActiveTab("products")}
            className="px-10 py-4 bg-black text-[#CCFF00] rounded-2xl text-sm font-black hover:bg-gray-900 transition-all shadow-[0_0_30px_rgba(204,255,0,0.3)] flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            立即选品
          </button>
        </div>
      ) : (
        <>
          {/* 顶部操作栏 */}
          <div className="px-4 pt-3 pb-2">
            <div className="bg-gradient-to-r from-black via-gray-900 to-black rounded-2xl p-4 relative overflow-hidden border border-[#CCFF00]/20 shadow-lg">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleSelectAll}
                    className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                      selectedItems.length === cartItems.length
                        ? "bg-[#CCFF00] border-[#CCFF00]"
                        : "border-[#CCFF00]/50 bg-black/50"
                    }`}
                  >
                    {selectedItems.length === cartItems.length && (
                      <CheckCircle2 className="w-4 h-4 text-black" />
                    )}
                  </button>
                  <span className="text-white font-black text-sm">全选</span>
                  <span className="text-[#CCFF00]/60 text-xs font-medium">
                    已选 {selectedItems.length}/{cartItems.length}
                  </span>
                </div>
                <button
                  onClick={() => selectedItems.length > 0 && removeItems(selectedItems)}
                  disabled={selectedItems.length === 0}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedItems.length > 0
                      ? "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30"
                      : "bg-gray-800 text-gray-600 border border-gray-700 cursor-not-allowed"
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  删除
                </button>
              </div>
            </div>
          </div>

          {/* 商品列表 */}
          <div className="flex-1 overflow-y-auto px-4 pb-32">
            <div className="space-y-3">
              {cartItems.map((item: any, index: number) => (
                <ProductCard
                  role={role}
                  key={item.id}
                  product={{
                    ...item,
                    cost: item.bulkPrice,
                    price: item.dropshipPrice,
                  }}
                  index={index}
                  mode="cart"
                  productTypes={productTypes}
                  isBatchMode={true}
                  isSelected={selectedItems.includes(item.id)}
                  onToggleSelect={() => toggleSelectItem(item.id)}
                  cartQuantity={item.cartQuantity}
                  onUpdateQuantity={updateQuantity}
                  onRemoveFromCart={(id) => removeItems([id])}
                  promotionThreshold={10}
                />
              ))}
            </div>

            {/* 推荐商品 */}
            <div className="mt-6 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                <h3 className="text-sm font-black text-gray-900">为您推荐</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {enrichedProducts.slice(3, 5).map((product: any) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl p-2 border border-gray-100 hover:border-[#CCFF00] transition-all cursor-pointer"
                    onClick={() => {
                      toast.success("已加入购物车");
                      setCartItems([...cartItems, { ...product, cartQuantity: 10, isChecked: true }]);
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-24 object-cover rounded-lg mb-2"
                    />
                    <h4 className="text-[11px] font-bold text-gray-900 line-clamp-2 mb-1">
                      {product.name}
                    </h4>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black text-black">¥{product.bulkPrice}</span>
                      <Plus className="w-4 h-4 text-[#CCFF00]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 底部结算栏 */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-transparent pt-4 pb-6 px-4 border-t border-gray-200 shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.1)]">
            {/* 优惠信息 */}
            <div className="bg-gradient-to-r from-[#CCFF00]/10 to-transparent rounded-xl p-3 mb-3 border border-[#CCFF00]/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-600 font-medium">商品金额</span>
                <span className="text-xs font-bold text-gray-900">¥{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  囤货优惠
                </span>
                <span className="text-xs font-bold text-green-600">-¥{totalSavings.toFixed(2)}</span>
              </div>
            </div>

            {/* 结算区域 */}
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <div className="text-[10px] text-gray-500 mb-1">
                  合计 <span className="text-gray-700 font-medium">({totalQuantity}件)</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-gray-500">¥</span>
                  <span className="text-2xl font-black text-black">{totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  if (selectedItems.length === 0) {
                    toast.error("请选择要结算的商品");
                    return;
                  }
                  toast.success(`提交 ${selectedItems.length} 件商品，共 ${totalQuantity} 个`);
                }}
                disabled={selectedItems.length === 0}
                className={`px-8 py-4 rounded-2xl text-sm font-black transition-all shadow-lg flex items-center gap-2 ${
                  selectedItems.length > 0
                    ? "bg-black text-[#CCFF00] hover:bg-gray-900 shadow-[0_0_30px_rgba(204,255,0,0.3)]"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
                结算 ({selectedItems.length})
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
// 待上架子Tab组件
function PendingSubTab({
  enrichedProducts,
  favoriteIds,
  handleQuickSelect,
  setActiveTab,
  handleAuthAction,
  hasBoundChannels,
  role,
}: any) {
  // 待上架商品列表（这里暂时使用示例数据，实际应该从状态管理获取）
  const pendingProducts = enrichedProducts.filter((p: any) => p.isPending);

  // 商品类型列表
  const productTypes = [
    { id: "all", name: "全部" },
    { id: "hot", name: "热销" },
    { id: "new", name: "新品" },
  ];

  // 搜索和排序状态
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<"ai" | "profit" | "sales" | "price" | "stock">("ai");
  const [showFilters, setShowFilters] = React.useState(false);

  // 批量操作状态
  const [localBatchMode, setLocalBatchMode] = React.useState(false);
  const [localSelectedIds, setLocalSelectedIds] = React.useState<string[]>([]);

  // 添加到清单
  const handleAddToList = (productId: string) => {
    toast.success("商品已在待上架清单中");
  };

  // 搜索和排序逻辑
  const filteredAndSortedProducts = React.useMemo(() => {
    let result = [...pendingProducts];

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((p: any) =>
        p.name.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query)
      );
    }

    // 排序
    result.sort((a: any, b: any) => {
      switch (sortBy) {
        case "ai":
          return (b.aiScore || 0) - (a.aiScore || 0);
        case "profit":
          const profitA = (a.price - a.bulkPrice) / a.price;
          const profitB = (b.price - b.bulkPrice) / b.price;
          return profitB - profitA;
        case "sales":
          return (b.sales || 0) - (a.sales || 0);
        case "price":
          return a.bulkPrice - b.bulkPrice;
        case "stock":
          return (b.stock || 0) - (a.stock || 0);
        default:
          return 0;
      }
    });

    return result;
  }, [pendingProducts, searchQuery, sortBy]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* 顶部说明区 */}
      <div className="px-4 pt-3 pb-2">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-3 border border-blue-100">
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
            <div>
              <div className="text-xs font-black text-blue-900 mb-1">待上架清单</div>
              <div className="text-[10px] text-blue-700 leading-relaxed">
                准备上架的商品清单。完成授权、配置渠道和CPS后，即可上架开卖。
              </div>
            </div>
          </div>
        </div>
      </div>

      {pendingProducts.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Clock className="w-12 h-12 text-gray-400" />
          </div>
          <p className="text-sm font-bold text-gray-900 mb-1">暂无待上架商品</p>
          <p className="text-xs text-gray-500 text-center mb-6">
            从选品中心添加商品到待上架清单，<br />准备好后即可配置上架
          </p>
          <button
            onClick={() => setActiveTab("products")}
            className="px-6 py-2.5 bg-black text-[#CCFF00] rounded-xl text-xs font-black hover:bg-gray-800 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            去选品中心
          </button>
        </div>
      ) : (
        <>
          {/* 商品列表 */}
          <div className="flex-1 overflow-y-auto px-4 pb-20">
            <div className="space-y-3">
              {filteredAndSortedProducts.map((product: any, index: number) => (
                <ProductCard
                  role={role}
                  key={product.id}
                  product={product}
                  index={index}
                  mode="supply"
                  productTypes={productTypes}
                  isBatchMode={localBatchMode}
                  isSelected={localSelectedIds.includes(product.id)}
                  onToggleSelect={() => {
                    if (localSelectedIds.includes(product.id)) {
                      setLocalSelectedIds((prev) => prev.filter((id) => id !== product.id));
                    } else {
                      setLocalSelectedIds((prev) => [...prev, product.id]);
                    }
                  }}
                  onAddToList={handleAddToList}
                  onQuickSelect={handleQuickSelect}
                  onAuthAction={handleAuthAction}
                  isInList={true}
                  initialFavorited={favoriteIds.includes(product.id)}
                  authStatus={
                    !hasBoundChannels
                      ? { type: "need_channel", message: "需绑定收单渠道后才能上架" }
                      : product.productType === "cps" && !product.cpsConfigured
                        ? { type: "need_cps_config", message: "选择推广渠道与佣金后即可进入上架配置" }
                        : { type: "authorized", message: "上架条件已完成，可进入发布配置" }
                  }
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
