import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import {Volume2, VolumeX} from 'lucide-react';
import {BACKGROUND_MUSIC} from '../content/sumsopContent';

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const controlGroupRef = useRef<HTMLDivElement | null>(null);
  const isAttemptingRef = useRef(false);

  const [volumePercent, setVolumePercent] = useState<number>(
    BACKGROUND_MUSIC.defaultVolumePercent,
  );
  const lastNonZeroVolumeRef = useRef<number>(
    BACKGROUND_MUSIC.defaultVolumePercent,
  );

  // 앱을 연 직후에는 음악을 켜 둔 상태로 시작합니다 (사용자가 끄면 false)
  const [wantsMusic, setWantsMusic] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  const applyVolumeToAudio = useCallback((percent: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.min(100, Math.max(0, Math.round(percent)));
    audio.muted = clamped === 0;
    audio.volume = clamped / 100;
  }, []);

  const attemptPlay = useCallback(
    async (overridePercent?: number) => {
      const audio = audioRef.current;
      if (!audio || !audio.paused || isAttemptingRef.current) return false;

      isAttemptingRef.current = true;
      const targetPercent = overridePercent ?? volumePercent;
      applyVolumeToAudio(targetPercent);

      try {
        await audio.play();
        setIsPlaying(true);
        return true;
      } catch {
        setIsPlaying(false);
        return false;
      } finally {
        isAttemptingRef.current = false;
      }
    },
    [applyVolumeToAudio, volumePercent],
  );

  // 첫 진입 시 기본 음량 적용 및 자동 재생 시도
  useEffect(() => {
    applyVolumeToAudio(volumePercent);
    void attemptPlay(volumePercent);
    // 마운트 시 최초 1회만 자동 재생을 시도합니다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 브라우저 정책으로 자동 재생이 보류된 경우, 첫 터치/클릭/키 입력 시 조용히 시작
  useEffect(() => {
    if (!wantsMusic || isPlaying || volumePercent === 0) return;

    const handleFirstGesture = (event: Event) => {
      const target = event.target;
      if (
        controlGroupRef.current &&
        target instanceof Node &&
        controlGroupRef.current.contains(target)
      ) {
        return;
      }
      void attemptPlay();
    };

    window.addEventListener('click', handleFirstGesture, {capture: true});
    window.addEventListener('touchend', handleFirstGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener('keydown', handleFirstGesture, {capture: true});

    return () => {
      window.removeEventListener('click', handleFirstGesture, {capture: true});
      window.removeEventListener('touchend', handleFirstGesture, {
        capture: true,
      });
      window.removeEventListener('keydown', handleFirstGesture, {
        capture: true,
      });
    };
  }, [wantsMusic, isPlaying, volumePercent, attemptPlay]);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && volumePercent > 0) {
      audio.pause();
      setWantsMusic(false);
      setIsPlaying(false);
      return;
    }

    const nextVolume =
      volumePercent === 0 ? lastNonZeroVolumeRef.current : volumePercent;
    if (volumePercent === 0) {
      setVolumePercent(nextVolume);
    }
    setWantsMusic(true);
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

    if (nextVolume > 0 && wantsMusic && !isPlaying) {
      void attemptPlay(nextVolume);
    }
  };

  const isAudible = isPlaying && volumePercent > 0;

  return (
    <div className="sticky top-3 z-20 w-full max-w-5xl mx-auto px-5 sm:px-8 pt-4 sm:pt-5 flex justify-end pointer-events-none">
      <audio
        ref={audioRef}
        src={BACKGROUND_MUSIC.src}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <div
        ref={controlGroupRef}
        role="group"
        aria-label="배경음악 조작"
        className={`pointer-events-auto inline-flex items-center gap-2 sm:gap-2.5 min-h-[44px] px-2.5 sm:px-3 py-1 rounded-lg border shadow-[0_2px_10px_rgba(70,84,63,0.08)] transition-colors duration-150 ${
          isAudible
            ? 'border-[#AFBCA5] bg-[#DCE3D6]/95 text-[#46543F]'
            : 'border-[#D8CBB8] bg-[#F5F1E7]/95 text-[#46543F]/90'
        }`}
      >
        <button
          type="button"
          aria-pressed={isAudible}
          aria-label={
            isAudible
              ? BACKGROUND_MUSIC.ariaLabelPause
              : BACKGROUND_MUSIC.ariaLabelPlay
          }
          onClick={handleToggle}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-1.5 py-1 rounded-md text-[13px] sm:text-[14px] font-medium whitespace-nowrap cursor-pointer hover:bg-[#46543F]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
        >
          {isAudible ? (
            <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>
            {isAudible
              ? BACKGROUND_MUSIC.labelWhenPlaying
              : BACKGROUND_MUSIC.labelWhenPaused}
          </span>
        </button>

        <span
          aria-hidden="true"
          className="h-4 w-px bg-[#46543F]/20 shrink-0"
        />

        <div className="inline-flex items-center gap-1.5 pr-0.5">
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={volumePercent}
            aria-label={BACKGROUND_MUSIC.volumeAriaLabel}
            aria-valuetext={`${volumePercent}%`}
            onChange={handleVolumeChange}
            className="w-20 sm:w-24 min-h-[32px] cursor-pointer accent-[#46543F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
          />
          <span
            aria-hidden="true"
            className="w-8 text-right text-[12px] font-medium tabular-nums text-[#46543F]/85 select-none"
          >
            {volumePercent}%
          </span>
        </div>
      </div>
    </div>
  );
}
