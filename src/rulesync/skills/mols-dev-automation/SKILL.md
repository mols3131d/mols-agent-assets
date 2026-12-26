---
name: mols-dev-automation
description: >-
  Design or implement repository dev automation across tasks, hooks, and CI
  pipelines. Use when planning, creating, simplifying, or coordinating project
  commands, runner targets, package scripts, Git hooks, CI gates, triggers,
  scoping, permissions, or job layout. Not for debugging a single failed run,
  host environment bootstrap, standalone test design, single-command how-to,
  personal tasks, or trivial one-off edits.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mols Dev Automation

## Principles

- 먼저 반복 작업을 없애거나 줄일 수 있는지 본다. 남은 작업엔 저장소의 기존 명령·도구를 우선 쓴다.
- 문서에 의존하는 반복 절차·규칙은 설정·스크립트·훅·검증으로 옮긴다. 설정·스크립트 자체에 목적과 동작이 드러나게 쓴다.
- 같은 검증 기준은 저장소 한 곳에서 관리한다. 로컬·에이전트·Git 훅·CI에서 같은 기준을 적용할 때는 같은 명령을 쓴다.
- 결함 차단 시점을 정한다. 그 전에 해당 위험을 최소 비용으로 찾을 검사를 둔다.
- 필수 도구 버전과 입력을 명시한다. 실패 원인을 구별하도록 외부 상태에 좌우되는 검사를 분리한다.
- 검증과 수정·배포를 분리한다. 작업별 필수 권한·시크릿만 준다.
- 실패 시 원인과 재현법을 남긴다. 일시적 장애로 확인했고 반복해도 안전할 때만 횟수를 제한해 재시도한다.

## Anti-Patterns

- 실행 위치별 검증 옵션 복사 → 같은 변경에 다른 판정 가능
- 속도를 위해 필수 검사를 차단 시점 뒤로 연기 → 결함 유입 방지 불가
- 검증 중 의존성·잠금 파일 갱신 → 제출본과 다른 상태 검사
- 캐시·개인 전역 설정에만 있는 입력 → 새 환경에서 재현 불가
- 성공까지 재실행 → 간헐적 실패를 정상으로 기록

## Boundaries

- 설계 요청 시 저장소 파일·외부 설정을 바꾸지 않고 요청 범위에서 멈춘다.
- 구현 시 브랜치 보호 규칙, 시크릿, 외부 러너·클라우드 권한, 호스트 전역 설정은 직접 바꾸지 않고 수동 설정으로 남긴다.
- 정적·부분 검증만으로 통합·런타임 동작을 보장하지 않는다. 외부 설정·런타임·타 플랫폼 호환성 중 미검증 항목을 표시한다.

## References

기존 명령만 호출하면 생략한다. 설계·변경 대상별 자료만 읽는다. 여러 대상을 함께 바꾸면 자료를 조합한다.

- [Tasks](references/tasks.md) — 명령 인터페이스 설계·정리, 입출력·의존 관계·재실행 동작
- [Git Hooks](references/git-hooks.md) — Git 이벤트별 검사 범위와 파일 처리 방식
- [CI](references/ci.md) — 실행 조건·작업 배치·필수 검사 판정·권한

자료가 없으면 저장소 설정과 도구 문서를 본다. 필수 검사·권한에 미칠 영향이 불분명하면 해당 변경을 보류하고 이유를 알린다.
