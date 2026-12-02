import { useEffect, useRef, useCallback } from 'react';

/**
 * 性能监控Hook
 * 监控组件渲染时间和性能指标
 */
export function usePerformanceMonitor(componentName: string) {
  const renderCount = useRef(0);
  const startTime = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
    const endTime = performance.now();
    const renderTime = endTime - startTime.current;

    if (process.env.NODE_ENV === 'development') {
      console.log(`[Performance] ${componentName} - Render #${renderCount.current} - ${renderTime.toFixed(2)}ms`);
    }

    startTime.current = performance.now();
  });

  return {
    renderCount: renderCount.current,
    markStart: () => {
      startTime.current = performance.now();
    },
    markEnd: (label: string) => {
      const duration = performance.now() - startTime.current;
      if (process.env.NODE_ENV === 'development') {
        console.log(`[Performance] ${componentName}.${label} - ${duration.toFixed(2)}ms`);
      }
      return duration;
    }
  };
}

/**
 * 防抖Hook
 * 用于优化搜索、输入等高频操作
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * 节流Hook
 * 用于优化滚动、resize等高频事件
 */
export function useThrottle<T>(value: T, limit: number = 200): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastRan.current >= limit) {
        setThrottledValue(value);
        lastRan.current = Date.now();
      }
    }, limit - (Date.now() - lastRan.current));

    return () => {
      clearTimeout(handler);
    };
  }, [value, limit]);

  return throttledValue;
}

/**
 * 预加载图片Hook
 * 提前加载可能需要的图片资源
 */
export function useImagePreloader(imageUrls: string[]) {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    imageUrls.forEach((url) => {
      if (!loadedImages.has(url)) {
        const img = new Image();
        img.onload = () => {
          setLoadedImages((prev) => new Set(prev).add(url));
        };
        img.src = url;
      }
    });
  }, [imageUrls]);

  return loadedImages;
}

/**
 * 可见性检测Hook
 * 检测元素是否在视口内
 */
export function useInView(options?: IntersectionObserverInit) {
  const [isInView, setIsInView] = useState(false);
  const [node, setNode] = useState<Element | null>(null);

  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (observer.current) {
      observer.current.disconnect();
    }

    observer.current = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, options);

    if (node) {
      observer.current.observe(node);
    }

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [node, options]);

  return [setNode, isInView] as const;
}

/**
 * 数据缓存Hook
 * 缓存计算结果,避免重复计算
 */
export function useCache<T>(key: string, fetchFn: () => Promise<T>, deps: any[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const cache = useRef<Map<string, T>>(new Map());

  const fetch = useCallback(async () => {
    // 检查缓存
    if (cache.current.has(key)) {
      setData(cache.current.get(key)!);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await fetchFn();
      cache.current.set(key, result);
      setData(result);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [key, ...deps]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  const invalidate = useCallback(() => {
    cache.current.delete(key);
  }, [key]);

  const invalidateAll = useCallback(() => {
    cache.current.clear();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetch,
    invalidate,
    invalidateAll
  };
}

// 修复useState导入
import { useState } from 'react';
