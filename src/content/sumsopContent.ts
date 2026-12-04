/**
 * 파이토숨솝 '나에게 맞는 숨솝 클래스' 콘텐츠 관리 파일
 *
 * 문구, 사진 경로(/파일명.webp), 외부 링크 주소를 수정하고 싶을 때는
 * 이 파일만 고치면 화면 전체에 바로 반영됩니다.
 *
 * 실제 사진 파일은 프로젝트 최상단의 public 폴더 안에 아래 이름으로 넣어주세요 (총 10장):
 * - public/oil.webp
 * - public/tea.webp
 * - public/simmer-red-ribbon.webp
 * - public/balm.webp
 * - public/paw.webp
 * - public/workshop.webp
 * - public/instructor.webp
 * - public/gallery-chamomile.webp
 * - public/gallery-herbs.webp
 * - public/gallery-dog.webp
 * - public/simmer-before.webp (시머팟 디자인 시안)
 * - public/simmer-after.webp (시머팟 실제 완성품)
 */

export interface SimmerBeforeAfterConfig {
  instructions: string;
  beforeImageSrc: string;
  beforeImageAlt: string;
  beforeBadgeLabel: string;
  afterImageSrc: string;
  afterImageAlt: string;
  afterBadgeLabel: string;
  handleAriaLabel: string;
  sliderLabel: string;
  errorMessage: string;
  presets: ReadonlyArray<{
    label: string;
    split: number;
  }>;
}

export interface ClassCourseDetail {
  title: string;
  description: string;
}

export interface ClassExperienceOption {
  id: 'oil' | 'tea' | 'simmer' | 'balm' | 'paw';
  /** 카드에 표시할 한글 클래스명 */
  className: string;
  /** 카드에 표시할 영문 카테고리 */
  englishCategory: string;
  /** 목록에 보이는 취향 문장 */
  preferenceText: string;
  /** 목록 카드 사진과 결과 사진이 함께 쓰는 파일 경로 (public 폴더 기준) */
  imageSrc: string;
  /** 결과 사진의 대체 텍스트 (스크린 리더용 설명) */
  imageAlt: string;
  /** 4:3 카드 안에서 피사체가 잘 보이도록 맞추는 object-position 클래스 */
  cardImagePositionClass: string;
  /** 결과 영역 사진 표시 방식: 'small-square' (tea.webp 154x154) | 'natural' (원본 비율) */
  imageDisplay: 'small-square' | 'natural';
  /** 선택 후 결과 영역에 보여줄 수업 목록 */
  courses: ClassCourseDetail[];
}

export interface BrandGalleryItem {
  id: 'chamomile' | 'herbs' | 'dog';
  src: string;
  alt: string;
  /** Tailwind object-position 클래스 (반려견 얼굴 및 허브 피사체가 잘리지 않도록 조정) */
  positionClass: string;
}

export interface IntroSectionBlock {
  heading: string;
  paragraphs: string[];
}

export const SITE_BRAND = {
  brandName: '파이토숨솝',
  brandNameEn: 'PHYTO SUMSOAP',
  brandSubtitleEn: 'BOTANICAL STUDIO',
  pageTitle: '나에게 맞는 숨솝 클래스',
  slogan: '식물을 배우고, 일상을 발견하다.',
  question: '어떤 경험이 가장 끌리세요?',
  locationText: '안양 평촌 보태니컬 공방',
  footerText: '파이토 숨솝',
} as const;

export const HERO_CONTENT = {
  eyebrowEn: 'BOTANICAL CLASS STUDIO',
  slogan: '식물을 배우고, 일상을 발견하다.',
  description:
    '식물과 허브의 가치를 배움과 경험으로 연결하는 안양 평촌의 보태니컬 공방.',
  ctaLabel: '나에게 맞는 클래스 찾기',
  imageSrc: '/workshop.webp',
  imageAlt: '나무 작업대 위의 허브 병과 유리 서버',
} as const;

export const CLASS_SECTION_HEADER = {
  eyebrowEn: 'Find Your Botanical Class',
  title: '나에게 맞는 숨솝 클래스',
  prompt: '어떤 경험이 가장 끌리세요?',
} as const;

