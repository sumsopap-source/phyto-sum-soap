# 나에게 맞는 숨솝 클래스 (파이토숨솝)

안양 평촌 보태니컬 공방 **파이토숨솝(SumSoap)**의 한국어 클래스 안내 웹앱입니다.
해보고 싶은 경험을 고르면 어울리는 수업과 가져갈 결과물을 보고 네이버 플레이스 예약으로 바로 이동할 수 있습니다.

---

## 1. 로컬 실행 및 빌드 방법

```bash
# 패키지 설치
npm install

# 개발 서버 실행 (http://localhost:3000)
npm run dev

# 배포용 정적 빌드 (dist/ 생성)
npm run build
```

---

## 2. Vercel 정적 배포 기준

- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- 별도 서버, 데이터베이스, API 키, 환경변수 없이 정적 사이트로 배포됩니다.
- 화면 이동은 URL 해시(`#home`, `#studio`, `#instructor`)를 사용하므로 별도의 URL 재작성(`rewrites`) 설정이 필요 없습니다.

---

## 3. 문구 · 외부 링크 · 사진 경로 수정 방법

모든 텍스트, 사진 경로, 외부 링크는 아래 **한 파일**에 모여 있습니다.

- `src/content/sumsopContent.ts`

이 파일에서 다음 항목을 바로 고칠 수 있습니다:
- 브랜드명, 제목, 슬로건, 푸터 문구 (`SITE_BRAND`)
- 취향 문장 5가지 및 클래스 설명 (`CLASS_EXPERIENCE_OPTIONS`)
- 네이버 예약 링크 및 버튼 문구 (`BOOKING_CONFIG`)
- 공방 소개 · 강사 소개 · 기관 출강 문의 · 카카오톡 채널 문의 · 인스타그램 링크 (`NAVIGATION_LABELS`)
- 하단 3열 갤러리 사진 경로 및 표시 순서 (`BRAND_GALLERY_ITEMS`)
- 하단 브랜드 메시지 (`HOME_BRAND_MESSAGE`)
- 공방 소개 페이지 (`STUDIO_CONTENT`), 강사 소개 페이지 (`INSTRUCTOR_CONTENT`)

---

## 4. 클래스 사진 및 하단 갤러리 사진 교체 방법

모든 사진은 프로젝트 최상단 `public/` 폴더에 아래 파일명으로 저장합니다.
같은 이름의 `.webp` 파일로 덮어쓰면 코드 수정 없이 화면에 바로 반영됩니다.

### 클래스 및 소개 사진 (7장)
| 파일명 | 사용 위치 |
|---|---|
| `public/oil.webp` | 허브 인퓨전 랩 (목록 썸네일 및 결과) |
| `public/tea.webp` | 맞춤 허브티 블렌딩 (목록 썸네일 및 결과) |
| `public/simmer-red-ribbon.webp` | 크리스마스 시머팟 (목록 썸네일 및 결과 동일 파일) |
| `public/balm.webp` | 허브 보습밤 만들기 (목록 썸네일 및 결과) |
| `public/paw.webp` | 반려견 발바닥 보습밤 만들기 (목록 썸네일 및 결과) |
| `public/workshop.webp` | 데스크톱 메인 왼쪽 공방 사진 |
| `public/instructor.webp` | 강사 소개 화면(`#instructor`) 전용 |

### 하단 공방 사진 갤러리 (3장)
| 파일명 | 사용 위치 |
|---|---|
| `public/gallery-chamomile.webp` | 하단 갤러리 첫 번째 (캐모마일) |
| `public/gallery-herbs.webp` | 하단 갤러리 두 번째 (유칼립투스와 레몬그라스) |
| `public/gallery-dog.webp` | 하단 갤러리 세 번째 (반려견) |
