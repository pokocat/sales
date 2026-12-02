import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Grid, List, SlidersHorizontal } from 'lucide-react';
import { VirtualGrid } from './VirtualList';
import { OptimizedProductCard, ProductGrid } from './OptimizedProductCard';
import { useDebounce, usePerformanceMonitor } from '@/hooks/usePerformance';
import { usePagination, ErrorBoundary } from './PerformanceOptimizer';

/**
 * 优化后的商品列表示例页面
 * 展示所有性能优化最佳实践
 */

interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  sales?: number;
  rating?: number;
  tags?: string[];
  category?: string;
  type?: string;
}

interface OptimizedProductListProps {
  onBack?: () => void;
  onProductClick?: (product: Product) => void;
}

export default function OptimizedProductListExample({
  onBack,
  onProductClick
}: OptimizedProductListProps) {
  // 性能监控
  usePerformanceMonitor('OptimizedProductList');

  // 状态管理
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // 防抖搜索
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Mock 商品数据 (实际项目中从API获取)
  const allProducts: Product[] = useMemo(() => {
    return Array.from({ length: 500 }, (_, i) => ({
      id: `P${String(i + 1).padStart(3, '0')}`,
      name: `智能温控保温杯 Pro Max ${i + 1}`,
      image: `https://images.unsplash.com/photo-${1500000000000 + i}?w=400&h=400&fit=crop`,
      price: 89 + Math.random() * 100,
      originalPrice: 199 + Math.random() * 100,
      sales: Math.floor(Math.random() * 1000),
      rating: 4 + Math.random(),
      tags: i % 3 === 0 ? ['热销', '新品'] : i % 2 === 0 ? ['特价'] : [],
      category: ['electronics', 'health', 'beauty', 'home'][i % 4],
      type: 'normal'
    }));
  }, []);

  // 筛选和搜索
  const filteredProducts = useMemo(() => {
    let result = allProducts;

    // 搜索过滤
    if (debouncedSearch) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    // 分类过滤
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    return result;
  }, [allProducts, debouncedSearch, selectedCategory]);

  // 分页 (用于常规列表模式)
  const {
    currentItems,
    currentPage,
    totalPages,
    hasMore,
    loadMore
  } = usePagination(filteredProducts, 20);

  // 分类列表
  const categories = [
    { id: 'all', name: '全部', count: allProducts.length },
    { id: 'electronics', name: '数码', count: allProducts.filter(p => p.category === 'electronics').length },
    { id: 'health', name: '健康', count: allProducts.filter(p => p.category === 'health').length },
    { id: 'beauty', name: '美妆', count: allProducts.filter(p => p.category === 'beauty').length },
    { id: 'home', name: '家居', count: allProducts.filter(p => p.category === 'home').length },
  ];

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        {/* 顶部导航栏 */}
        <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
          <div className="px-4 py-3">
            {/* 搜索栏 */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索商品..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-10 py-2 bg-gray-50 rounded-lg text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <SlidersHorizontal className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>

            {/* 工具栏 */}
            <div className="flex items-center justify-between mt-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-1 ${
                    showFilters ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  筛选
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${
                    viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${
                    viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 分类筛选 */}
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-gray-200"
            >
              <div className="px-4 py-3">
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {cat.name} ({cat.count})
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* 结果统计 */}
        <div className="px-4 py-3 bg-white border-b border-gray-100">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>共 {filteredProducts.length} 件商品</span>
            {debouncedSearch && (
              <span className="text-blue-600">
                搜索 "{debouncedSearch}"
              </span>
            )}
          </div>
        </div>

        {/* 商品列表 - 使用虚拟滚动优化 */}
        {viewMode === 'grid' && filteredProducts.length > 100 ? (
          // 超过100个商品使用虚拟滚动
          <VirtualGrid
            items={filteredProducts}
            itemWidth={160}
            itemHeight={260}
            columns={2}
            containerHeight={window.innerHeight - 200}
            gap={12}
            overscan={4}
            className="px-4 pt-4"
            renderItem={(product, index) => (
              <OptimizedProductCard
                product={product}
                onClick={() => onProductClick?.(product)}
                index={index}
              />
            )}
          />
        ) : (
          // 少于100个商品使用普通渲染
          <ProductGrid
            products={filteredProducts}
            onProductClick={onProductClick}
            columns={viewMode === 'grid' ? 2 : 1}
            loading={isLoading}
          />
        )}

        {/* 空状态 */}
        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search className="w-16 h-16 text-gray-400" />
            </div>
            <p className="text-gray-500 text-sm">没有找到相关商品</p>
            {debouncedSearch && (
              <button
                onClick={() => setSearchTerm('')}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm"
              >
                清除搜索
              </button>
            )}
          </div>
        )}

        {/* 性能指标显示 (开发环境) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="fixed bottom-4 right-4 bg-black/80 text-white text-xs px-3 py-2 rounded-lg">
            <div>商品总数: {allProducts.length}</div>
            <div>筛选后: {filteredProducts.length}</div>
            <div>当前显示: {viewMode === 'grid' ? '网格' : '列表'}</div>
            <div>虚拟滚动: {filteredProducts.length > 100 ? '✅' : '❌'}</div>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}

// 导出组件
export { OptimizedProductListExample };
