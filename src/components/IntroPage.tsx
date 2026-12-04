import type {RefObject} from 'react';
import {
  INSTRUCTOR_CONTENT,
  NAVIGATION_LABELS,
  SITE_BRAND,
  STUDIO_CONTENT,
} from '../content/sumsopContent';
import {BotanicalImage} from './BotanicalImage';
import {ScrollReveal} from './ScrollReveal';

interface IntroPageProps {
  type: 'studio' | 'instructor';
  onBackToHome: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export function IntroPage({type, onBackToHome, headingRef}: IntroPageProps) {
  const isInstructor = type === 'instructor';
  const content = isInstructor ? INSTRUCTOR_CONTENT : STUDIO_CONTENT;

  return (
    <article className="max-w-2xl text-left">
      <header>
        <p className="text-[14px] tracking-[0.04em] text-[#46543F]/85 mb-2.5">
          {SITE_BRAND.brandName} · {content.pageLabel}
        </p>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="font-serif text-[26px] sm:text-[32px] leading-[1.4] font-bold text-[#46543F] text-balance focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#46543F] rounded-sm"
        >
          {content.title}
        </h1>
        <p className="mt-5 text-[15px] sm:text-base leading-[1.85] text-[#46543F] text-left">
          {content.intro}
        </p>
      </header>

      {/* 강사 소개 화면에만 실제 강사 사진을 보여줍니다 */}
      {isInstructor && (
        <ScrollReveal delayMs={0}>
          <BotanicalImage
            src={INSTRUCTOR_CONTENT.imageSrc}
            alt={INSTRUCTOR_CONTENT.imageAlt}
            wrapperClassName="mt-8 mb-8"
            className="w-full max-w-[360px] h-auto rounded-xl object-contain"
          />
        </ScrollReveal>
      )}

      <div className="mt-10 space-y-10">
        {content.sections.map((section, sectionIndex) => (
          <ScrollReveal
            key={section.heading}
            as="section"
            delayMs={sectionIndex * 100}
          >
            <h2 className="font-serif text-[19px] sm:text-[21px] leading-[1.45] font-bold text-[#46543F] mb-3.5 text-left">
              {section.heading}
            </h2>
            <div className="space-y-4">
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] sm:text-base leading-[1.85] text-[#46543F] text-left"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-[#D8CBB8]">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onBackToHome();
          }}
          className="inline-flex items-center min-h-[44px] text-[15px] font-medium text-[#46543F] underline underline-offset-4 decoration-[#AFBCA5] hover:decoration-[#46543F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F] rounded-sm"
        >
          {NAVIGATION_LABELS.backToHome}
        </a>
      </div>
    </article>
  );
}
