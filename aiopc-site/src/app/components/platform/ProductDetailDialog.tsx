import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Package,
  TrendingUp,
  Users,
  ShoppingCart,
  BarChart3,
  Tag,
  Clock,
  Truck,
  MapPin,
  Star,
  Award,
  Zap,
  Target,
  DollarSign,
  Building2,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Eye,
  Share2,
  Calendar,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  ChevronDown,
  ChevronUp,
  ImageIcon,
  PlayCircle,
  FileText,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState } from "react";

interface TierPrice {
  minQty: number;
  maxQty: number | null;
  price: number;
}

interface ComboProduct {
  id: string;
  name: string;
  quantity: number;
}

interface SupplierInfo {
  id: string;
  name: string;
  supplierProductCode: string;
  supplyMethods: string[];
  stockAvailable: number;
  preorderStock: number;
  shippingSpeed: string;
  preorderDelivery: string;
  costPrice: number;
  supplyPrice: number;
  source: "platform" | "supplier" | "self";
}

interface ProductScoreDetails {
  basicInfo: number;
  mainImages: number;
  detailImages: number;
  momentsMaterial: number;
  communityMaterial: number;
  pricingStrategy: number;
  productVideo: number;
  skuInfo: number;
}

interface Product {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  marketPrice: number;
  costPrice: number;
  images: number;
  addedDate: string;
  aiScore: number;
  completeness: number;
  productType: string;
  productMode:
    | "cross-border"
    | "cps"
    | "knowledge"
    | "medicine"
    | "normal"
    | "local-life"
    | "business-service";
  tags: string[];
  image?: string;
  isCombo?: boolean;
  comboProducts?: ComboProduct[];
  tierPrices?: TierPrice[];
  scoreDetails: ProductScoreDetails;
  expectedSales: number;
  profitMargin: number;
  difficulty: "easy" | "medium" | "hard";
  marketTrend: "up" | "stable" | "down";
  competition: "low" | "medium" | "high";
  source: "platform" | "supplier" | "self";
  totalSales: number;
  monthlySales: number;
  shareCount: number;
  conversionRate: number;
  suppliers?: SupplierInfo[];
  stockAvailable?: number;
  preorderStock?: number;
  shippingSpeed?: string;
  preorderDelivery?: string;
}

interface ProductDetailDialogProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onShelf?: (productId: string) => void;
  onOffShelf?: (productId: string) => void;
}

