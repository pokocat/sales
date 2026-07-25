import { memo } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Star, TrendingUp, Zap } from 'lucide-react';
import { LazyImage } from './LazyImage';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    image: string;
    price: number;
    originalPrice?: number;
    sales?: number;
    rating?: number;
    tags?: string[];
  };
  onClick?: () => void;
  index?: number;
}

/**
 * 优化的商品卡片组件
 * 使用memo避免不必要的重新渲染
 * 使用LazyImage实现图片懒加载
 */
export const OptimizedProductCard = memo(function OptimizedProductCard({
  product,
  onClick,
  index = 0
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      onClick={onClick}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
    >
      {/* 商品图片 - 使用懒加载 */}
      <div className="relative aspect-square">
        <LazyImage
          src={product.image}
          alt={product.name}
          className="w-full h-full"
        />
        
        {/* 标签 */}
        {product.tags && product.tags.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {product.tags.slice(0, 2).map((tag, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-red-500 text-white text-xs rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* 快捷操作 */}
        <button
          className="absolute bottom-2 right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            // 加入购物车逻辑
          }}
        >
          <ShoppingCart className="w-4 h-4 text-gray-700" />
        </button>
      </div>

      {/* 商品信息 */}
      <div className="p-3">
        {/* 商品名称 */}
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-2">
          {product.name}
        </h3>

        {/* 评分和销量 */}
        <div className="flex items-center gap-2 mb-2 text-xs text-gray-500">
          {product.rating && (
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
          )}
          {product.sales && (
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>{product.sales}人付款</span>
            </div>
          )}
        </div>

        {/* 价格 */}
        <div className="flex items-baseline gap-2">
          <span className="text-red-600 font-semibold">
            ¥{product.price.toFixed(2)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-gray-400 line-through">
              ¥{product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}, (prevProps, nextProps) => {
  // 自定义比较函数,只在关键属性变化时重新渲染
  return (
    prevProps.product.id === nextProps.product.id &&
    prevProps.product.price === nextProps.product.price &&
    prevProps.product.name === nextProps.product.name
  );
});

/**
 * 商品卡片骨架屏
 * 用于加载状态展示
 */
export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      {/* 图片骨架 */}
      <div className="aspect-square bg-gray-200 animate-pulse" />
      
      {/* 信息骨架 */}
      <div className="p-3 space-y-2">
        <div className="h-4 bg-gray-200 rounded animate-pulse" />
        <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
        <div className="flex gap-2 mt-2">
          <div className="h-6 bg-gray-200 rounded w-20 animate-pulse" />
          <div className="h-6 bg-gray-200 rounded w-16 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

/**
 * 商品列表容器
 * 使用网格布局展示商品
 */
interface ProductGridProps {
  products: ProductCardProps['product'][];
  onProductClick?: (product: ProductCardProps['product']) => void;
  columns?: 2 | 3 | 4;
  loading?: boolean;
  loadingCount?: number;
}

export function ProductGrid({
  products,
  onProductClick,
  columns = 2,
  loading = false,
  loadingCount = 6
}: ProductGridProps) {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4'
  }[columns];

  if (loading) {
    return (
      <div className={`grid ${gridCols} gap-3 p-4`}>
        {Array.from({ length: loadingCount }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className={`grid ${gridCols} gap-3 p-4`}>
      {products.map((product, index) => (
        <OptimizedProductCard
          key={product.id}
          product={product}
          onClick={() => onProductClick?.(product)}
          index={index}
        />
      ))}
    </div>
  );
}
