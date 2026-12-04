import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import {Pause, Play, Volume2, VolumeX} from 'lucide-react';
import {BACKGROUND_MUSIC} from '../content/sumsopContent';

interface BackgroundMusicProps {
  onOpenPopover?: () => void;
}

export function BackgroundMusic({onOpenPopover}: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isAttemptingRef = useRef(false);

  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volumePercent, setVolumePercent] = useState<number>(
    BACKGROUND_MUSIC.defaultVolumePercent,
  );
  const lastNonZeroVolumeRef = useRef<number>(
    BACKGROUND_MUSIC.defaultVolumePercent,
  );

  const applyVolumeToAudio = useCallback((percent: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.min(100, Math.max(0, Math.round(percent)));
    audio.muted = clamped === 0;
    audio.volume = clamped / 100;
  }, []);

  // 초기 마운트 시 기본 볼륨만 맞추고 자동 재생은 하지 않습니다
  useEffect(() => {
    applyVolumeToAudio(BACKGROUND_MUSIC.defaultVolumePercent);
  }, [applyVolumeToAudio]);

  // 팝오버 바깥 클릭 또는 Escape 키 입력 시 닫기
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (
        containerRef.current &&
        target instanceof Node &&
        !containerRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const attemptPlay = useCallback(
    async (overridePercent?: number) => {
      const audio = audioRef.current;
      if (!audio || !audio.paused || isAttemptingRef.current) return;

      isAttemptingRef.current = true;
      applyVolumeToAudio(overridePercent ?? volumePercent);

      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      } finally {
        isAttemptingRef.current = false;
      }
    },
    [applyVolumeToAudio, volumePercent],
  );

  const handleTogglePanel = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        onOpenPopover?.();
      }
      return next;
    });
  };

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && volumePercent > 0) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    const nextVolume =
      volumePercent === 0 ? lastNonZeroVolumeRef.current : volumePercent;
    if (volumePercent === 0) {
      setVolumePercent(nextVolume);
    }
    void attemptPlay(nextVolume);
  };

  const handleVolumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Math.min(
      100,
      Math.max(0, Math.round(event.target.valueAsNumber)),
    );
    setVolumePercent(nextVolume);
    if (nextVolume > 0) {
      lastNonZeroVolumeRef.current = nextVolume;
    }
    applyVolumeToAudio(nextVolume);
  };

  const isAudible = isPlaying && volumePercent > 0;

  return (
    <div ref={containerRef} className="relative shrink-0">
      <audio
        ref={audioRef}
        src={BACKGROUND_MUSIC.src}
        loop
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={
          isOpen
            ? BACKGROUND_MUSIC.ariaLabelCloseControls
            : BACKGROUND_MUSIC.ariaLabelOpenControls
        }
        onClick={handleTogglePanel}
        className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F] ${
          isAudible
            ? 'border-[#46543F]/50 bg-[#DCE3D6] text-[#46543F]'
            : 'border-[#D8CBB8] bg-[#F5F1E7] text-[#46543F] hover:bg-[#DCE3D6]/60'
        }`}
      >
        {isAudible ? (
          <Volume2 className="w-[18px] h-[18px]" aria-hidden="true" />
        ) : (
          <VolumeX className="w-[18px] h-[18px]" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label={BACKGROUND_MUSIC.panelTitle}
          className="absolute right-0 top-[calc(100%+10px)] z-40 w-[236px] rounded-[10px] border border-[#D8CBB8] bg-[#FAF9F6] p-4 shadow-[0_10px_28px_rgba(70,84,63,0.12)] font-sans text-[#4A4A43]"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[14px] font-medium text-[#46543F]">
              {BACKGROUND_MUSIC.panelTitle}
            </span>
            <span className="text-[12px] text-[#4A4A43]/80">
              {isAudible ? '재생 중' : '정지됨'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleTogglePlay}
            className={`w-full min-h-[42px] px-3 py-2 rounded-[8px] border text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F] ${
              isAudible
                ? 'border-[#AFBCA5] bg-[#DCE3D6] text-[#46543F] hover:bg-[#DCE3D6]/80'
                : 'border-[#46543F] bg-[#46543F] text-[#F5F1E7] hover:bg-[#3A4634]'
            }`}
          >
            {isAudible ? (
              <Pause className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isAudible
                ? BACKGROUND_MUSIC.labelWhenPlaying
                : BACKGROUND_MUSIC.labelWhenPaused}
            </span>
          </button>

          <div className="mt-3.5 pt-3 border-t border-[#D8CBB8]/70">
            <div className="flex items-center justify-between text-[13px] text-[#4A4A43] mb-1.5">
              <span>음량</span>
              <span className="tabular-nums font-medium text-[#46543F]">
                {volumePercent}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={volumePercent}
              aria-label={BACKGROUND_MUSIC.volumeAriaLabel}
              aria-valuetext={`${volumePercent}%`}
              onChange={handleVolumeChange}
              className="w-full min-h-[32px] cursor-pointer accent-[#46543F]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
