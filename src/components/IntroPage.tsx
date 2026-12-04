import type {RefObject} from 'react';
import {ArrowLeft} from 'lucide-react';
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
    <section className="bg-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-24">
        <article className="max-w-3xl text-left">
          <header>
            <p className="font-sans text-[14px] tracking-[0.04em] text-[#46543F]/85 mb-3 font-medium">
              {SITE_BRAND.brandName} · {content.pageLabel}
            </p>
            <div
              aria-hidden="true"
              className="mb-4 w-10 h-[1.5px] bg-[#B77962]"
            />
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="font-serif text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.4] font-semibold text-[#46543F] text-balance focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#46543F] rounded-sm"
            >
              {content.title}
            </h1>
            <p className="font-sans mt-5 text-[16px] sm:text-[17px] leading-[1.7] font-normal text-[#4A4A43] text-left">
              {content.intro}
            </p>
          </header>

          {/* 강사 소개 화면에만 실제 강사 사진을 보여줍니다 */}
          {isInstructor && (
            <ScrollReveal delayMs={0}>
              <BotanicalImage
                src={INSTRUCTOR_CONTENT.imageSrc}
                alt={INSTRUCTOR_CONTENT.imageAlt}
                wrapperClassName="mt-9 mb-9"
                className="w-full max-w-[360px] h-auto rounded-[8px] border border-[#D8CBB8] object-contain"
              />
            </ScrollReveal>
          )}

          <div className="mt-12 space-y-12">
            {content.sections.map((section, sectionIndex) => (
              <ScrollReveal
                key={section.heading}
                as="section"
                delayMs={sectionIndex * 90}
                className="pt-8 border-t border-[#D8CBB8]/70"
              >
                <h2 className="font-serif text-[22px] sm:text-[26px] lg:text-[28px] leading-[1.4] font-semibold text-[#46543F] mb-4 text-left">
                  {section.heading}
                </h2>
                <div className="font-sans space-y-4">
                  {section.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-[16px] sm:text-[17px] leading-[1.7] font-normal text-[#4A4A43] text-left"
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
              className="font-sans inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[8px] border border-[#AFBCA5] bg-[#F5F1E7] text-[15px] font-medium text-[#46543F] hover:bg-[#DCE3D6] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{NAVIGATION_LABELS.backToHome}</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
