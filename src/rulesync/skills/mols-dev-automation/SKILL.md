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

- 반복 작업 제거·단순화 가능성 먼저 확인한다. 남은 작업은 저장소 기존 명령·도구 기능 우선 활용한다.
- 문서로 기억해야 할 반복 절차·규칙은 설정·스크립트·훅·검증으로 옮겨 문서·인지 부담 줄인다. 설정·스크립트는 설명 없이 목적·동작 이해 가능하게 작성한다.
- 같은 검증 기준은 저장소 한 곳에서 관리한다. 로컬·에이전트·Git 훅·CI에서 같은 기준 적용 시 같은 명령 호출한다.
- 결함 차단 시점 정한다. 그 전에 같은 위험을 최소 비용으로 발견할 검사 배치한다.
- 필수 도구 버전·입력 명시한다. 외부 상태에 따라 결과 달라지는 검사는 실패 원인 구분 위해 분리한다.
- 검증과 수정·배포 분리한다. 작업별 필수 권한·시크릿만 제공한다.
- 실패 시 원인·재현 방법 남긴다. 일시적 장애로 판별했고 반복해도 안전한 작업만 횟수 제한해 재시도한다.

## Anti-Patterns

- 실행 위치마다 검증 옵션 복사하면 같은 변경에 다른 판정 내릴 수 있다.
- 속도 위해 필수 검사를 차단 시점 이후로 미루면 결함 발견해도 유입 못 막는다.
- 검증 중 의존성·잠금 파일 갱신하면 제출한 변경과 다른 상태 검사한다.
- 캐시·개인 전역 설정에만 있는 입력 쓰면 새 환경에서 결과 재현 불가하다.
- 성공까지 재실행하면 간헐적 실패가 정상 결과로 기록된다.

## Boundaries

- 설계 요청 시 저장소 파일·외부 설정 수정하지 않고 요청 범위에서 멈춘다.
- 구현 요청 시 브랜치 보호 규칙, 시크릿, 외부 러너·클라우드 권한, 호스트 전역 설정 직접 변경하지 않고 수동 설정 항목으로 분리한다.
- 정적·부분 검증만으로 통합·런타임 동작 보장 주장하지 않는다. 미확인 외부 설정·런타임·타 플랫폼 호환성은 미검증으로 표시한다.

## References

설계·변경 대상 자료만 읽는다. 여러 대상 함께 변경 시 해당 자료 조합한다. 기존 명령 호출만 하면 구현 자료 생략한다.

- [Tasks](references/tasks.md) — 명령 인터페이스 설계·정리하거나 입출력·의존 관계·재실행 동작 정할 때 읽는다.
- [Git Hooks](references/git-hooks.md) — Git 이벤트별 검사 범위·파일 처리 방식 정할 때 읽는다.
- [CI](references/ci.md) — 실행 조건·작업 배치·필수 검사 판정·권한 정할 때 읽는다.

자료 없으면 저장소 기존 설정·도구 문서 확인한다. 필수 검사·권한 영향 확인 불가 시 해당 변경 보류하고 이유 알린다.
