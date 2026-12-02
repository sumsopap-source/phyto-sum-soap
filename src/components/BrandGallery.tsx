import {useState} from 'react';
import type {BrandGalleryItem} from '../content/sumsopContent';

interface BrandGalleryProps {
  items: BrandGalleryItem[];
}

/**
 * 하단 공방 사진 갤러리 3장:
 * - 모바일과 데스크톱 모두 정사각형 비율의 3열 가로 배치
 * - 사진 사이 8px(gap-2) 여백, 하단 브랜드 메시지 위 24px(mb-6) 여백
 * - 누락된 사진이 있으면 깨진 아이콘이나 빈 칸을 숨기고 남은 사진만 자연스럽게 배치
 */
export function BrandGallery({items}: BrandGalleryProps) {
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});

  const visibleItems = items.filter((item) => !failedMap[item.id]);
  const loadedCount = visibleItems.filter((item) => loadedMap[item.id]).length;

  if (visibleItems.length === 0) {
    return null;
  }

  const gridColsClass =
    loadedCount === 1
      ? 'grid-cols-1 max-w-[240px]'
      : loadedCount === 2
        ? 'grid-cols-2'
        : 'grid-cols-3';

  return (
    <div
      className={
        loadedCount > 0
          ? `grid ${gridColsClass} gap-1.5 sm:gap-2 mb-6`
          : 'sr-only pointer-events-none'
      }
    >
      {visibleItems.map((item) => {
        const isLoaded = Boolean(loadedMap[item.id]);
        return (
          <div
            key={item.id}
            className={
              isLoaded
                ? 'aspect-square w-full overflow-hidden bg-[#F5F1E7]'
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
