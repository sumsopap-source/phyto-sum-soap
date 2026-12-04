import {useEffect, useRef, useState} from 'react';
import type {BrandGalleryItem} from '../content/sumsopContent';

interface BrandGalleryProps {
  items: BrandGalleryItem[];
}

function getReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * 하단 공방 사진 갤러리 3장:
 * - 모바일과 데스크톱 모두 정사각형 비율의 3열 가로 배치
 * - 화면에 들어오면 왼쪽 카드부터 0.1초 간격으로 0.7초 동안 떠오르며 표시
 * - 한 번 나타난 카드는 다시 숨기지 않으며, '움직임 줄이기' 설정 시 바로 표시
 * - 누락된 사진이 있으면 깨진 아이콘이나 빈 칸을 숨기고 남은 사진만 자연스럽게 배치
 */
export function BrandGallery({items}: BrandGalleryProps) {
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});
  const [reducedMotion, setReducedMotion] = useState<boolean>(getReducedMotion);
  const [isVisible, setIsVisible] = useState<boolean>(
    () =>
      getReducedMotion() || typeof IntersectionObserver === 'undefined',
  );

  const gridRef = useRef<HTMLDivElement | null>(null);

  const visibleItems = items.filter((item) => !failedMap[item.id]);
  const loadedCount = visibleItems.filter((item) => loadedMap[item.id]).length;
  const isReady = loadedCount > 0;

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      const reduced = mediaQuery.matches;
      setReducedMotion(reduced);
      if (reduced) {
        setIsVisible(true);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!isReady || isVisible || reducedMotion) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const target = gridRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -12px 0px',
      },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isReady, isVisible, reducedMotion]);

  if (visibleItems.length === 0) {
    return null;
  }

  const gridColsClass =
    loadedCount === 1
      ? 'grid-cols-1 max-w-[240px]'
      : loadedCount === 2
        ? 'grid-cols-2'
        : 'grid-cols-3';

  const shown = isVisible || reducedMotion;

  return (
    <div
      ref={gridRef}
      className={
        isReady
          ? `grid ${gridColsClass} gap-1.5 sm:gap-2 mb-6`
          : 'sr-only pointer-events-none'
      }
    >
      {visibleItems.map((item, index) => {
        const isLoaded = Boolean(loadedMap[item.id]);
        return (
          <div
            key={item.id}
            style={
              isLoaded && !reducedMotion && shown && index > 0
                ? {transitionDelay: `${index * 100}ms`}
                : undefined
            }
            className={
              isLoaded
                ? `aspect-square w-full overflow-hidden bg-[#F5F1E7] transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
                    shown
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-6'
                  }`
                : 'sr-only pointer-events-none'
            }
          >
            <img
              src={item.src}
              alt={item.alt}
              referrerPolicy="no-referrer"
              onLoad={() =>
                setLoadedMap((prev) => ({...prev, [item.id]: true}))
              }
              onError={() =>
                setFailedMap((prev) => ({...prev, [item.id]: true}))
              }
              className={`w-full h-full object-cover ${item.positionClass}`}
            />
          </div>
        );
      })}
    </div>
  );
}
