import {useCallback, useEffect, useRef, useState} from 'react';
import {ClassFinderMain} from './components/ClassFinderMain';
import {Footer} from './components/Footer';
import {Header, type HeaderNavTarget} from './components/Header';
import {IntroPage} from './components/IntroPage';
import {type ClassExperienceOption} from './content/sumsopContent';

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

  // 선택·화면 전환 이후 스크롤 및 초점 이동 대상
  const pendingFocusTargetRef = useRef<
    'result' | 'first-option' | 'intro' | 'home-top' | 'classes' | 'education' | null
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
        if (!pendingFocusTargetRef.current) {
          pendingFocusTargetRef.current = selectedId ? 'result' : 'home-top';
        }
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
      } else if (target === 'classes') {
        document
          .getElementById('classes')
          ?.scrollIntoView({behavior, block: 'start'});
      } else if (target === 'education') {
        document
          .getElementById('education')
          ?.scrollIntoView({behavior, block: 'start'});
      } else if (target === 'intro') {
        window.scrollTo({top: 0, behavior: 'auto'});
        introHeadingRef.current?.focus({preventScroll: true});
      } else if (target === 'home-top') {
        window.scrollTo({top: 0, behavior});
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [route, selectedId]);

  const handleSelectOption = useCallback((id: ClassExperienceOption['id']) => {
    pendingFocusTargetRef.current = 'result';
    setSelectedId((prev) => {
      if (prev === id) {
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

  const handleNavigateRoute = useCallback(
    (target: RouteScreen, homeScrollTarget?: 'home-top' | 'classes' | 'education') => {
      if (target === route) {
        pendingFocusTargetRef.current = null;
        const behavior = getScrollBehavior();
        if (target === 'home') {
          if (homeScrollTarget === 'classes') {
            document
              .getElementById('classes')
              ?.scrollIntoView({behavior, block: 'start'});
          } else if (homeScrollTarget === 'education') {
            document
              .getElementById('education')
              ?.scrollIntoView({behavior, block: 'start'});
          } else {
            window.scrollTo({top: 0, behavior});
          }
        } else {
          window.scrollTo({top: 0, behavior: 'auto'});
          introHeadingRef.current?.focus({preventScroll: true});
        }
        return;
      }

      if (target === 'home' && homeScrollTarget) {
        pendingFocusTargetRef.current = homeScrollTarget;
      } else {
        pendingFocusTargetRef.current = target === 'home' ? 'home-top' : 'intro';
      }

      const nextHash = `#${target}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      } else {
        setRoute(target);
      }
    },
    [route],
  );

  const handleHeaderNavigate = useCallback(
    (target: HeaderNavTarget) => {
      if (target === 'studio' || target === 'instructor') {
        handleNavigateRoute(target);
      } else if (target === 'classes') {
        handleNavigateRoute('home', 'classes');
      } else if (target === 'education') {
        handleNavigateRoute('home', 'education');
      } else {
        handleNavigateRoute('home', 'home-top');
      }
    },
    [handleNavigateRoute],
  );

  const handleScrollToClasses = useCallback(() => {
    document.getElementById('classes')?.scrollIntoView({
      behavior: getScrollBehavior(),
      block: 'start',
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F1E7] text-[#4A4A43] flex flex-col">
      <Header activeRoute={route} onNavigate={handleHeaderNavigate} />

      <main className="flex-1">
        {route === 'home' ? (
          <ClassFinderMain
            selectedId={selectedId}
            onSelect={handleSelectOption}
            onReset={handleResetSelection}
            onNavigate={(target) => handleNavigateRoute(target)}
            onScrollToClasses={handleScrollToClasses}
            resultHeadingRef={resultHeadingRef}
            firstOptionRef={firstOptionRef}
          />
        ) : (
          <IntroPage
            type={route}
            onBackToHome={() => handleNavigateRoute('home', 'classes')}
            headingRef={introHeadingRef}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
