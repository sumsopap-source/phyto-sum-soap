import {useEffect, useRef, useState} from 'react';

interface BotanicalImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  decorative?: boolean;
}

/**
 * 실제 사진 파일을 표시하고, 파일이 없거나 불러오지 못하면
 * 깨진 이미지 아이콘과 빈 공간을 완전히 숨기는 컴포넌트입니다.
 */
export function BotanicalImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  decorative = false,
}: BotanicalImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth === 0) {
        setFailedSrc(src);
      } else {
        setLoadedSrc(src);
      }
    }
  }, [src]);

  if (failedSrc === src) {
    return null;
  }

  const isLoaded = loadedSrc === src;

  return (
    <div
      className={isLoaded ? wrapperClassName : 'sr-only pointer-events-none'}
      aria-hidden={decorative ? 'true' : undefined}
    >
      <img
        key={src}
        ref={imgRef}
        src={src}
        alt={decorative ? '' : alt}
        aria-hidden={decorative ? 'true' : undefined}
        referrerPolicy="no-referrer"
        onLoad={() => setLoadedSrc(src)}
        onError={() => setFailedSrc(src)}
        className={className}
      />
    </div>
  );
}
