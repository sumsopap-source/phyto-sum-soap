import {useEffect, useMemo, useState} from 'react';

interface TypingTextProps {
  text: string;
  charIntervalMs?: number;
  pauseAfterCompleteMs?: number;
  className?: string;
}

/**
 * 외부 라이브러리 없이 React 상태와 타이머만으로 구현한 타이핑 문구 컴포넌트입니다.
 * 보이지 않는 원본 문구로 높이를 미리 확보해 글자가 늘어나거나 줄어들어도 아래 내용이 밀리지 않습니다.
 */
export function TypingText({
  text,
  charIntervalMs = 120,
  pauseAfterCompleteMs = 2000,
  className = '',
}: TypingTextProps) {
  const characters = useMemo(() => Array.from(text), [text]);
  const [visibleCount, setVisibleCount] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    setVisibleCount(0);
  }, [text]);

  useEffect(() => {
    if (prefersReducedMotion || characters.length === 0) {
      return;
    }

    const isComplete = visibleCount >= characters.length;
    const delay = isComplete ? pauseAfterCompleteMs : charIntervalMs;

    const timerId = window.setTimeout(() => {
      setVisibleCount((prev) => (prev >= characters.length ? 0 : prev + 1));
    }, delay);

    return () => window.clearTimeout(timerId);
  }, [
    visibleCount,
    characters.length,
    charIntervalMs,
    pauseAfterCompleteMs,
    prefersReducedMotion,
  ]);

  const displayedText = prefersReducedMotion
    ? text
    : characters.slice(0, visibleCount).join('');

  return (
    <span className={`relative block ${className}`}>
      {/* 스크린 리더에는 전체 질문을 그대로 읽어줍니다 */}
      <span className="sr-only">{text}</span>

      {/* 전체 문구 높이를 미리 잡아 글자 수 변화에도 아래 영역이 밀리지 않습니다 */}
      <span aria-hidden="true" className="invisible block select-none">
        {text}
        <span className="inline-block ml-0.5 font-normal">|</span>
      </span>

      {/* 실제 타이핑되는 문구와 깜빡이는 커서(|) */}
      <span aria-hidden="true" className="absolute inset-0 block">
        <span>{displayedText}</span>
        <span className="typing-cursor inline-block ml-0.5 font-normal text-[#46543F]">
          |
        </span>
      </span>
    </span>
  );
}
