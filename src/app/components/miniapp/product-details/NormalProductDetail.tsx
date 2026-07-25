// 普通商品详情页
import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Share2, Heart, Star, Package, 
  Truck, MapPin, Clock, Shield, Award, ChevronRight 
} from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { 
  SupplyMethodSelector, 
  BulkPriceSteps, 
  ProfitCalculator, 
  QuantitySelector,
  type SupplyMethodPricing,
  type SupplyMethod
} from './index';

export interface NormalProductData {
  id: string;
  name: string;
  subtitle: string;
  images: string[];
  category: string;
  productType: 'normal';
  pricing: SupplyMethodPricing;
  rating: number;
  reviews: number;
  stock: {
    available: number;
    lowStockAlert: number;
    isInStock: boolean;
  };
  typeSpecificData: {
    type: 'normal';
    specifications: {
      material: string;
      capacity?: string;
      size: string;
      weight: string;
      colors: string[];
      [key: string]: any;
    };
    logistics: {
      origin: string;
      shippingFee: string;
      estimatedDelivery: string;
    };
  };
}

interface NormalProductDetailProps {
  productData: NormalProductData;
  onBack: () => void;
}

export function NormalProductDetail({ productData, onBack }: NormalProductDetailProps) {
  const [selectedMethod, setSelectedMethod] = useState<SupplyMethod>('bulk');
  const [quantity, setQuantity] = useState(productData.pricing.bulkPurchase.minQuantity);
  const [showPriceSteps, setShowPriceSteps] = useState(false);
  const [activeTab, setActiveTab] = useState<'detail' | 'specs' | 'reviews'>('detail');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  const { specifications, logistics } = productData.typeSpecificData;

  // 处理添加到购物车
  const handleAddToCart = () => {
    toast.success('已加入进货单', {
      description: `${productData.name} x ${quantity}件`,
    });
  };

  // 处理立即采购
  const handleBuyNow = () => {
    if (selectedMethod === 'cps') {
      toast.success('推广链接生成中...', {
        description: '即将跳转到推广链接生成页面',
      });
    } else {
      toast.success('正在跳转到结算页面...');
    }
  };

  // 处理分享
  const handleShare = () => {
    toast.success('分享链接已复制');
  };

  // 处理收藏
  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    toast.success(isFavorited ? '已取消收藏' : '已加入收藏');
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* 顶部导航 */}
      <div className="sticky top-0 bg-white border-b border-[#F0F0F0] px-4 py-3 flex items-center justify-between z-50">
        <button
          onClick={onBack}
          className="p-2 hover:bg-[#F5F5F5] rounded-full transition-colors -ml-2"
        >
          <ArrowLeft className="w-5 h-5 text-[#1A1A1A]" />
        </button>
        <span className="text-base font-medium text-[#1A1A1A]">商品详情</span>
        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2 hover:bg-[#F5F5F5] rounded-full transition-colors"
          >
            <Share2 className="w-5 h-5 text-[#666666]" />
          </button>
          <button
            onClick={handleFavorite}
            className="p-2 hover:bg-[#F5F5F5] rounded-full transition-colors"
          >
            <Heart 
              className={`w-5 h-5 ${isFavorited ? 'fill-[#FF4D4F] text-[#FF4D4F]' : 'text-[#666666]'}`} 
            />
          </button>
        </div>
      </div>

      {/* 商品轮播图 */}
      <div className="relative bg-white">
        <div className="aspect-square overflow-hidden">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <ImageWithFallback
              src={productData.images[currentImageIndex]}
              alt={productData.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
        {/* 图片指示器 */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {productData.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentImageIndex
                  ? 'bg-white w-6'
                  : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 商品基本信息 */}
      <div className="bg-white p-4 mb-2">
        <h1 className="text-xl font-bold text-[#1A1A1A] mb-2">
          {productData.name}
        </h1>
        <p className="text-sm text-[#666666] mb-3">
          {productData.subtitle}
        </p>
        
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-block bg-[#F5F5F5] text-[#666666] px-3 py-1 rounded text-sm">
            {productData.category}
          </span>
          <span className="inline-block bg-[#E6F7FF] text-[#1890FF] px-3 py-1 rounded text-sm">
            📦 普通商品
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= Math.floor(productData.rating)
                    ? 'fill-[#FAAD14] text-[#FAAD14]'
                    : 'text-[#D9D9D9]'
                }`}
              />
            ))}
            <span className="text-sm font-medium text-[#1A1A1A] ml-1">
              {productData.rating}
            </span>
          </div>
          <span className="text-sm text-[#666666]">
            {(productData.reviews / 10000).toFixed(1)}万评价
          </span>
          {productData.stock.isInStock && (
            <span className="text-sm text-[#52C41A]">
              有货
            </span>
          )}
        </div>
      </div>

      {/* 供货方式选择器（智能吸顶） */}
      <SupplyMethodSelector
        pricing={productData.pricing}
        selectedMethod={selectedMethod}
        onMethodChange={setSelectedMethod}
        quantity={quantity}
        onShowPriceSteps={() => setShowPriceSteps(true)}
      />

      {/* 商品信息卡片 */}
      <div className="bg-white p-4 mb-2">
        <div className="flex items-center gap-2 mb-3">
          <Package className="w-5 h-5 text-[#1890FF]" />
          <h3 className="text-base font-semibold text-[#1A1A1A]">商品信息</h3>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between py-2 border-b border-[#F0F0F0]">
            <span className="text-sm text-[#666666]">材质</span>
            <span className="text-sm font-medium text-[#1A1A1A]">{specifications.material}</span>
          </div>
          {specifications.capacity && (
            <div className="flex items-center justify-between py-2 border-b border-[#F0F0F0]">
              <span className="text-sm text-[#666666]">容量</span>
              <span className="text-sm font-medium text-[#1A1A1A]">{specifications.capacity}</span>
            </div>
          )}
          <div className="flex items-center justify-between py-2 border-b border-[#F0F0F0]">
            <span className="text-sm text-[#666666]">颜色</span>
            <span className="text-sm font-medium text-[#1A1A1A]">
              {specifications.colors.join(' / ')}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-[#F0F0F0]">
            <span className="text-sm text-[#666666]">尺寸</span>
            <span className="text-sm font-medium text-[#1A1A1A]">{specifications.size}</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-[#666666]">重量</span>
            <span className="text-sm font-medium text-[#1A1A1A]">{specifications.weight}</span>
          </div>
        </div>
      </div>

      {/* 物流信息 */}
      <div className="bg-white p-4 mb-2">
        <div className="flex items-center gap-2 mb-3">
          <Truck className="w-5 h-5 text-[#1890FF]" />
          <h3 className="text-base font-semibold text-[#1A1A1A]">物流信息</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#666666] mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <div className="text-sm text-[#666666] mb-1">发货地</div>
              <div className="text-sm font-medium text-[#1A1A1A]">{logistics.origin}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Package className="w-4 h-4 text-[#666666] mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <div className="text-sm text-[#666666] mb-1">运费</div>
              <div className="text-sm font-medium text-[#1A1A1A]">{logistics.shippingFee}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#666666] mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <div className="text-sm text-[#666666] mb-1">预计到货</div>
              <div className="text-sm font-medium text-[#1A1A1A]">{logistics.estimatedDelivery}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 利润计算器（按需展开） */}
      <div className="mb-2">
        <ProfitCalculator
          pricing={productData.pricing}
          selectedMethod={selectedMethod}
          quantity={quantity}
          onQuantityChange={setQuantity}
        />
      </div>

      {/* Tab切换 */}
      <div className="bg-white mb-2">
        <div className="flex items-center border-b border-[#F0F0F0]">
          {[
            { key: 'detail', label: '商品详情' },
            { key: 'specs', label: '规格参数' },
            { key: 'reviews', label: '评价' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
                activeTab === tab.key
                  ? 'text-[#1890FF]'
                  : 'text-[#666666]'
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1890FF]"
                />
              )}
            </button>
          ))}
        </div>

        <div className="p-4 min-h-[300px]">
          {activeTab === 'detail' && (
            <div className="space-y-4">
              <p className="text-sm text-[#666666] leading-relaxed">
                这是一款高品质的智能温控保温杯，采用316不锈钢材质，24小时长效保温，
                配备智能显温功能，让您随时掌握水温。适合日常办公、运动健身、户外旅行等多种场景。
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#1A1A1A]">产品特点：</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-[#666666]">
                  <li>316不锈钢内胆，健康安全</li>
                  <li>真空双层保温，24小时长效保温</li>
                  <li>智能显温，实时温度显示</li>
                  <li>防漏设计，随身携带更安心</li>
                  <li>多色可选，时尚美观</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="space-y-2">
              {Object.entries(specifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-2 border-b border-[#F0F0F0]">
                  <span className="text-sm text-[#666666] capitalize">{key}</span>
                  <span className="text-sm font-medium text-[#1A1A1A]">
                    {Array.isArray(value) ? value.join(', ') : value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="text-center py-8 text-[#999999]">
              <Star className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p className="text-sm">暂无评价</p>
            </div>
          )}
        </div>
      </div>

      {/* 底部占位（为固定底部按钮留空间） */}
      <div className="h-40" />

      {/* 数量选择器和操作按钮（固定底部） */}
      <div className="fixed bottom-0 left-0 right-0 bg-white z-40">
        <QuantitySelector
          pricing={productData.pricing}
          selectedMethod={selectedMethod}
          quantity={quantity}
          onQuantityChange={setQuantity}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      </div>

      {/* 批发阶梯价格弹窗 */}
      {showPriceSteps && productData.pricing.bulkPurchase.priceSteps && (
        <BulkPriceSteps
          priceSteps={productData.pricing.bulkPurchase.priceSteps}
          currentQuantity={quantity}
          onClose={() => setShowPriceSteps(false)}
        />
      )}
    </div>
  );
}
