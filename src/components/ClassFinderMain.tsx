import type {RefObject} from 'react';
import {ArrowDown, ArrowRight, Check, ExternalLink} from 'lucide-react';
import {
  BOOKING_CONFIG,
  BRAND_GALLERY_ITEMS,
  CLASS_EXPERIENCE_OPTIONS,
  CLASS_SECTION_HEADER,
  EDUCATION_SECTION,
  HERO_CONTENT,
  HOME_BRAND_MESSAGE,
  NAVIGATION_LABELS,
  type ClassExperienceOption,
} from '../content/sumsopContent';
import {BotanicalImage} from './BotanicalImage';
import {BrandGallery} from './BrandGallery';
import {ScrollReveal} from './ScrollReveal';
import {SimmerBeforeAfter} from './SimmerBeforeAfter';
import {TypingText} from './TypingText';

interface ClassFinderMainProps {
  selectedId: ClassExperienceOption['id'] | null;
  onSelect: (id: ClassExperienceOption['id']) => void;
  onReset: () => void;
  onNavigate: (target: 'studio' | 'instructor') => void;
  onScrollToClasses: () => void;
  resultHeadingRef: RefObject<HTMLHeadingElement | null>;
  firstOptionRef: RefObject<HTMLButtonElement | null>;
}

export function ClassFinderMain({
  selectedId,
  onSelect,
  onReset,
  onNavigate,
  onScrollToClasses,
  resultHeadingRef,
  firstOptionRef,
}: ClassFinderMainProps) {
  const selectedOption =
    CLASS_EXPERIENCE_OPTIONS.find((option) => option.id === selectedId) ?? null;

  return (
    <div>
      {/* 1. 메인 히어로 섹션 (Oat Ivory #F5F1E7) */}
      <section aria-labelledby="hero-heading" className="bg-[#F5F1E7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 text-left">
              <p
                lang="en"
                className="font-en text-[14px] sm:text-[15px] font-medium tracking-[0.18em] text-[#46543F]/85"
              >
                {HERO_CONTENT.eyebrowEn}
              </p>
              <div
                aria-hidden="true"
                className="mt-3.5 mb-5 w-10 h-[1.5px] bg-[#B77962]"
              />
              <h1
                id="hero-heading"
                className="font-serif text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.4] font-semibold tracking-[-0.015em] text-[#46543F] text-balance"
              >
                {HERO_CONTENT.slogan}
              </h1>
              <p className="font-sans mt-5 text-[16px] sm:text-[17px] leading-[1.7] font-normal text-[#4A4A43] max-w-[34rem]">
                {HERO_CONTENT.description}
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onScrollToClasses}
                  className="font-sans inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-[8px] bg-[#46543F] text-[#F5F1E7] text-[15px] sm:text-[16px] font-medium hover:bg-[#3A4634] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
                >
                  <span>{HERO_CONTENT.ctaLabel}</span>
                  <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-[#D8CBB8] bg-[#FAF9F6]">
                <BotanicalImage
                  src={HERO_CONTENT.imageSrc}
                  alt={HERO_CONTENT.imageAlt}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 클래스 선택 섹션 (Warm White #FAF9F6) */}
      <section
        id="classes"
        aria-labelledby="class-section-heading"
        className="bg-[#FAF9F6] border-t border-[#D8CBB8]/75 scroll-mt-[76px]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-24">
          <div className="max-w-2xl text-left">
            <p
              lang="en"
              className="font-en text-[17px] sm:text-[19px] font-medium italic tracking-[0.03em] text-[#46543F]/85"
            >
              {CLASS_SECTION_HEADER.eyebrowEn}
            </p>
            <h2
              id="class-section-heading"
              className="font-serif mt-2 text-[26px] sm:text-[30px] lg:text-[34px] leading-[1.4] font-semibold text-[#46543F] text-balance"
            >
              {CLASS_SECTION_HEADER.title}
            </h2>
            <p className="font-sans mt-3 text-[16px] sm:text-[17px] leading-[1.7] font-normal text-[#4A4A43]">
              <TypingText
                text={CLASS_SECTION_HEADER.prompt}
                charIntervalMs={120}
                pauseAfterCompleteMs={2000}
              />
            </p>
          </div>

          <div
            role="group"
            aria-labelledby="class-section-heading"
            className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            {CLASS_EXPERIENCE_OPTIONS.map((option, index) => {
              const isSelected = option.id === selectedId;
              return (
                <ScrollReveal
                  key={option.id}
                  delayMs={(index % 3) * 80}
                  className="h-full"
                >
                  <button
                    ref={index === 0 ? firstOptionRef : undefined}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelect(option.id)}
                    className={`group w-full h-full flex flex-col text-left rounded-[8px] border overflow-hidden transition-[transform,border-color,background-color] duration-300 ease-out hover:-translate-y-[3px] motion-reduce:transform-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F] ${
                      isSelected
                        ? 'bg-[#DCE3D6] border-[#46543F]'
                        : 'bg-[#F5F1E7]/70 border-[#D8CBB8] hover:border-[#46543F]/60 hover:bg-[#F5F1E7]'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#D8CBB8]/70 bg-[#F5F1E7]">
                      <BotanicalImage
                        src={option.imageSrc}
                        alt=""
                        decorative
                        wrapperClassName="w-full h-full"
                        className={`w-full h-full object-cover ${option.cardImagePositionClass} transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none`}
                      />
                    </div>

                    <div className="flex-1 flex flex-col p-5 sm:p-6">
                      <span
                        lang="en"
                        className="font-en text-[14px] font-medium tracking-[0.04em] text-[#46543F]/80"
                      >
                        {option.englishCategory}
                      </span>
                      <h3 className="font-serif mt-1 text-[20px] sm:text-[22px] leading-[1.4] font-semibold text-[#46543F]">
                        {option.className}
                      </h3>
                      <p className="font-sans mt-2.5 flex-1 text-[15px] sm:text-[16px] leading-[1.7] font-normal text-[#4A4A43]">
                        {option.preferenceText}
                      </p>

                      <div className="mt-5 pt-3.5 border-t border-[#D8CBB8]/70 flex items-center justify-between font-sans text-[14px] font-medium text-[#46543F]">
                        <span>
                          {isSelected ? '선택된 클래스' : '자세히 보기'}
                        </span>
                        {isSelected ? (
                          <span
                            aria-hidden="true"
                            className="w-5 h-5 rounded-full bg-[#B77962] text-[#FAF9F6] inline-flex items-center justify-center"
                          >
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          </span>
                        ) : (
                          <ArrowRight
                            className="w-4 h-4 text-[#46543F]/75 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          {/* 선택한 클래스 상세 안내 영역 (초기에는 비어 있으며 선택 시에만 표시) */}
          {selectedOption && (
            <div
              aria-live="polite"
              className="mt-10 sm:mt-12 rounded-[10px] border border-[#AFBCA5] bg-[#F5F1E7] p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div
                  className={
                    selectedOption.id === 'simmer'
                      ? 'lg:col-span-6'
                      : 'lg:col-span-5'
                  }
                >
                  {selectedOption.id === 'simmer' ? (
                    <SimmerBeforeAfter />
                  ) : (
                    <BotanicalImage
                      src={selectedOption.imageSrc}
                      alt={selectedOption.imageAlt}
                      className={
                        selectedOption.imageDisplay === 'small-square'
                          ? 'w-[180px] h-[180px] max-w-full rounded-[8px] object-cover border border-[#D8CBB8]'
                          : 'w-full max-h-[440px] rounded-[8px] object-cover border border-[#D8CBB8]/80'
                      }
                    />
                  )}
                </div>

                <div
                  className={
                    selectedOption.id === 'simmer'
                      ? 'lg:col-span-6 text-left'
                      : 'lg:col-span-7 text-left'
                  }
                >
                  <p className="font-sans text-[14px] font-medium text-[#46543F]/85 mb-2.5">
                    <span lang="en" className="font-en text-[15px]">
                      {selectedOption.englishCategory}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{selectedOption.className}</span>
                  </p>

                  <div className="space-y-6">
                    {selectedOption.courses.map((course, courseIndex) => (
                      <article
                        key={course.title}
                        className={
                          courseIndex > 0
                            ? 'pt-5 border-t border-[#D8CBB8]/80'
                            : undefined
                        }
                      >
                        <h3
                          ref={courseIndex === 0 ? resultHeadingRef : undefined}
                          tabIndex={courseIndex === 0 ? -1 : undefined}
                          className="font-serif text-[22px] sm:text-[26px] leading-[1.4] font-semibold text-[#46543F] text-left scroll-mt-24 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#46543F] rounded-sm"
                        >
                          {course.title}
                        </h3>
                        <p className="font-sans mt-3 text-[16px] sm:text-[17px] leading-[1.7] font-normal text-[#4A4A43] text-left">
                          {course.description}
                        </p>
                      </article>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#D8CBB8]">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                      <a
                        href={BOOKING_CONFIG.naverUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-[8px] bg-[#46543F] text-[#F5F1E7] text-[15px] sm:text-[16px] font-medium hover:bg-[#3A4634] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
                      >
                        <span>{BOOKING_CONFIG.buttonLabel}</span>
                        <ExternalLink
                          className="w-4 h-4 ml-2 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                      <p className="font-sans text-[14px] sm:text-[15px] leading-[1.7] text-[#4A4A43]/90 text-left">
                        {BOOKING_CONFIG.guideText}
                      </p>
                    </div>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={onReset}
                        className="font-sans inline-flex items-center min-h-[44px] py-2 text-[15px] font-medium text-[#46543F] underline underline-offset-4 decoration-[#AFBCA5] hover:decoration-[#46543F] cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F] rounded-sm"
                      >
                        {BOOKING_CONFIG.resetButtonLabel}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. 공방 소개 영역 (Oat Ivory #F5F1E7, 매거진 에디토리얼 레이아웃) */}
      <section
        aria-labelledby="home-brand-message-heading"
        className="bg-[#F5F1E7] border-t border-[#D8CBB8]/75"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <BrandGallery items={BRAND_GALLERY_ITEMS} />
            </div>

            <ScrollReveal className="lg:col-span-5 text-left" delayMs={100}>
              <div
                aria-hidden="true"
                className="mb-4 w-10 h-[1.5px] bg-[#B77962]"
              />
              <h2
                id="home-brand-message-heading"
                className="font-serif text-[24px] sm:text-[28px] lg:text-[32px] leading-[1.4] font-semibold text-[#46543F] text-balance"
              >
                {HOME_BRAND_MESSAGE.title}
              </h2>

              <div className="font-sans mt-5 space-y-3 text-[16px] sm:text-[17px] leading-[1.7] font-normal text-[#4A4A43]">
                {HOME_BRAND_MESSAGE.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#studio"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('studio');
                  }}
                  className="font-sans inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[8px] border border-[#AFBCA5] bg-[#FAF9F6] text-[15px] sm:text-[16px] font-medium text-[#46543F] hover:bg-[#DCE3D6] hover:border-[#46543F]/50 transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
                >
                  <span>{NAVIGATION_LABELS.toStudio}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#instructor"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('instructor');
                  }}
                  className="font-sans inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[8px] border border-[#AFBCA5] bg-[#FAF9F6] text-[15px] sm:text-[16px] font-medium text-[#46543F] hover:bg-[#DCE3D6] hover:border-[#46543F]/50 transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
                >
                  <span>{NAVIGATION_LABELS.toInstructor}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. 기관 출강 소개 섹션 (Pale Sage #DCE3D6/60) */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="bg-[#DCE3D6]/60 border-t border-[#D8CBB8]/80 scroll-mt-[76px]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-24">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-8 text-left">
                <p
                  lang="en"
                  className="font-en text-[14px] sm:text-[15px] font-medium tracking-[0.18em] text-[#46543F]/85"
                >
                  {EDUCATION_SECTION.eyebrowEn}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-3 mb-4 w-10 h-[1.5px] bg-[#B77962]"
                />
                <h2
                  id="education-heading"
                  className="font-serif text-[24px] sm:text-[28px] lg:text-[32px] leading-[1.4] font-semibold text-[#46543F] text-balance"
                >
                  {EDUCATION_SECTION.title}
                </h2>
                <p className="font-sans mt-4 text-[16px] sm:text-[17px] leading-[1.7] font-normal text-[#4A4A43] max-w-2xl">
                  {EDUCATION_SECTION.description}
                </p>
              </div>

              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <a
                  href={EDUCATION_SECTION.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-[8px] bg-[#46543F] text-[#F5F1E7] text-[15px] sm:text-[16px] font-medium hover:bg-[#3A4634] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
                >
                  <span>{EDUCATION_SECTION.ctaLabel}</span>
                  <ExternalLink
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
