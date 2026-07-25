import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ChevronLeft,
  Share2,
  Heart,
  ShoppingCart,
  Zap,
  Package,
  Truck,
  DollarSign,
  TrendingUp,
  Store,
  Users,
  Star,
  BarChart3,
  AlertCircle,
  CheckCircle2,
  Clock,
  Globe,
  Award,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { toast } from 'sonner';
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ProductDetailPageProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    images?: string[];
    supplier: string;
    productType: string;
    wholesalePrice?: number;
    dropshipPrice: number;
    price: number;
    profit: number;
    stock: number;
    minBulkQty: number;
    totalSales?: number;
    monthlySales?: number;
    rating?: number;
    reviewCount?: number;
    supplyMethod?: string;
    supplyMethods?: string[];
    officialChannels?: string[];
    cpsChannels?: string[];
    tags?: string[];
    description?: string;
    authStatus?: string;
    needsAuth?: boolean;
    authProject?: string;
    projectName?: string;
    comboItems?: Array<{ image: string; name: string; quantity: number }>;
  };
  onAddToCart?: (productId: string) => void;
  onAddToList?: (productId: string) => void;
  onAuthAction?: (product: any, action: string) => void;
  onShare?: (productId: string) => void;
  onToggleFavorite?: (productId: string) => void;
  isFavorited?: boolean;
}

