import { memo, useMemo, useCallback, ReactNode } from 'react';

/**
 * 性能优化工具集
 */

/**
 * 高阶组件:为组件添加性能监控
 */
export function withPerformanceMonitor<P extends object>(
  Component: React.ComponentType<P>,
  componentName: string
) {
  return memo(function PerformanceMonitoredComponent(props: P) {
    const renderStart = performance.now();

    const result = <Component {...props} />;

    if (process.env.NODE_ENV === 'development') {
      const renderEnd = performance.now();
      console.log(`[Render] ${componentName}: ${(renderEnd - renderStart).toFixed(2)}ms`);
    }

    return result;
  });
}

/**
 * 数据分页Hook
 * 用于大数据集的分页加载
 */
export function usePagination<T>(items: T[], pageSize: number = 20) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = useMemo(() => Math.ceil(items.length / pageSize), [items.length, pageSize]);

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    return items.slice(start, end);
  }, [items, currentPage, pageSize]);

  const hasMore = currentPage < totalPages;

  const loadMore = useCallback(() => {
    if (hasMore) {
      setCurrentPage((prev) => prev + 1);
    }
  }, [hasMore]);

  const reset = useCallback(() => {
    setCurrentPage(1);
  }, []);

  return {
    currentItems,
    currentPage,
    totalPages,
    hasMore,
    loadMore,
    reset,
    setPage: setCurrentPage
  };
}

/**
 * 无限滚动Hook
 * 自动加载更多数据
 */
export function useInfiniteScroll(
  callback: () => void,
  options: {
    threshold?: number;
    rootMargin?: string;
  } = {}
) {
  const { threshold = 0.1, rootMargin = '100px' } = options;
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [node, setNode] = useState<Element | null>(null);

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          callback();
        }
      },
      { threshold, rootMargin }
    );

    if (node) {
      observerRef.current.observe(node);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [node, callback, threshold, rootMargin]);

  return setNode;
}

/**
 * 批量操作优化Hook
 * 将多个操作合并成一次更新
 */
export function useBatchUpdate<T>(
  initialValue: T,
  delay: number = 16 // 一帧的时间
) {
  const [value, setValue] = useState<T>(initialValue);
  const pendingUpdates = useRef<Array<(prev: T) => T>>([]);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const batchUpdate = useCallback((updater: (prev: T) => T) => {
    pendingUpdates.current.push(updater);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setValue((prev) => {
        let newValue = prev;
        pendingUpdates.current.forEach((update) => {
          newValue = update(newValue);
        });
        pendingUpdates.current = [];
        return newValue;
      });
    }, delay);
  }, [delay]);

  return [value, batchUpdate] as const;
}

/**
 * 组件预加载Hook
 * 预加载可能需要的组件
 */
export function useComponentPreloader(loader: () => Promise<any>) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadComponent = async () => {
      try {
        await loader();
        setLoaded(true);
      } catch (error) {
        console.error('Component preload failed:', error);
      }
    };

    // 延迟预加载,避免影响初始渲染
    const timeout = setTimeout(loadComponent, 1000);
    return () => clearTimeout(timeout);
  }, [loader]);

  return loaded;
}

/**
 * 响应式容器组件
 * 根据容器大小自动调整布局
 */
interface ResponsiveContainerProps {
  children: (width: number, height: number) => ReactNode;
  className?: string;
}

export const ResponsiveContainer = memo(function ResponsiveContainer({
  children,
  className = ''
}: ResponsiveContainerProps) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setSize({ width, height });
      }
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {size.width > 0 && children(size.width, size.height)}
    </div>
  );
});

/**
 * 错误边界组件
 * 捕获子组件错误,防止整个应用崩溃
 */
import { Component, ErrorInfo, useState, useEffect, useRef, useCallback } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: (error: Error, resetError: () => void) => ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  resetError = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback(this.state.error, this.resetError);
      }

      return (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <h3 className="text-red-800 font-semibold mb-2">出错了</h3>
          <p className="text-red-600 text-sm mb-3">{this.state.error.message}</p>
          <button
            onClick={this.resetError}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          >
            重试
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
