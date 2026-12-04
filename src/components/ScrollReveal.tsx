import {useEffect, useRef, useState, type ReactNode} from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  /** 여러 카드가 차례로 나타날 때 적용할 지연 시간(ms) */
  delayMs?: number;
  className?: string;
  as?: 'div' | 'section' | 'article';
}

function getReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * 화면에 들어올 때 아래에서 위로 500ms 동안 부드럽게 나타나는 스크롤 등장 래퍼
 * - 한 번 나타난 요소는 다시 숨기지 않습니다
 * - '움직임 줄이기' 설정 시 지연이나 이동 없이 바로 보입니다
 */
export function ScrollReveal({
  children,
  delayMs = 0,
  className = '',
  as = 'div',
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(getReducedMotion);
  const [isVisible, setIsVisible] = useState<boolean>(
    () =>
      getReducedMotion() || typeof IntersectionObserver === 'undefined',
  );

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
    if (isVisible || reducedMotion) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const target = elementRef.current;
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
  }, [isVisible, reducedMotion]);

  const Tag = as;
  const shown = isVisible || reducedMotion;

  return (
    <Tag
      ref={elementRef}
      style={
        !reducedMotion && shown && delayMs > 0
          ? {transitionDelay: `${delayMs}ms`}
          : undefined
      }
      className={`transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
