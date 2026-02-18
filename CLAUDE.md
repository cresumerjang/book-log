# CLAUDE.md

이 파일은 Claude Code(claude.ai/code)가 이 저장소에서 작업할 때 참고하는 가이드입니다.

## 프로젝트 개요

React 19 + TypeScript 프론트엔드 앱으로 Vite 7 기반. 현재 초기 스캐폴드 상태(기본 Vite 템플릿). 패키지 매니저는 pnpm.

## 명령어

- `pnpm dev` — HMR 개발 서버 실행
- `pnpm build` — 타입 체크(`tsc -b`) 후 Vite 번들링
- `pnpm lint` — 모든 `.ts`/`.tsx` 파일 ESLint 실행
- `pnpm preview` — 프로덕션 빌드 로컬 미리보기

테스트 프레임워크는 아직 설정되지 않음.

## 아키텍처

- **진입점**: `index.html` → `src/main.tsx` → `src/App.tsx`
- **스타일링**: 일반 CSS import (CSS 모듈, Tailwind 미사용)
- **라우팅, 상태 관리, 백엔드/API 레이어**는 아직 미구성

## TypeScript 설정

strict 모드에 추가 검사 활성화:
- `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- `verbatimModuleSyntax: true` — 타입 전용 import는 반드시 `import type` 사용
- `erasableSyntaxOnly: true`
- 타겟: ES2022, JSX: `react-jsx` (React import 불필요)

## 린팅

ESLint v9 flat config 사용:
- `typescript-eslint` 권장 규칙
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-refresh`
