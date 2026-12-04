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
 * 공방 소개 영역 에디토리얼 매거진 레이아웃 (큰 대표 사진 1장 + 보조 사진 2장):
 * - 화면에 들어오면 500ms 동안 부드럽게 페이드인되며 한 번 나타난 사진은 유지
 * - 누락된 사진이 있으면 빈 칸 없이 남은 사진만 자연스럽게 배치
 * - 실제 공방 사진과 반려견 사진을 임의로 보정하지 않고 원본 그대로 사용
 */
export function BrandGallery({items}: BrandGalleryProps) {
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});
  const [reducedMotion, setReducedMotion] = useState<boolean>(getReducedMotion);
  const [isVisible, setIsVisible] = useState<boolean>(
    () =>
      getReducedMotion() || typeof IntersectionObserver === 'undefined',
  );

  const containerRef = useRef<HTMLDivElement | null>(null);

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

    const target = containerRef.current;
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

  const [leadItem, ...secondaryItems] = visibleItems;
  const shown = isVisible || reducedMotion;

  return (
    <div
      ref={containerRef}
      className={isReady ? 'space-y-3 sm:space-y-4' : 'sr-only pointer-events-none'}
    >
      {/* 대표 이미지 1장 */}
      {leadItem && (
        <div
          className={
            loadedMap[leadItem.id]
              ? `group aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[#D8CBB8] bg-[#FAF9F6] transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
                  shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`
              : 'sr-only pointer-events-none'
          }
        >
          <img
            src={leadItem.src}
            alt={leadItem.alt}
            referrerPolicy="no-referrer"
            onLoad={() =>
              setLoadedMap((prev) => ({...prev, [leadItem.id]: true}))
            }
            onError={() =>
              setFailedMap((prev) => ({...prev, [leadItem.id]: true}))
            }
            className={`w-full h-full object-cover ${leadItem.positionClass} transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none`}
          />
        </div>
      )}

      {/* 보조 이미지 2장 */}
      {secondaryItems.length > 0 && (
        <div
          className={`grid gap-3 sm:gap-4 ${
            secondaryItems.filter((item) => loadedMap[item.id]).length === 1
              ? 'grid-cols-1'
              : 'grid-cols-2'
          }`}
        >
          {secondaryItems.map((item, idx) => {
            const isLoaded = Boolean(loadedMap[item.id]);
            return (
              <div
                key={item.id}
                style={
                  isLoaded && !reducedMotion && shown
                    ? {transitionDelay: `${(idx + 1) * 90}ms`}
                    : undefined
                }
                className={
                  isLoaded
                    ? `group aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-[#D8CBB8] bg-[#FAF9F6] transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
                        shown
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-4'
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
                  className={`w-full h-full object-cover ${item.positionClass} transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none`}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
