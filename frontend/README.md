# Revle Frontend

여행 계획을 실제 여행으로 만드는 React 프론트엔드

## 기술 스택

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Axios

## 프로젝트 구조

```
src/
├── components/       # 재사용 가능한 UI 컴포넌트
├── pages/           # 화면 페이지
├── hooks/           # 커스텀 Hook
├── services/        # API 호출
├── types/           # TypeScript 타입
├── layouts/         # 레이아웃
├── utils/           # 유틸리티 함수
├── App.tsx
├── index.css
└── main.tsx
```

## 설치

```bash
npm install
```

## 개발 서버 실행

```bash
npm run dev
```

- 브라우저가 자동으로 열립니다: `http://localhost:5173`

## 빌드

```bash
npm run build
```

## 주요 페이지

1. **Home** (`/`) - 메인 페이지: 일정 가져오기 방식 선택
2. **Import** (`/import`) - ChatGPT 일정 붙여넣기
3. **Generate** (`/generate`) - AI로 새 일정 생성
4. **Result** (`/result`) - Day별 지도 및 일정 확인

## 환경변수

`.env.local` 파일에서 설정:

```env
VITE_API_URL=http://localhost:8080/api
```

## API 연동

모든 API 호출은 `src/services/tripService.ts`를 통해 관리됩니다.

- `createTripFromImport(text)` - ChatGPT 일정 변환
- `createTripFromAI(payload)` - AI 일정 생성
- `getTrip(id)` - Trip 조회

## 상태 관리

`src/hooks/useTrip.ts` Hook으로 Trip 상태를 관리합니다:

- `trip` - 현재 여행 계획
- `activeDay` - 현재 선택된 Day
- `completedPlaces` - 완료된 장소
- `saveTrip()` - LocalStorage에 저장
- `loadTrip()` - LocalStorage에서 로드

## 개발 규칙

- 함수형 컴포넌트만 사용
- Props Interface 정의 필수
- 작은 단위로 구현, 구현 후 리팩토링
- Context는 최소화
- 심플한 UI (Apple 느낌)
- 모바일 우선, Responsive 디자인

## Next Steps

1. Backend API 구현 (Spring Boot)
2. Google Maps 통합
3. PDF 생성 기능
4. 공유 기능 (카카오톡, 링크)
5. Travel Mode 페이지 구현