export const EDUCATION_SECTION = {
  eyebrowEn: 'BOTANICAL EDUCATION',
  title: '식물로 연결하는 배움의 경험',
  description:
    '학교, 도서관, 기업 및 공공기관을 위한 식물과 허브 기반의 보태니컬 체험 교육 프로그램.',
  ctaLabel: '기관 출강 문의',
  ctaUrl: 'https://blog.naver.com/sum_soap/224441935742',
} as const;

export const BACKGROUND_MUSIC = {
  src: '/assets/aistudio/Vintage_European_Holiday_Workshop_872665c8.mp3',
  /** 배경음악 기본 음량 (0 ~ 100 사이, 처음 재생할 때 은은한 크기) */
  defaultVolumePercent: 20,
  panelTitle: '공방 배경음악',
  labelWhenPlaying: '음악 정지',
  labelWhenPaused: '음악 재생',
  ariaLabelOpenControls: '배경음악 설정 열기',
  ariaLabelCloseControls: '배경음악 설정 닫기',
  volumeAriaLabel: '배경음악 음량 조절',
} as const;

export const BOOKING_CONFIG = {
  naverUrl: 'https://naver.me/FVSvP2CS',
  buttonLabel: '네이버 예약 보기',
  guideText: '네이버 플레이스의 예약 탭에서 일정을 확인해요.',
  resetButtonLabel: '다른 체험도 볼래요',
} as const;

export const NAVIGATION_LABELS = {
  toClasses: '클래스',
  toStudio: '공방 소개',
  toInstructor: '강사 소개',
  toCorporateClass: '기관 출강 문의',
  corporateClassUrl: 'https://blog.naver.com/sum_soap/224441935742',
  toNaverPlace: '네이버 플레이스',
  toKakaoChannel: '카카오톡 채널',
  kakaoChannelUrl: 'https://pf.kakao.com/_amecb/chat',
  toInstagram: '인스타그램',
  instagramUrl: 'https://www.instagram.com/sum_soap?gwpx=YWR4ejVsazN4d3Vp',
  backToHome: '클래스 찾기로 돌아가기',
} as const;

export const DESKTOP_WORKSHOP_IMAGE = {
  src: '/workshop.webp',
  alt: '나무 작업대 위의 허브 병과 유리 서버',
} as const;

/**
 * 공방 소개 영역 사진 3장 (대표 1장: 캐모마일 → 보조 2장: 유칼립투스·레몬그라스, 반려견)
 */
export const BRAND_GALLERY_ITEMS: BrandGalleryItem[] = [
  {
    id: 'chamomile',
    src: '/gallery-chamomile.webp',
    alt: '흰 천을 깐 공방 작업대 위에 펼쳐진 캐모마일 꽃과 줄기',
    positionClass: 'object-center',
  },
  {
    id: 'herbs',
    src: '/gallery-herbs.webp',
    alt: '햇살이 드는 나무 작업대 위의 유칼립투스와 레몬그라스',
    positionClass: 'object-[30%_center]',
  },
  {
    id: 'dog',
    src: '/gallery-dog.webp',
    alt: '공방 작업대 뒤에 앉아 있는 흰색 반려견',
    positionClass: 'object-[center_32%]',
  },
];

/**
 * 공방 소개 섹션 브랜드 메시지
 */
export const HOME_BRAND_MESSAGE = {
  title: '식물을 만나는 작은 시간',
  paragraphs: [
    '허브를 가까이 살펴보고, 향을 느끼고, 직접 손으로 만들어보는 시간.',
    '파이토숨솝에서 발견한 작은 취향이 일상 속 즐거움으로 이어지기를 바랍니다.',
  ],
} as const;

/**
 * 시머팟 선택 결과 화면의 디자인 시안 vs 실제 완성품 비교 이미지/문구
 */
export const SIMMER_BEFORE_AFTER: SimmerBeforeAfterConfig = {
  instructions:
    '가운데 손잡이를 좌우로 움직여 디자인 시안과 실제 완성품을 비교해 보세요.',
  beforeImageSrc: '/simmer-before.webp',
  beforeImageAlt:
    '유리병, 크리스마스 리본, 건조 오렌지와 향신료를 설명한 시머팟 스케치',
  beforeBadgeLabel: '디자인 시안',
  afterImageSrc: '/simmer-after.webp',
  afterImageAlt:
    '빨간 리본을 두른 시머팟 유리병과 곁에 놓인 흰색 냄비의 클로즈업',
  afterBadgeLabel: '실제 완성품',
  handleAriaLabel: '디자인과 실물 비교 조절',
  sliderLabel: '디자인 시안 비율',
  errorMessage: '이미지를 불러오지 못했습니다',
  presets: [
    {label: '디자인 시안만', split: 100},
    {label: '50 : 50 비교', split: 50},
    {label: '실제 완성품만', split: 0},
  ],
};