export function ProductDetailPage({
  isOpen,
  onClose,
  product,
  onAddToCart,
  onAddToList,
  onAuthAction,
  onShare,
  onToggleFavorite,
  isFavorited = false,
}: ProductDetailPageProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"detail" | "spec" | "supply">("detail");

  const images = product.images || [product.image];
  const isApplying = product.needsAuth && product.authStatus === "applying";
  const authProjectName = product.authProject || product.projectName || "项目授权";

  // 计算利润率
  const profitRate = ((product.profit / product.price) * 100).toFixed(1);

  // 供货方式列表
  const supplyMethods = product.supplyMethods || [product.supplyMethod || "一件代发"];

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
            onClick={onClose}
          />

          {/* 详情页 */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[9999] bg-white flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 头部导航 */}
            <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between shrink-0">
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>

              <h1 className="text-[14px] font-bold text-gray-900 flex-1 text-center px-4 line-clamp-1">
                商品详情
              </h1>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onToggleFavorite?.(product.id);
                    toast.success(isFavorited ? "已取消收藏" : "已加入收藏");
                  }}
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? "fill-red-500 text-red-500" : "text-gray-700"}`} />
                </button>
                <button
                  onClick={() => {
                    onShare?.(product.id);
                    toast.success("分享链接已复制");
                  }}
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <Share2 className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>

            {/* 滚动内容 */}
            <div className="flex-1 overflow-y-auto pb-20">
              {/* 商品图片轮播 */}
              <div className="relative bg-gray-50">
                <div className="aspect-square relative">
                  <ImageWithFallback
                    src={images[currentImageIndex]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />

                  {/* 图片指示器 */}
                  {images.length > 1 && (
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-1.5 h-1.5 rounded-full transition-all ${
                            idx === currentImageIndex
                              ? "bg-white w-6"
                              : "bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  {/* 标签 */}
                  {product.tags && product.tags.length > 0 && (
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {product.tags.slice(0, 3).map((tag, idx) => (
                        <div
                          key={idx}
                          className="px-2 py-1 rounded-full bg-black/70 backdrop-blur-sm text-[#CCFF00] text-[10px] font-bold"
                        >
                          {tag}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 基本信息 */}
              <div className="p-4 bg-white">
                {/* 价格 */}
                <div className="flex items-end gap-3 mb-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-[12px] text-gray-500">¥</span>
                    <span className="text-[28px] font-black text-black leading-none">{product.price}</span>
                  </div>
                  {product.wholesalePrice && (
                    <div className="flex items-baseline gap-1 mb-1">
                      <span className="text-[10px] text-gray-400">批发价</span>
                      <span className="text-[16px] font-bold text-gray-600">¥{product.wholesalePrice}</span>
                    </div>
                  )}
                </div>

                {/* 商品名称 */}
                <h2 className="text-[15px] font-bold text-gray-900 leading-tight mb-2">
                  {product.name}
                </h2>

                {/* 销量和评分 */}
                <div className="flex items-center gap-4 mb-3">
                  {product.monthlySales !== undefined && (
                    <div className="flex items-center gap-1 text-[11px]">
                      <TrendingUp className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-gray-600">月销 {product.monthlySales}</span>
                    </div>
                  )}
                  {product.rating && (
                    <div className="flex items-center gap-1 text-[11px]">
                      <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                      <span className="text-gray-600">{product.rating.toFixed(1)}</span>
                      {product.reviewCount && (
                        <span className="text-gray-400">({product.reviewCount})</span>
                      )}
                    </div>
                  )}
                </div>

                {/* 供应商 */}
                <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
                  <Store className="w-4 h-4 text-gray-500" />
                  <span className="text-[11px] text-gray-600">供应商：</span>
                  <span className="text-[11px] font-bold text-gray-900">{product.supplier}</span>
                </div>
              </div>

              {/* 利润信息卡 */}
              <div className="mx-4 mb-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-200">
                <div className="flex items-center gap-2 mb-3">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <h3 className="text-[13px] font-bold text-green-700">收益预估</h3>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="text-center">
                    <div className="text-[9px] text-gray-600 mb-1">售价</div>
                    <div className="text-[14px] font-black text-gray-900">¥{product.price}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[9px] text-gray-600 mb-1">成本</div>
                    <div className="text-[14px] font-black text-gray-700">¥{product.dropshipPrice}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[9px] text-green-600 mb-1">利润</div>
                    <div className="text-[14px] font-black text-green-600">¥{product.profit}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-green-200 flex items-center justify-between">
                  <span className="text-[11px] text-gray-600">毛利率</span>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-green-600" />
                    <span className="text-[16px] font-black text-green-600">{profitRate}%</span>
                  </div>
                </div>
              </div>

              {/* 组合商品子项 */}
              {product.comboItems && product.comboItems.length > 0 && (
                <div className="mx-4 mb-4 bg-white rounded-2xl p-4 border border-gray-200">
                  <h3 className="text-[13px] font-bold text-gray-900 mb-3">组合商品明细</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {product.comboItems.map((item, idx) => (
                      <div key={idx} className="text-center">
                        <div className="relative w-full aspect-square bg-gray-100 rounded-lg overflow-hidden mb-1">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                          {item.quantity > 1 && (
                            <div className="absolute bottom-0 right-0 px-1.5 py-0.5 bg-black text-[#CCFF00] text-[9px] font-bold">
                              ×{item.quantity}
                            </div>
                          )}
                        </div>
                        <div className="text-[9px] text-gray-600 line-clamp-2">{item.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab导航 */}
              <div className="sticky top-0 bg-white border-b border-gray-200 z-10 px-4">
                <div className="flex gap-1">
                  <button
                    onClick={() => setActiveTab("detail")}
                    className={`flex-1 py-3 text-[13px] font-bold transition-colors relative ${
                      activeTab === "detail" ? "text-black" : "text-gray-500"
                    }`}
                  >
                    商品详情
                    {activeTab === "detail" && (
                      <motion.div
                        layoutId="tab-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
                      />
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab("spec")}
                    className={`flex-1 py-3 text-[13px] font-bold transition-colors relative ${
                      activeTab === "spec" ? "text-black" : "text-gray-500"
                    }`}
                  >
                    规格参数
                    {activeTab === "spec" && (
                      <motion.div
                        layoutId="tab-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
                      />
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab("supply")}
                    className={`flex-1 py-3 text-[13px] font-bold transition-colors relative ${
                      activeTab === "supply" ? "text-black" : "text-gray-500"
                    }`}
                  >
                    供货信息
                    {activeTab === "supply" && (
                      <motion.div
                        layoutId="tab-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
                      />
                    )}
                  </button>
                </div>
              </div>

              {/* Tab内容 */}
              <div className="p-4">
                <AnimatePresence mode="wait">
                  {activeTab === "detail" && (
                    <motion.div
                      key="detail"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      {product.description ? (
                        <div className="prose prose-sm max-w-none">
                          <p className="text-[12px] text-gray-700 leading-relaxed whitespace-pre-line">
                            {product.description}
                          </p>
                        </div>
                      ) : (
                        <div className="text-center py-10">
                          <Package className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                          <p className="text-[12px] text-gray-400">暂无详细描述</p>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {activeTab === "spec" && (
                    <motion.div
                      key="spec"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <span className="text-[12px] text-gray-600">商品类型</span>
                        <span className="text-[12px] font-bold text-gray-900">{product.productType}</span>
                      </div>
                      <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <span className="text-[12px] text-gray-600">库存</span>
                        <span className="text-[12px] font-bold text-gray-900">{product.stock} 件</span>
                      </div>
                      <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <span className="text-[12px] text-gray-600">起订量</span>
                        <span className="text-[12px] font-bold text-gray-900">{product.minBulkQty} 件</span>
                      </div>
                      {product.totalSales !== undefined && (
                        <div className="flex items-center justify-between py-3 border-b border-gray-100">
                          <span className="text-[12px] text-gray-600">累计销量</span>
                          <span className="text-[12px] font-bold text-gray-900">{product.totalSales} 件</span>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {activeTab === "supply" && (
                    <motion.div
                      key="supply"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      {/* 供货方式 */}
                      <div>
                        <h4 className="text-[12px] font-bold text-gray-900 mb-2">供货方式</h4>
                        <div className="flex flex-wrap gap-2">
                          {supplyMethods.map((method, idx) => (
                            <div
                              key={idx}
                              className="px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-[11px] font-bold text-blue-700"
                            >
                              {method}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 收单渠道 */}
                      {product.officialChannels && product.officialChannels.length > 0 && (
                        <div>
                          <h4 className="text-[12px] font-bold text-gray-900 mb-2">收单渠道</h4>
                          <div className="flex flex-wrap gap-2">
                            {product.officialChannels.map((channel, idx) => (
                              <div
                                key={idx}
                                className="px-3 py-1.5 bg-green-50 border border-green-200 rounded-full text-[11px] font-bold text-green-700"
                              >
                                {channel}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* CPS平台 */}
                      {product.cpsChannels && product.cpsChannels.length > 0 && (
                        <div>
                          <h4 className="text-[12px] font-bold text-gray-900 mb-2">CPS平台</h4>
                          <div className="flex flex-wrap gap-2">
                            {product.cpsChannels.map((cps, idx) => (
                              <div
                                key={idx}
                                className="px-3 py-1.5 bg-purple-50 border border-purple-200 rounded-full text-[11px] font-bold text-purple-700"
                              >
                                {cps}CPS
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 授权状态 */}
                      <div className={`p-3 rounded-lg border-2 ${
                        product.authStatus === "authorized"
                          ? "border-green-200 bg-green-50"
	                          : isApplying
	                          ? "border-amber-200 bg-amber-50"
	                          : "border-gray-200 bg-gray-50"
                      }`}>
                        <div className="flex items-center gap-2">
                          {product.authStatus === "authorized" ? (
                            <>
                              <CheckCircle2 className="w-5 h-5 text-green-600" />
                              <div>
                                <div className="text-[12px] font-bold text-green-700">已授权</div>
                                <div className="text-[10px] text-green-600">可直接销售</div>
                              </div>
                            </>
                          ) : (
	                            <>
	                              {isApplying ? (
	                                <Clock className="w-5 h-5 text-amber-600" />
	                              ) : (
	                                <AlertCircle className="w-5 h-5 text-gray-500" />
	                              )}
	                              <div>
	                                <div className={`text-[12px] font-bold ${isApplying ? "text-amber-700" : "text-gray-700"}`}>
	                                  {isApplying ? `${authProjectName} · 申请中` : "未授权"}
	                                </div>
	                                <div className={`text-[10px] ${isApplying ? "text-amber-600" : "text-gray-500"}`}>
	                                  {isApplying ? "预计24小时内完成审核，可随时查看进度" : `需申请「${authProjectName}」项目授权后经营`}
	                                </div>
	                              </div>
	                            </>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* 底部固定操作栏 */}
            <div className="border-t border-gray-200 p-4 bg-white shrink-0">
              <div className="flex gap-2">
	                {product.needsAuth && product.authStatus !== "authorized" ? (
	                  <button
	                    onClick={() => onAuthAction?.(product, isApplying ? "查看进度" : "申请授权")}
	                    className="flex-1 h-12 rounded-xl bg-black text-[#CCFF00] text-[13px] font-bold hover:bg-gray-800 transition-all active:scale-95 flex items-center justify-center gap-1"
	                  >
	                    {isApplying ? <Clock className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
	                    {isApplying ? "查看进度" : "申请授权"}
	                  </button>
	                ) : (
	                  <>
	                    <button
	                      onClick={() => {
	                        onAddToList?.(product.id);
	                        toast.success("已加入待上架");
	                      }}
	                      className="flex-1 h-12 rounded-xl border-2 border-black text-black text-[13px] font-bold hover:bg-gray-50 transition-all active:scale-95 flex items-center justify-center gap-1"
	                    >
	                      <Clock className="w-4 h-4" />
	                      待上架
	                    </button>
	                    <button
	                      onClick={() => {
	                        onAddToCart?.(product.id);
	                        toast.success("已加入进货车");
	                      }}
	                      className="flex-1 h-12 rounded-xl bg-blue-600 text-white text-[13px] font-bold hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-1"
	                    >
	                      <ShoppingCart className="w-4 h-4" />
	                      进货车
	                    </button>
	                    <button
	                      onClick={() => {
	                        toast.success("立即批发");
	                      }}
	                      className="flex-1 h-12 rounded-xl bg-black text-[#CCFF00] text-[13px] font-bold hover:bg-gray-800 transition-all active:scale-95 flex items-center justify-center gap-1"
	                    >
	                      <Zap className="w-4 h-4" />
	                      立即批发
	                    </button>
	                  </>
	                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
