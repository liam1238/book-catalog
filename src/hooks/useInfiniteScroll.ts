import { useEffect, useRef, useCallback, type RefObject } from "react";

interface InfiniteScrollOptions {
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  rootMargin?: string;
}

/**
 * A reusable infinite scroll hook
 * @param onLoadMore - function to call when scrolled to bottom
 * @param hasMore - whether there is more data to load
 * @param isLoading - guard the hook so it won't fires when there is a request in progress
 * @param rootMargin - optional offset before reaching the bottom
 */
export const useInfiniteScroll = ({
  onLoadMore,
  hasMore,
  isLoading,
  rootMargin = "200px",
}: InfiniteScrollOptions) => {
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      // Only load more if not already loading and still has more data
      if (target.isIntersecting && hasMore && !isLoading) {
        onLoadMore();
      }
    },
    [hasMore, isLoading, onLoadMore]
  );

  useEffect(() => {
    const option = { root: null, rootMargin, threshold: 0 };
    const observer = new IntersectionObserver(handleObserver, option);
    const current = loaderRef.current;
    if (current) observer.observe(current);
    return () => {
      if (current) observer.unobserve(current);
      observer.disconnect();
    };
  }, [handleObserver, rootMargin]);

  return loaderRef as RefObject<HTMLDivElement>;
};
