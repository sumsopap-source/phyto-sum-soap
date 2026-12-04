import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {NAVIGATION_LABELS, SITE_BRAND} from '../content/sumsopContent';
import {BackgroundMusic} from './BackgroundMusic';

export type HeaderNavTarget = 'home' | 'classes' | 'studio' | 'instructor' | 'education';

interface HeaderProps {
  activeRoute: 'home' | 'studio' | 'instructor';
  onNavigate: (target: HeaderNavTarget) => void;
}

export function Header({activeRoute, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleSelectNav = (target: HeaderNavTarget) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  const navItems: ReadonlyArray<{
    id: HeaderNavTarget;
    label: string;
    href: string;
    isCurrent: boolean;
  }> = [
    {
      id: 'classes',
      label: NAVIGATION_LABELS.toClasses,
      href: '#classes',
      isCurrent: false,
    },
    {
      id: 'studio',
      label: NAVIGATION_LABELS.toStudio,
      href: '#studio',
      isCurrent: activeRoute === 'studio',
    },
    {
      id: 'instructor',
      label: NAVIGATION_LABELS.toInstructor,
      href: '#instructor',
      isCurrent: activeRoute === 'instructor',
    },
    {
      id: 'education',
      label: NAVIGATION_LABELS.toCorporateClass,
      href: '#education',
      isCurrent: false,
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#D8CBB8]/80 bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-14 h-[68px] sm:h-[76px] flex items-center justify-between gap-4">
        {/* 왼쪽: 영문 브랜드명 + 영문 서브타이틀 */}
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleSelectNav('home');
          }}
          className="inline-flex flex-col text-left shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#46543F] rounded-sm"
        >
          <span
            lang="en"
            className="font-en text-[18px] sm:text-[21px] font-semibold tracking-[0.08em] text-[#46543F] leading-none whitespace-nowrap"
          >
            {SITE_BRAND.brandNameEn}
          </span>
          <span
            lang="en"
            className="font-en text-[10px] sm:text-[11px] font-medium tracking-[0.2em] text-[#4A4A43]/80 mt-1.5 leading-none whitespace-nowrap"
          >
            {SITE_BRAND.brandSubtitleEn}
          </span>
        </a>

        {/* 오른쪽: PC 가로형 메뉴 + 음악 아이콘 + 모바일 햄버거 */}
        <div className="flex items-center gap-2.5 sm:gap-4 lg:gap-7 shrink-0">
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={item.isCurrent ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  handleSelectNav(item.id);
                }}
                className={`font-sans text-[15px] font-medium whitespace-nowrap shrink-0 py-1.5 border-b transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#46543F] rounded-sm ${
                  item.isCurrent
                    ? 'text-[#46543F] border-[#B77962]'
                    : 'text-[#4A4A43] border-transparent hover:text-[#46543F] hover:border-[#AFBCA5]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <BackgroundMusic onOpenPopover={() => setMobileMenuOpen(false)} />

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-header-menu"
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-[#D8CBB8] bg-[#FAF9F6] text-[#46543F] hover:bg-[#F5F1E7] transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* 모바일 햄버거 메뉴 패널 */}
      {mobileMenuOpen && (
        <nav
          id="mobile-header-menu"
          aria-label="모바일 주요 메뉴"
          className="md:hidden border-t border-[#D8CBB8]/70 bg-[#FAF9F6] px-5 py-3"
        >
          <ul className="divide-y divide-[#D8CBB8]/50">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={item.isCurrent ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    handleSelectNav(item.id);
                  }}
                  className={`font-sans flex items-center justify-between min-h-[48px] py-2 text-[15px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F] ${
                    item.isCurrent ? 'text-[#46543F]' : 'text-[#4A4A43]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.isCurrent && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#B77962]"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
