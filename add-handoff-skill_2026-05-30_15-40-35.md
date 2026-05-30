# 핸드오프 컨텍스트
<!-- handoff: 2026-05-30T15:40:35 -->

## 작업 상태
Claude Code 웹 세션 간 컨텍스트를 전달하기 위한 `/handoff` 스킬을 설계하고 구현했으며, 현재 스킬 동작을 테스트 중이다.

## 완료된 작업
- `/handoff` 스킬 설계 (내보내기/가져오기 두 가지 모드)
- `/root/.claude/skills/handoff/SKILL.md` 파일 생성 (원격 컨테이너)
- 스킬 등록 확인 (시스템 스킬 목록에 `handoff` 노출 확인)
- `/handoff` 실행 테스트 — 가져오기(모드 B), 내보내기(모드 A) 순으로 동작 확인 중

## 주요 결정 사항
- CLAUDE.md 직접 수정 방식 대신 별도 핸드오프 파일 생성 방식 채택: CLAUDE.md 비대화 문제 및 멀티 세션 간섭 방지
- `~/.claude/skills/` 경로 사용: `commands/`가 아닌 skill로 등록해 Claude가 실행하는 방식
- 파일명에 타임스탬프 + 내용 슬러그 포함: `{슬러그}_YYYY-MM-DD_HH-MM-SS.md`
- 단일 `/handoff` 커맨드로 내보내기·가져오기 통합

## 수정된 파일
없음 (스킬 파일은 원격 컨테이너의 `~/.claude/skills/`에 위치, 프로젝트 저장소 외부)

## 다음 세션 할 일
- [ ] 로컬 머신의 `~/.claude/skills/handoff/SKILL.md`에 스킬 파일 복사 (사용자가 직접 수행 필요)
- [ ] 로컬에서 `/handoff` 슬래시 커맨드 노출 확인
- [ ] 핸드오프 파일을 git 커밋해 다음 세션에서 접근 가능한지 검증

## Git 상태
- 브랜치: `claude/session-context-transfer-g0APh`
- 최근 커밋: `af4e649` — Merge pull request #1 from cresumerjang/add-claude-github-actions-1771723697498
- 미푸시 커밋: 없음

## 미해결 질문 / 블로커
- 로컬 머신에서 `~/.claude/skills/` 경로가 실제로 스킬 디렉토리로 인식되는지 확인 필요 (사용자 환경마다 다를 수 있음)