export function ProductDetailDialog({
  product,
  isOpen,
  onClose,
  onShelf,
  onOffShelf,
}: ProductDetailDialogProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "score" | "suppliers" | "sales"
  >("overview");
  const [selectedSupplier, setSelectedSupplier] = useState<string | null>(null);
  const [isShelfed, setIsShelfed] = useState(false);

  // All hooks must be called before any early returns
  const getProductModeLabel = (mode: string) => {
    const modeMap: { [key: string]: { label: string; color: string } } = {
      "cross-border": { label: "跨境商品", color: "blue" },
      cps: { label: "CPS分销", color: "purple" },
      knowledge: { label: "知识付费", color: "indigo" },
      medicine: { label: "医药商品", color: "red" },
      normal: { label: "普通商品", color: "gray" },
      "local-life": { label: "本地生活", color: "green" },
      "business-service": { label: "企业服务", color: "orange" },
    };
    return modeMap[mode] || { label: mode, color: "gray" };
  };

  const getDifficultyLabel = (difficulty: string) => {
    const difficultyMap: { [key: string]: { label: string; color: string } } = {
      easy: { label: "简单", color: "green" },
      medium: { label: "中等", color: "yellow" },
      hard: { label: "困难", color: "red" },
    };
    return difficultyMap[difficulty] || { label: difficulty, color: "gray" };
  };

  const getCompetitionLabel = (competition: string) => {
    const competitionMap: { [key: string]: { label: string; color: string } } =
      {
        low: { label: "低竞争", color: "green" },
        medium: { label: "中等竞争", color: "yellow" },
        high: { label: "高竞争", color: "red" },
      };
    return competitionMap[competition] || { label: competition, color: "gray" };
  };

  const getSourceLabel = (source: string) => {
    const sourceMap: { [key: string]: { label: string; color: string } } = {
      platform: { label: "供应链平台", color: "blue" },
      supplier: { label: "供应商供货", color: "purple" },
      self: { label: "自营上架", color: "green" },
    };
    return sourceMap[source] || { label: source, color: "gray" };
  };

  const handleShelf = () => {
    if (!product) return;
    if (isShelfed) {
      onOffShelf?.(product.id);
      setIsShelfed(false);
    } else {
      onShelf?.(product.id);
      setIsShelfed(true);
    }
  };

  // Early return after all hooks have been called
  if (!product) {
    return null;
  }

  const modeInfo = getProductModeLabel(product.productMode);
  const difficultyInfo = getDifficultyLabel(product.difficulty);
  const competitionInfo = getCompetitionLabel(product.competition);
  const sourceInfo = getSourceLabel(product.source);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 背景遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* 弹窗主体 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 头部 */}
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-purple-50 to-blue-50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-gray-900">
                      {product.name}
                    </h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`px-2 py-0.5 bg-${modeInfo.color}-100 text-${modeInfo.color}-700 rounded text-xs`}
                      >
                        {modeInfo.label}
                      </span>
                      <span
                        className={`px-2 py-0.5 bg-${sourceInfo.color}-100 text-${sourceInfo.color}-700 rounded text-xs`}
                      >
                        {sourceInfo.label}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* 标签页导航 */}
              <div className="px-6 border-b border-gray-200 flex gap-1 bg-gray-50">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === "overview"
                      ? "border-purple-600 text-purple-600"
                      : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    商品概览
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab("score")}
                  className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === "score"
                      ? "border-purple-600 text-purple-600"
                      : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    评分详情
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab("suppliers")}
                  className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === "suppliers"
                      ? "border-purple-600 text-purple-600"
                      : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    供应商对比
                    {product.suppliers && (
                      <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded text-xs">
                        {product.suppliers.length}
                      </span>
                    )}
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab("sales")}
                  className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === "sales"
                      ? "border-purple-600 text-purple-600"
                      : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    销售数据
                  </div>
                </button>
              </div>

              {/* 内容区域 */}
              <div className="flex-1 overflow-y-auto p-6">
                {/* 商品概览 */}
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    {/* 商品图片和基本信息 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* 左侧：图片 */}
                      <div className="space-y-4">
                        <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                          {product.image ? (
                            <ImageWithFallback
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ImageIcon className="w-20 h-20 text-gray-300" />
                            </div>
                          )}
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {[...Array(Math.min(product.images, 4))].map(
                            (_, i) => (
                              <div
                                key={i}
                                className="aspect-square rounded-lg overflow-hidden bg-gray-100 border border-gray-200"
                              >
                                {product.image ? (
                                  <ImageWithFallback
                                    src={product.image}
                                    alt={`${product.name} ${i + 1}`}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center">
                                    <ImageIcon className="w-6 h-6 text-gray-300" />
                                  </div>
                                )}
                              </div>
                            ),
                          )}
                        </div>
                      </div>

                      {/* 右侧：基本信息 */}
                      <div className="space-y-4">
                        {/* 价格信息 */}
                        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200">
                          <div className="flex items-baseline gap-2 mb-3">
                            <div className="text-3xl font-bold text-purple-600">
                              ¥{product.price}
                            </div>
                            <div className="text-gray-400 line-through">
                              ¥{product.marketPrice}
                            </div>
                            <div className="ml-auto px-2 py-1 bg-red-100 text-red-700 rounded text-sm font-medium">
                              {Math.round(
                                ((product.marketPrice - product.price) /
                                  product.marketPrice) *
                                  100,
                              )}
                              % OFF
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-white/80 rounded-lg p-3">
                              <div className="text-xs text-gray-500 mb-1">
                                成本价
                              </div>
                              <div className="font-semibold text-gray-900">
                                ¥{product.costPrice}
                              </div>
                            </div>
                            <div className="bg-white/80 rounded-lg p-3">
                              <div className="text-xs text-gray-500 mb-1">
                                利润率
                              </div>
                              <div className="font-semibold text-green-600">
                                {product.profitMargin.toFixed(1)}%
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* AI评分和完整度 */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-200">
                            <div className="flex items-center gap-2 mb-2">
                              <Sparkles className="w-4 h-4 text-yellow-600" />
                              <span className="text-sm text-gray-600">
                                AI评分
                              </span>
                            </div>
                            <div className="text-2xl font-bold text-yellow-600">
                              {product.aiScore}
                              <span className="text-sm text-gray-500">/100</span>
                            </div>
                          </div>
                          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-gray-600">
                                完整度
                              </span>
                            </div>
                            <div className="text-2xl font-bold text-green-600">
                              {product.completeness}
                              <span className="text-sm text-gray-500">%</span>
                            </div>
                          </div>
                        </div>

                        {/* 商品标签 */}
                        <div>
                          <div className="text-sm font-medium text-gray-700 mb-2">
                            商品标签
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {product.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* 市场分析 */}
                        <div className="grid grid-cols-3 gap-3">
                          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                            <div className="flex items-center gap-2 mb-1">
                              <Target className="w-4 h-4 text-gray-600" />
                              <span className="text-xs text-gray-500">
                                难度
                              </span>
                            </div>
                            <div
                              className={`text-sm font-semibold text-${difficultyInfo.color}-600`}
                            >
                              {difficultyInfo.label}
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                            <div className="flex items-center gap-2 mb-1">
                              <TrendingUp className="w-4 h-4 text-gray-600" />
                              <span className="text-xs text-gray-500">
                                趋势
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              {product.marketTrend === "up" && (
                                <ArrowUpRight className="w-4 h-4 text-green-600" />
                              )}
                              {product.marketTrend === "down" && (
                                <ArrowDownRight className="w-4 h-4 text-red-600" />
                              )}
                              {product.marketTrend === "stable" && (
                                <Minus className="w-4 h-4 text-gray-600" />
                              )}
                              <span
                                className={`text-sm font-semibold ${
                                  product.marketTrend === "up"
                                    ? "text-green-600"
                                    : product.marketTrend === "down"
                                      ? "text-red-600"
                                      : "text-gray-600"
                                }`}
                              >
                                {product.marketTrend === "up"
                                  ? "上升"
                                  : product.marketTrend === "down"
                                    ? "下降"
                                    : "稳定"}
                              </span>
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                            <div className="flex items-center gap-2 mb-1">
                              <Users className="w-4 h-4 text-gray-600" />
                              <span className="text-xs text-gray-500">
                                竞争
                              </span>
                            </div>
                            <div
                              className={`text-sm font-semibold text-${competitionInfo.color}-600`}
                            >
                              {competitionInfo.label}
                            </div>
                          </div>
                        </div>

                        {/* 库存信息 */}
                        {product.stockAvailable !== undefined && (
                          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                            <div className="flex items-center gap-2 mb-3">
                              <Truck className="w-4 h-4 text-blue-600" />
                              <span className="text-sm font-medium text-gray-900">
                                库存与物流
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <div className="text-xs text-gray-500 mb-1">
                                  现货库存
                                </div>
                                <div className="font-semibold text-gray-900">
                                  {product.stockAvailable} 件
                                </div>
                              </div>
                              <div>
                                <div className="text-xs text-gray-500 mb-1">
                                  发货时效
                                </div>
                                <div className="font-semibold text-gray-900">
                                  {product.shippingSpeed || "24h发"}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 阶梯价格 */}
                    {product.tierPrices && product.tierPrices.length > 0 && (
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Layers className="w-5 h-5 text-purple-600" />
                          阶梯价格
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                          {product.tierPrices.map((tier, index) => (
                            <div
                              key={index}
                              className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200"
                            >
                              <div className="text-xs text-gray-600 mb-1">
                                {tier.minQty}-
                                {tier.maxQty === null ? "∞" : tier.maxQty} 件
                              </div>
                              <div className="text-xl font-bold text-purple-600">
                                ¥{tier.price}
                              </div>
                              <div className="text-xs text-gray-500 mt-1">
                                单价
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 组合商品 */}
                    {product.isCombo && product.comboProducts && (
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Package className="w-5 h-5 text-purple-600" />
                          组合商品
                        </h3>
                        <div className="space-y-2">
                          {product.comboProducts.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                            >
                              <span className="text-sm text-gray-900">
                                {item.name}
                              </span>
                              <span className="text-sm text-gray-500">
                                x {item.quantity}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 评分详情 */}
                {activeTab === "score" && (
                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">
                            综合评分
                          </h3>
                          <p className="text-sm text-gray-600">
                            基于AI智能分析的综合评分
                          </p>
                        </div>
                        <div className="text-5xl font-bold text-yellow-600">
                          {product.aiScore}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {Object.entries(product.scoreDetails).map(
                        ([key, value]) => {
                          const scoreLabels: {
                            [key: string]: { label: string; icon: any };
                          } = {
                            basicInfo: {
                              label: "基础信息",
                              icon: FileText,
                            },
                            mainImages: { label: "主图质量", icon: ImageIcon },
                            detailImages: {
                              label: "详情图",
                              icon: ImageIcon,
                            },
                            momentsMaterial: {
                              label: "朋友圈素材",
                              icon: Share2,
                            },
                            communityMaterial: {
                              label: "社群素材",
                              icon: Users,
                            },
                            pricingStrategy: {
                              label: "定价策略",
                              icon: DollarSign,
                            },
                            productVideo: {
                              label: "商品视频",
                              icon: PlayCircle,
                            },
                            skuInfo: { label: "SKU信息", icon: Package },
                          };

                          const info = scoreLabels[key] || {
                            label: key,
                            icon: Star,
                          };
                          const Icon = info.icon;

                          return (
                            <div
                              key={key}
                              className="bg-white rounded-lg p-4 border border-gray-200"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <Icon className="w-4 h-4 text-gray-600" />
                                  <span className="text-sm font-medium text-gray-900">
                                    {info.label}
                                  </span>
                                </div>
                                <span className="text-lg font-bold text-purple-600">
                                  {value}
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all"
                                  style={{ width: `${value}%` }}
                                />
                              </div>
                            </div>
                          );
                        },
                      )}
                    </div>

                    {/* 优化建议 */}
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 mb-2">
                            AI优化建议
                          </h4>
                          <ul className="space-y-1 text-sm text-gray-700">
                            {product.scoreDetails.mainImages < 90 && (
                              <li>• 建议优化主图质量，提升视觉吸引力</li>
                            )}
                            {product.scoreDetails.productVideo < 90 && (
                              <li>• 添加商品视频可以显著提升转化率</li>
                            )}
                            {product.scoreDetails.momentsMaterial < 90 && (
                              <li>• 补充朋友圈素材，方便分销推广</li>
                            )}
                            {product.scoreDetails.pricingStrategy < 90 && (
                              <li>• 优化定价策略，提升竞争力</li>
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 供应商对比 */}
                {activeTab === "suppliers" && (
                  <div className="space-y-4">
                    {product.suppliers && product.suppliers.length > 0 ? (
                      <>
                        <div className="bg-purple-50 rounded-xl p-4 border border-purple-200 mb-6">
                          <div className="flex items-start gap-3">
                            <Building2 className="w-5 h-5 text-purple-600 mt-0.5" />
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900 mb-1">
                                多供应商对比
                              </h4>
                              <p className="text-sm text-gray-600">
                                该货号有 {product.suppliers.length}{" "}
                                个供应商可供选择，您��以对比价格、库存和服务
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          {product.suppliers.map((supplier) => (
                            <div
                              key={supplier.id}
                              className={`bg-white rounded-xl p-5 border-2 transition-all cursor-pointer ${
                                selectedSupplier === supplier.id
                                  ? "border-purple-500 shadow-lg"
                                  : "border-gray-200 hover:border-purple-300"
                              }`}
                              onClick={() => setSelectedSupplier(supplier.id)}
                            >
                              <div className="flex items-start justify-between mb-4">
                                <div className="flex items-start gap-3">
                                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                                    <Building2 className="w-5 h-5 text-white" />
                                  </div>
                                  <div>
                                    <h4 className="font-semibold text-gray-900 mb-1">
                                      {supplier.name}
                                    </h4>
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs text-gray-500">
                                        供应商品编号:
                                      </span>
                                      <span className="text-xs font-mono text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                                        {supplier.supplierProductCode}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                {selectedSupplier === supplier.id && (
                                  <CheckCircle className="w-6 h-6 text-purple-600" />
                                )}
                              </div>

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                                <div className="bg-red-50 rounded-lg p-3 border border-red-200">
                                  <div className="text-xs text-gray-500 mb-1">
                                    结算价
                                  </div>
                                  <div className="text-lg font-bold text-red-600">
                                    ¥{supplier.costPrice}
                                  </div>
                                </div>
                                <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
                                  <div className="text-xs text-gray-500 mb-1">
                                    供货价
                                  </div>
                                  <div className="text-lg font-bold text-orange-600">
                                    ¥{supplier.supplyPrice}
                                  </div>
                                </div>
                                <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                                  <div className="text-xs text-gray-500 mb-1">
                                    现货库存
                                  </div>
                                  <div className="text-lg font-bold text-green-600">
                                    {supplier.stockAvailable}
                                  </div>
                                </div>
                                <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                                  <div className="text-xs text-gray-500 mb-1">
                                    发货时效
                                  </div>
                                  <div className="text-sm font-semibold text-blue-600">
                                    {supplier.shippingSpeed}
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-2">
                                {supplier.supplyMethods.map((method) => (
                                  <span
                                    key={method}
                                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium"
                                  >
                                    {method}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-12">
                        <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">暂无供应商信息</p>
                      </div>
                    )}
                  </div>
                )}

                {/* 销售数据 */}
                {activeTab === "sales" && (
                  <div className="space-y-6">
                    {/* 核心销售指标 */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-200">
                        <div className="flex items-center gap-2 mb-2">
                          <ShoppingCart className="w-5 h-5 text-blue-600" />
                          <span className="text-sm text-gray-600">
                            累计销量
                          </span>
                        </div>
                        <div className="text-2xl font-bold text-blue-600">
                          {product.totalSales.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          全网总销量
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                          <span className="text-sm text-gray-600">月销量</span>
                        </div>
                        <div className="text-2xl font-bold text-green-600">
                          {product.monthlySales.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          最近30天
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-5 h-5 text-purple-600" />
                          <span className="text-sm text-gray-600">
                            分享人数
                          </span>
                        </div>
                        <div className="text-2xl font-bold text-purple-600">
                          {product.shareCount.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          参与分销
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-5 border border-yellow-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="w-5 h-5 text-yellow-600" />
                          <span className="text-sm text-gray-600">成交率</span>
                        </div>
                        <div className="text-2xl font-bold text-yellow-600">
                          {product.conversionRate}%
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          平均转化率
                        </div>
                      </div>
                    </div>

                    {/* 预期销售 */}
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-200">
                      <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-5 h-5 text-indigo-600" />
                        <h3 className="font-semibold text-gray-900">
                          预期销售
                        </h3>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <div className="text-xs text-gray-500 mb-1">
                            预期月销量
                          </div>
                          <div className="text-2xl font-bold text-indigo-600">
                            {product.expectedSales.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">
                            预期收入
                          </div>
                          <div className="text-2xl font-bold text-indigo-600">
                            ¥
                            {(
                              product.expectedSales * product.price
                            ).toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">
                            预期利润
                          </div>
                          <div className="text-2xl font-bold text-green-600">
                            ¥
                            {(
                              product.expectedSales *
                              (product.price - product.costPrice)
                            ).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 市场分析 */}
                    <div className="bg-white rounded-xl p-5 border border-gray-200">
                      <h3 className="font-semibold text-gray-900 mb-4">
                        市场分析
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600">
                              市场趋势
                            </span>
                            <div className="flex items-center gap-1">
                              {product.marketTrend === "up" && (
                                <>
                                  <ArrowUpRight className="w-4 h-4 text-green-600" />
                                  <span className="text-sm font-semibold text-green-600">
                                    上升趋势
                                  </span>
                                </>
                              )}
                              {product.marketTrend === "down" && (
                                <>
                                  <ArrowDownRight className="w-4 h-4 text-red-600" />
                                  <span className="text-sm font-semibold text-red-600">
                                    下降趋势
                                  </span>
                                </>
                              )}
                              {product.marketTrend === "stable" && (
                                <>
                                  <Minus className="w-4 h-4 text-gray-600" />
                                  <span className="text-sm font-semibold text-gray-600">
                                    稳定
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600">
                              竞争程度
                            </span>
                            <span
                              className={`text-sm font-semibold text-${competitionInfo.color}-600`}
                            >
                              {competitionInfo.label}
                            </span>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600">
                              运营难度
                            </span>
                            <span
                              className={`text-sm font-semibold text-${difficultyInfo.color}-600`}
                            >
                              {difficultyInfo.label}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* AI分析建议 */}
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-purple-600 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 mb-2">
                            AI营销建议
                          </h4>
                          <ul className="space-y-1 text-sm text-gray-700">
                            <li>
                              •
                              该商品当前月销量表现良好，建议加大推广力度以扩大市场份额
                            </li>
                            <li>
                              •
                              成交率为{product.conversionRate}%
                              ，可通过优化商品详情页和营销素材进一步提升
                            </li>
                            <li>
                              • 已有{product.shareCount}
                              人参与分销，建议提供更多分销激励和培训支持
                            </li>
                            {product.marketTrend === "up" && (
                              <li>• 市场需求上升，建议适当提高备货量</li>
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 底部操作栏 */}
              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    分享
                  </button>
                  <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    导出数据
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                  >
                    关闭
                  </button>
                  <button
                    onClick={handleShelf}
                    className={`px-6 py-2 rounded-lg transition-all text-sm font-medium ${
                      isShelfed
                        ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                        : "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg"
                    }`}
                  >
                    {isShelfed ? "下架商品" : "上架到店铺"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}