/**
 * 다섯 가지 클래스 선택 카드 및 결과 안내
 * (카드 사진과 선택 후 결과 사진이 같은 imageSrc를 참조합니다)
 */
export const CLASS_EXPERIENCE_OPTIONS: ClassExperienceOption[] = [
  {
    id: 'oil',
    className: '허브 인퓨전랩',
    englishCategory: 'Herb Infusion Lab',
    preferenceText: '허브가 오일에 천천히 우러나는 과정이 궁금해요.',
    imageSrc: '/oil.webp',
    imageAlt: '거름망을 지나 유리병에 모인 허브오일',
    cardImagePositionClass: 'object-[center_62%]',
    imageDisplay: 'natural',
    courses: [
      {
        title: '[허브 인퓨전 랩 - 식물을 담는 시간] · 원데이',
        description:
          '카렌듈라 꽃잎을 오일에 직접 담그고, 강사가 미리 우려둔 오일을 거르는 과정을 살펴봐요. 직접 담근 카렌듈라 오일과 시연에서 거른 오일 일부를 가져가요. 직접 담근 병은 집에서 4주간 우린 뒤 걸러 완성해요.',
      },
      {
        title: '허브 인퓨전 랩 - 3회 보태니컬 정규과정',
        description: '식물을 담는 방법을 세 차례에 걸쳐 배우는 과정이에요.',
      },
    ],
  },
  {
    id: 'tea',
    className: '한잔의 식물학',
    englishCategory: 'Botanical Tea Blending',
    preferenceText: '여러 허브를 맛보고, 내 입맛에 맞는 차를 찾고 싶어요.',
    imageSrc: '/tea.webp',
    imageAlt: '나무 작업대에 펼친 허브티 블렌딩 재료',
    cardImagePositionClass: 'object-center',
    imageDisplay: 'small-square',
    courses: [
      {
        title: '한 잔의 식물학 - 맞춤 허브티 블렌딩',
        description:
          '여러 허브를 맛보고 향을 비교한 뒤, 마음에 드는 허브를 골라 나만의 차를 배합해요. 완성하는 것은 내 취향을 담은 허브티 블렌드예요.',
      },
    ],
  },
  {
    id: 'simmer',
    className: '보태니컬 시머팟',
    englishCategory: 'Seasonal Simmer Pot',
    preferenceText: '허브와 향신료로 계절의 향을 채우고 싶어요.',
    imageSrc: '/simmer-red-ribbon.webp',
    imageAlt: '크리스마스 리본으로 장식한 시머팟 유리병',
    cardImagePositionClass: 'object-center',
    imageDisplay: 'natural',
    courses: [
      {
        title: '나만의 겨울을 담다 - 크리스마스 향기 시머팟',
        description:
          '오렌지와 시나몬 등 겨울 향 재료를 유리병에 담아요. 집에서 재료를 물과 함께 은근히 끓여 향을 즐기는 시머팟을 가져가요.',
      },
    ],
  },
  {
    id: 'balm',
    className: '허브 보습밤',
    englishCategory: 'Herbal Moisture Balm',
    preferenceText: '매일 손이 갈 보습밤을 내 손으로 만들고 싶어요.',
    imageSrc: '/balm.webp',
    imageAlt: '나무 작업대 위 세 가지 색의 보습밤',
    cardImagePositionClass: 'object-center',
    imageDisplay: 'natural',
    courses: [
      {
        title: '허브 보습밤 만들기 - 나만의 보태니컬 밤',
        description:
          '허브를 우려낸 오일로 일상에서 쓸 보습밤을 만들어요. 직접 만든 보태니컬 밤을 가져가요.',
      },
    ],
  },
  {
    id: 'paw',
    className: '반려견 보습발밤',
    englishCategory: 'Pet Care Paw Balm',
    preferenceText: '산책하고 돌아온 강아지의 발을 돌봐주고 싶어요.',
    imageSrc: '/paw.webp',
    imageAlt: '반려견과 작업대 위에 놓인 발바닥 보습밤',
    cardImagePositionClass: 'object-[center_45%]',
    imageDisplay: 'natural',
    courses: [
      {
        title: '반려견 발바닥 보습밤 만들기 - 강아지 케어 클래스',
        description:
          '반려견의 일상적인 발바닥 보습을 위한 밤을 만들어요. 직접 만든 반려견 발바닥 보습밤을 가져가요.',
      },
    ],
  },
];

