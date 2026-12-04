import {ExternalLink} from 'lucide-react';
import {
  BOOKING_CONFIG,
  NAVIGATION_LABELS,
  SITE_BRAND,
} from '../content/sumsopContent';

export function Footer() {
  const footerLinks = [
    {
      label: NAVIGATION_LABELS.toNaverPlace,
      href: BOOKING_CONFIG.naverUrl,
    },
    {
      label: NAVIGATION_LABELS.toInstagram,
      href: NAVIGATION_LABELS.instagramUrl,
    },
    {
      label: NAVIGATION_LABELS.toKakaoChannel,
      href: NAVIGATION_LABELS.kakaoChannelUrl,
    },
    {
      label: NAVIGATION_LABELS.toCorporateClass,
      href: NAVIGATION_LABELS.corporateClassUrl,
    },
  ];

  return (
    <footer className="bg-[#46543F] text-[#F5F1E7]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-14 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-9 border-b border-[#F5F1E7]/20">
          <div className="md:col-span-7 text-left">
            <p
              lang="en"
              className="font-en text-[22px] sm:text-[25px] font-semibold tracking-[0.08em] text-[#F5F1E7] leading-tight"
            >
              {SITE_BRAND.brandNameEn}
            </p>
            <p className="font-serif mt-2.5 text-[16px] sm:text-[17px] leading-[1.6] text-[#F5F1E7]/95">
              {SITE_BRAND.slogan}
            </p>
            <p className="font-sans mt-1.5 text-[14px] leading-[1.7] text-[#F5F1E7]/80">
              {SITE_BRAND.locationText}
            </p>
          </div>

          <nav
            aria-label="파이토숨솝 외부 안내 링크"
            className="md:col-span-5 md:flex md:justify-end"
          >
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 font-sans text-[15px]">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-[#F5F1E7]/90 hover:text-[#F5F1E7] underline-offset-4 hover:underline transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F1E7] rounded-sm"
                  >
                    <span>{link.label}</span>
                    <ExternalLink
                      className="w-3.5 h-3.5 shrink-0 opacity-75"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-sans text-[13px] leading-[1.7] text-[#F5F1E7]/75 text-left">
          <p>© {SITE_BRAND.footerText}</p>
          <p>{SITE_BRAND.pageTitle}</p>
        </div>
      </div>
    </footer>
  );
}
