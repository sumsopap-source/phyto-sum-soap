import {useCallback, useEffect, useRef, useState} from 'react';
import {BackgroundMusic} from './components/BackgroundMusic';
import {ClassFinderMain} from './components/ClassFinderMain';
import {IntroPage} from './components/IntroPage';
import {
  SITE_BRAND,
  type ClassExperienceOption,
} from './content/sumsopContent';

type RouteScreen = 'home' | 'studio' | 'instructor';

function parseHashRoute(hash: string): RouteScreen {
  const normalized = hash.replace(/^#/, '').trim().toLowerCase();
  if (normalized === 'studio') return 'studio';
  if (normalized === 'instructor') return 'instructor';
  return 'home';
}

function getScrollBehavior(): ScrollBehavior {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return 'auto';
  }
  return 'smooth';
}

export default function App() {
  const [route, setRoute] = useState<RouteScreen>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : 'home',
  );
  const [selectedId, setSelectedId] = useState<ClassExperienceOption['id'] | null>(
    null,
  );

  const resultHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const firstOptionRef = useRef<HTMLButtonElement | null>(null);
  const introHeadingRef = useRef<HTMLHeadingElement | null>(null);

  // 선택 직후 결과 제목으로 스크롤 및 키보드 초점 이동 요청 플래그
  const pendingFocusTargetRef = useRef<
    'result' | 'first-option' | 'intro' | 'home-top' | null
  >(null);

  // 현재 접속 주소를 기준으로 canonical 및 og:url 메타 태그 동기화
  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
  }, []);

  // 브라우저 뒤로·앞으로 가기(hashchange)와 화면 동기화
  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseHashRoute(window.location.hash);
      setRoute(nextRoute);
      if (nextRoute === 'home') {
        pendingFocusTargetRef.current = selectedId ? 'result' : 'home-top';
      } else {
        pendingFocusTargetRef.current = 'intro';
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [selectedId]);

  // 화면 전환 및 선택/초기화 이후 스크롤·초점 처리
  useEffect(() => {
    const target = pendingFocusTargetRef.current;
    if (!target) return;
    pendingFocusTargetRef.current = null;

    const rafId = window.requestAnimationFrame(() => {
      const behavior = getScrollBehavior();

      if (target === 'result' && resultHeadingRef.current) {
        resultHeadingRef.current.scrollIntoView({
          behavior,
          block: 'nearest',
        });
        resultHeadingRef.current.focus({preventScroll: true});
      } else if (target === 'first-option' && firstOptionRef.current) {
        firstOptionRef.current.scrollIntoView({
          behavior,
          block: 'nearest',
        });
        firstOptionRef.current.focus({preventScroll: true});
      } else if (target === 'intro') {
        window.scrollTo({top: 0, behavior: 'auto'});
        introHeadingRef.current?.focus({preventScroll: true});
      } else if (target === 'home-top') {
        window.scrollTo({top: 0, behavior: 'auto'});
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [route, selectedId]);

  const handleSelectOption = useCallback((id: ClassExperienceOption['id']) => {
    pendingFocusTargetRef.current = 'result';
    setSelectedId((prev) => {
      if (prev === id) {
        // 같은 줄을 다시 눌러도 중복되지 않으며 결과 제목으로 초점을 맞춥니다
        window.requestAnimationFrame(() => {
          if (resultHeadingRef.current) {
            resultHeadingRef.current.scrollIntoView({
              behavior: getScrollBehavior(),
              block: 'nearest',
            });
            resultHeadingRef.current.focus({preventScroll: true});
          }
        });
        return prev;
      }
      return id;
    });
  }, []);

  const handleResetSelection = useCallback(() => {
    pendingFocusTargetRef.current = 'first-option';
    setSelectedId(null);
  }, []);

  const handleNavigate = useCallback((target: RouteScreen) => {
    const nextHash = `#${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(target);
      if (target === 'home') {
        pendingFocusTargetRef.current = selectedId ? 'result' : 'home-top';
      } else {
        pendingFocusTargetRef.current = 'intro';
      }
    }
  }, [selectedId]);

  const handleBackToHome = useCallback(() => {
    handleNavigate('home');
  }, [handleNavigate]);

  return (
    <div className="min-h-screen bg-[#F5F1E7] text-[#46543F] flex flex-col">
      <BackgroundMusic />
      <main className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 pt-4 pb-10 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-16">
        {route === 'home' ? (
          <ClassFinderMain
            selectedId={selectedId}
            onSelect={handleSelectOption}
            onReset={handleResetSelection}
            onNavigate={handleNavigate}
            resultHeadingRef={resultHeadingRef}
            firstOptionRef={firstOptionRef}
          />
        ) : (
          <IntroPage
            type={route}
            onBackToHome={handleBackToHome}
            headingRef={introHeadingRef}
          />
        )}
      </main>

      <footer className="w-full max-w-5xl mx-auto px-5 sm:px-8 py-8 border-t border-[#D8CBB8]">
        <p className="text-[13px] text-[#46543F]/75 text-left">
          {SITE_BRAND.footerText}
        </p>
      </footer>
    </div>
  );
}