export const STUDIO_CONTENT = {
  pageLabel: '공방 소개',
  title: '식물을 배우고, 일상을 발견하다.',
  intro:
    '안양 평촌의 보태니컬 공방 파이토숨솝입니다. 허브를 가까이 살펴보고, 직접 다루며, 일상에서 즐길 수 있는 것을 만드는 수업을 열어요.',
  sections: [
    {
      heading: '반려견을 위한 허브 비누에서 시작했어요',
      paragraphs: [
        '숨솝의 시작은 반려견을 위한 허브 비누였어요. 비누에 담을 재료를 살펴보다 보니, 같은 식물도 꽃과 잎이 다르고, 어떤 재료에 담느냐에 따라 우리가 만나는 모습도 달라진다는 점이 궁금해졌어요. 그 관심은 허브를 공부하고 직접 다뤄보는 시간으로, 그리고 그 경험을 함께 나누는 수업으로 이어졌어요.',
      ],
    },
    {
      heading: '식물을 가까이에서 만나는 시간',
      paragraphs: [
        '공방에서는 허브 잎을 가까이 들여다보고 향을 맡아봐요. 차로 우린 허브를 한 모금 맛보며 내 입맛에 맞는 조합을 찾기도 하고, 카렌듈라를 오일에 담가 시간이 지나며 어떻게 달라지는지 살펴보기도 해요. 계절의 향을 담는 시머팟부터 일상에서 쓰는 보습밤까지, 수업마다 식물을 만나는 방법이 달라요.',
        '직접 블렌딩한 차를 집에서 다시 우리거나, 공방에서 담근 오일을 4주 뒤 내 손으로 걸러보세요. 수업에서 발견한 작은 취향이 집에서도 이어지면 좋겠어요.',
      ],
    },
  ] satisfies IntroSectionBlock[],
};

export const INSTRUCTOR_CONTENT = {
  pageLabel: '강사 소개',
  title: '허브를 함께 살펴보고, 손으로 배워요.',
  intro:
    '안녕하세요. 파이토숨솝에서 수업을 진행하는 국제허벌리스트이자 반려견 비누공예작가입니다. 반려견을 위한 허브 비누를 만들며 쌓아온 경험과 허벌리스트로서 공부한 내용을 바탕으로, 식물을 직접 관찰하고 다뤄보는 수업을 열고 있어요.',
  imageSrc: '/instructor.webp',
  imageAlt: '자료를 들고 수업을 진행하는 강사',
  sections: [
    {
      heading: '제가 수업에서 중요하게 생각하는 것',
      paragraphs: [
        '허브를 처음 만날 때는 향을 맡아보고, 손으로 질감을 느껴보는 것부터 시작해요. 두 가지 허브의 향을 비교해보면 어떤 향에 더 마음이 가는지 알 수 있고, 차를 한 모금씩 맛보면 내가 좋아하는 맛도 조금씩 선명해져요. 그 발견을 바탕으로 재료를 고르고, 직접 섞거나 담아보도록 안내해요.',
      ],
    },
    {
      heading: '집에 돌아가서도 해볼 수 있도록',
      paragraphs: [
        '허브 인퓨전 랩에서는 카렌듈라를 오일에 직접 담가보고, 제가 미리 우려둔 오일을 거르는 과정도 살펴봐요. 수업 날에 담그는 법과 거르는 법을 함께 만나기 때문에, 집에서도 내가 담근 오일을 끝까지 완성해볼 수 있어요.',
        '허브가 처음이어도 괜찮아요. 재료를 하나씩 살펴보고 필요한 과정은 제가 시연할게요. 수업이 끝날 때쯤 ‘나는 이런 향을 좋아하는구나’, ‘이건 집에서도 다시 해볼 수 있겠다’ 하는 발견 하나를 가져가시면 좋겠어요.',
      ],
    },
  ] satisfies IntroSectionBlock[],
};
