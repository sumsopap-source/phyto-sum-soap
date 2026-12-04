import {useId, useRef, useState, type KeyboardEvent, type PointerEvent} from 'react';
import {SIMMER_BEFORE_AFTER} from '../content/sumsopContent';

export function SimmerBeforeAfter() {
  const [split, setSplit] = useState(50);
  const [beforeStatus, setBeforeStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [afterStatus, setAfterStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  const frameRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const activePointerRef = useRef<number | null>(null);
  const rangeId = useId();

  const updateSplit = (nextValue: number) => {
    const clamped = Math.min(100, Math.max(0, Math.round(nextValue)));
    setSplit(clamped);
  };

  const moveSplitToPointer = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const bounds = frame.getBoundingClientRect();
    if (bounds.width <= 0) return;
    updateSplit(((clientX - bounds.left) / bounds.width) * 100);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (activePointerRef.current !== null || event.button !== 0 || !event.isPrimary) {
      return;
    }
    activePointerRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    handleRef.current?.focus({preventScroll: true});
    if (!handleRef.current?.contains(event.target as Node)) {
      moveSplitToPointer(event.clientX);
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerId !== activePointerRef.current) return;
    moveSplitToPointer(event.clientX);
  };

  const handlePointerRelease = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerId === activePointerRef.current) {
      activePointerRef.current = null;
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        updateSplit(split - 5);
        break;
      case 'ArrowRight':
      case 'ArrowUp':
        updateSplit(split + 5);
        break;
      case 'Home':
        updateSplit(0);
        break;
      case 'End':
        updateSplit(100);
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  const ratioText = `${SIMMER_BEFORE_AFTER.beforeBadgeLabel} ${split}%, ${SIMMER_BEFORE_AFTER.afterBadgeLabel} ${100 - split}%`;
  const hasVisibleError =
    (split > 0 && beforeStatus === 'error') || (split < 100 && afterStatus === 'error');

  return (
    <div className="mb-6">
      <p className="mb-3 text-[14px] sm:text-[15px] leading-[1.7] text-[#4A4A43] text-left">
        {SIMMER_BEFORE_AFTER.instructions}
      </p>

      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerRelease}
        onPointerCancel={handlePointerRelease}
        onLostPointerCapture={handlePointerRelease}
        className="relative isolate aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#D8CBB8] bg-[#DCE3D6] shadow-[0_8px_22px_rgba(70,84,63,0.12)] cursor-ew-resize touch-none select-none"
      >
        {/* 실제 완성품 (아래 레이어) */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#e3e9dc] to-[#e0c8b3]">
          <img
            src={SIMMER_BEFORE_AFTER.afterImageSrc}
            alt={SIMMER_BEFORE_AFTER.afterImageAlt}
            draggable={false}
            onLoad={() => setAfterStatus('loaded')}
            onError={() => setAfterStatus('error')}
            className={`block h-full w-full object-cover ${
              afterStatus === 'error' ? 'hidden' : ''
            }`}
          />
        </div>

        {/* 디자인 시안 (위 레이어, split 비율만큼 좌측에서 표시) */}
        <div
          style={{clipPath: `inset(0 ${100 - split}% 0 0)`}}
          className={`pointer-events-none absolute inset-0 ${
            beforeStatus === 'error'
              ? 'bg-gradient-to-br from-[#f6ecda] to-[#d8cbbc]'
              : 'bg-[#f6ecda]'
          }`}
        >
          <img
            src={SIMMER_BEFORE_AFTER.beforeImageSrc}
            alt={SIMMER_BEFORE_AFTER.beforeImageAlt}
            draggable={false}
            onLoad={() => setBeforeStatus('loaded')}
            onError={() => setBeforeStatus('error')}
            className={`block h-full w-full object-contain ${
              beforeStatus === 'error' ? 'hidden' : ''
            }`}
          />
        </div>

        {hasVisibleError && (
          <p
            role="status"
            className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-max max-w-[calc(100%-1.5rem)] rounded-md bg-[#FFFCF5] px-3 py-1.5 text-center text-[13px] font-medium text-[#46543F]"
          >
            {SIMMER_BEFORE_AFTER.errorMessage}
          </p>
        )}

        {/* 세로 분할선 */}
        <div
          aria-hidden="true"
          style={{left: `${split}%`}}
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_6px_rgba(33,29,22,0.38)]"
        />

        {/* 드래그 및 키보드 조작 손잡이 */}
        <button
          ref={handleRef}
          type="button"
          role="slider"
          aria-label={SIMMER_BEFORE_AFTER.handleAriaLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={split}
          aria-valuetext={ratioText}
          onKeyDown={handleKeyDown}
          style={{left: `clamp(1.375rem, ${split}%, calc(100% - 1.375rem))`}}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full border-2 border-[#46543F] bg-[#FFFCF5] p-0 text-[#46543F] shadow-[0_2px_10px_rgba(33,29,22,0.25)] cursor-ew-resize focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#A6533B] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          <svg
            width="24"
            height="22"
            viewBox="0 0 25 22"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m8.5 6-5 5 5 5m8-10 5 5-5 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {split >= 15 && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-[#221b15]/85 px-2.5 py-1.5 text-[13px] sm:text-[14px] font-semibold leading-tight text-white">
            {SIMMER_BEFORE_AFTER.beforeBadgeLabel}
          </span>
        )}

        {split <= 85 && (
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-[#46543F] px-2.5 py-1.5 text-[13px] sm:text-[14px] font-semibold leading-tight text-[#F5F1E7]">
            {SIMMER_BEFORE_AFTER.afterBadgeLabel}
          </span>
        )}
      </div>

      {/* 슬라이더 및 프리셋 버튼 조작 영역 */}
      <div className="mt-4" aria-label="비교 조작">
        <div className="flex items-center justify-between gap-3 text-[14px] sm:text-[15px] font-semibold text-[#46543F]">
          <label htmlFor={rangeId}>{SIMMER_BEFORE_AFTER.sliderLabel}</label>
          <span aria-hidden="true" className="tabular-nums text-[#46543F]">
            {split}%
          </span>
        </div>

        <input
          id={rangeId}
          type="range"
          min={0}
          max={100}
          step={1}
          value={split}
          aria-valuetext={ratioText}
          onChange={(event) => updateSplit(event.target.valueAsNumber)}
          className="mt-1.5 mb-2.5 block min-h-[32px] w-full cursor-pointer accent-[#46543F]"
        />

        <div className="grid grid-cols-3 gap-2">
          {SIMMER_BEFORE_AFTER.presets.map((preset) => {
            const isActive = split === preset.split;
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => updateSplit(preset.split)}
                className={`min-h-[44px] rounded-lg border px-1.5 py-2 text-[12.5px] sm:text-[14px] font-medium leading-snug text-[#46543F] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F] ${
                  isActive
                    ? 'border-[#46543F] bg-[#DCE3D6]'
                    : 'border-[#D8CBB8] bg-[#FFFCF5] hover:bg-[#DCE3D6]/55'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
