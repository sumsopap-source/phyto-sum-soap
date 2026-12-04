import type {RefObject} from 'react';
import {ArrowRight, Check, ExternalLink, Instagram} from 'lucide-react';
import {
  BOOKING_CONFIG,
  BRAND_GALLERY_ITEMS,
  CLASS_EXPERIENCE_OPTIONS,
  DESKTOP_WORKSHOP_IMAGE,
  HOME_BRAND_MESSAGE,
  NAVIGATION_LABELS,
  SITE_BRAND,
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
  resultHeadingRef: RefObject<HTMLHeadingElement | null>;
  firstOptionRef: RefObject<HTMLButtonElement | null>;
}

export function ClassFinderMain({
  selectedId,
  onSelect,
  onReset,
  onNavigate,
  resultHeadingRef,
  firstOptionRef,
}: ClassFinderMainProps) {
  const selectedOption =
    CLASS_EXPERIENCE_OPTIONS.find((option) => option.id === selectedId) ?? null;

  return (
    <div>
      <div className="lg:grid lg:grid-cols-12 lg:gap-14 lg:items-start">
        {/* 왼쪽 열: 브랜드명 · 제목 · 슬로건 · 데스크톱 공방 사진 */}
        <header className="lg:col-span-5 lg:sticky lg:top-10 text-left">
          <p className="text-[14px] tracking-[0.04em] text-[#46543F]/85 mb-2.5 font-semibold">
            {SITE_BRAND.brandName}
          </p>
          <h1 className="font-serif text-[28px] sm:text-[34px] lg:text-[36px] leading-[1.35] font-bold text-[#46543F] text-balance">
            {SITE_BRAND.pageTitle}
          </h1>
          <p className="mt-3 text-[15px] sm:text-base leading-[1.6] text-[#46543F]/90">
            {SITE_BRAND.slogan}
          </p>

          {/* 휴대폰에서는 숨기고 데스크톱(lg 이상)에서만 보이는 공방 사진 */}
          <div className="hidden lg:block mt-10">
            <BotanicalImage
              src={DESKTOP_WORKSHOP_IMAGE.src}
              alt={DESKTOP_WORKSHOP_IMAGE.alt}
              wrapperClassName="overflow-hidden border border-[#D8CBB8]"
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* 오른쪽 열: 질문 · 취향 문장 5개 · 선택 결과 */}
        <section
          aria-labelledby="experience-question-heading"
          className="lg:col-span-7 mt-10 lg:mt-0"
        >
          <h2
            id="experience-question-heading"
            className="text-[17px] sm:text-[18px] leading-[1.5] font-semibold text-[#46543F] mb-4 text-left"
          >
            <TypingText
              text={SITE_BRAND.question}
              charIntervalMs={120}
              pauseAfterCompleteMs={2000}
            />
          </h2>

          <div
            role="group"
            aria-labelledby="experience-question-heading"
            className={`border-t border-[#D8CBB8] divide-y divide-[#D8CBB8] ${
              selectedOption ? 'border-b' : ''
            }`}
          >
            {CLASS_EXPERIENCE_OPTIONS.map((option, index) => {
              const isSelected = option.id === selectedId;
              return (
                <button
                  key={option.id}
                  ref={index === 0 ? firstOptionRef : undefined}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelect(option.id)}
                  className={`w-full text-left py-4 px-3 sm:px-4 transition-colors duration-150 flex items-start gap-3.5 min-h-[56px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#46543F] ${
                    isSelected
                      ? 'bg-[#DCE3D6]'
                      : 'bg-transparent hover:bg-[#DCE3D6]/45'
                  }`}
                >
                  <BotanicalImage
                    src={option.imageSrc}
                    alt=""
                    decorative
                    wrapperClassName="w-12 h-12 shrink-0 rounded-md overflow-hidden border border-[#D8CBB8] bg-[#F5F1E7]"
                    className="w-full h-full object-cover"
                  />

                  <span className="flex-1 min-w-0 text-[15px] sm:text-base leading-[1.65] text-[#46543F] text-left pt-0.5">
                    {option.preferenceText}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`shrink-0 mt-1 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#A6533B] text-[#F5F1E7]'
                        : 'border border-[#AFBCA5] bg-transparent'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 선택 결과 영역 (초기에는 비어 있으며 선택 시에만 1개 영역으로 표시) */}
          {selectedOption && (
            <div
              aria-live="polite"
              className="mt-8 p-6 sm:p-8 rounded-lg border border-[#AFBCA5] bg-[#F5F1E7]"
            >
              {selectedOption.id === 'simmer' ? (
                <SimmerBeforeAfter />
              ) : (
                <BotanicalImage
                  src={selectedOption.imageSrc}
                  alt={selectedOption.imageAlt}
                  wrapperClassName="mb-6"
                  className={
                    selectedOption.imageDisplay === 'small-square'
                      ? 'w-[154px] h-[154px] max-w-full rounded-md object-contain border border-[#D8CBB8]'
                      : 'w-auto max-w-full max-h-[380px] h-auto rounded-md object-contain'
                  }
                />
              )}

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
                      className="font-serif text-[20px] sm:text-[22px] leading-[1.45] font-bold text-[#46543F] text-left scroll-mt-6 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#46543F] rounded-sm"
                    >
                      {course.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] sm:text-base leading-[1.75] text-[#46543F] text-left">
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
                    className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-md bg-[#A6533B] text-[#F5F1E7] text-[15px] font-medium hover:bg-[#914630] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
                  >
                    <span>{BOOKING_CONFIG.buttonLabel}</span>
                    <ExternalLink
                      className="w-4 h-4 ml-2 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                  <p className="text-[14px] leading-[1.55] text-[#46543F]/85 text-left">
                    {BOOKING_CONFIG.guideText}
                  </p>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex items-center min-h-[44px] py-2 text-[15px] font-medium text-[#46543F] underline underline-offset-4 decoration-[#AFBCA5] hover:decoration-[#46543F] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F] rounded-sm"
                  >
                    {BOOKING_CONFIG.resetButtonLabel}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* 하단 영역: 실제 공방 사진 갤러리 3장 + 브랜드 메시지 + 소개 및 문의 링크 */}
      <section
        aria-labelledby="home-brand-message-heading"
        className="mt-10 lg:mt-14 pt-10 lg:pt-12 border-t border-[#D8CBB8] bg-[#F5F1E7] text-[#46543F]"
      >
        <BrandGallery items={BRAND_GALLERY_ITEMS} />

        <ScrollReveal delayMs={100}>
          <div className="max-w-2xl text-left">
            <h2
              id="home-brand-message-heading"
              className="font-serif text-[22px] sm:text-[25px] leading-[1.4] font-bold text-[#46543F] text-balance"
            >
              {HOME_BRAND_MESSAGE.title}
            </h2>

            <div className="mt-3.5 space-y-2 text-[15px] sm:text-base leading-[1.8] text-[#46543F]">
              {HOME_BRAND_MESSAGE.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <nav
          aria-label="공방, 강사, 문의 및 인스타그램 안내"
          className="mt-7 flex flex-col gap-2.5"
        >
          <ScrollReveal delayMs={150}>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#studio"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('studio');
                }}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#AFBCA5] bg-[#DCE3D6]/55 text-[14px] sm:text-[15px] font-medium text-[#46543F] hover:bg-[#DCE3D6] hover:border-[#46543F]/60 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
              >
                <span>{NAVIGATION_LABELS.toStudio}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
              </a>
              <a
                href="#instructor"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('instructor');
                }}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#AFBCA5] bg-[#DCE3D6]/55 text-[14px] sm:text-[15px] font-medium text-[#46543F] hover:bg-[#DCE3D6] hover:border-[#46543F]/60 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
              >
                <span>{NAVIGATION_LABELS.toInstructor}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
              </a>
              <a
                href={NAVIGATION_LABELS.corporateClassUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#AFBCA5] bg-[#DCE3D6]/55 text-[14px] sm:text-[15px] font-medium text-[#46543F] hover:bg-[#DCE3D6] hover:border-[#46543F]/60 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
              >
                <span>{NAVIGATION_LABELS.toCorporateClass}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={250}>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={NAVIGATION_LABELS.kakaoChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#AFBCA5] bg-[#DCE3D6]/55 text-[14px] sm:text-[15px] font-medium text-[#46543F] hover:bg-[#DCE3D6] hover:border-[#46543F]/60 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
              >
                <span>{NAVIGATION_LABELS.toKakaoChannel}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
              </a>
              <a
                href={NAVIGATION_LABELS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#AFBCA5] bg-[#DCE3D6]/55 text-[14px] sm:text-[15px] font-medium text-[#46543F] hover:bg-[#DCE3D6] hover:border-[#46543F]/60 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46543F]"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{NAVIGATION_LABELS.toInstagram}</span>
              </a>
            </div>
          </ScrollReveal>
        </nav>
      </section>
    </div>
  );
}
