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

- 반복 작업을 없애거나 단순화할 수 있는지 먼저 확인한다. 남은 작업은 저장소의 기존 명령과 도구 기능을 우선 활용한다.
- 개발자가 문서로 기억해야 하는 반복 절차와 규칙은 설정, 스크립트, 훅, 검증으로 옮겨 문서와 인지 부담을 줄인다. 설정과 스크립트는 별도 설명 없이도 목적과 동작을 이해할 수 있게 작성한다.
- 같은 검증 기준은 저장소 한 곳에서 관리한다. 로컬, 에이전트, Git 훅, CI에서 같은 기준을 적용할 때는 같은 명령을 호출한다.
- 결함을 차단해야 하는 시점을 정한다. 그 전에 같은 위험을 가장 적은 비용으로 발견할 수 있는 검사를 배치한다.
- 실행에 필요한 도구 버전과 입력을 명시한다. 외부 상태에 따라 결과가 달라지는 검사는 실패 원인을 구분할 수 있도록 분리한다.
- 검증과 수정·배포를 분리한다. 각 작업에 필요한 권한과 시크릿만 제공한다.
- 실패하면 원인과 재현 방법을 남긴다. 일시적 장애로 판별했고 반복해도 안전한 작업만 횟수를 제한해 재시도한다.

## Anti-Patterns

- 실행 위치마다 검증 옵션을 복사하면 같은 변경에 다른 판정을 내릴 수 있다.
- 속도를 위해 필수 검사를 차단 시점 이후로 미루면 결함을 발견해도 유입을 막지 못한다.
- 검증 중 의존성이나 잠금 파일을 갱신하면 제출한 변경과 다른 상태를 검사한다.
- 캐시나 개인 전역 설정에만 있는 입력을 사용하면 새 환경에서 결과를 재현할 수 없다.
- 성공할 때까지 재실행하면 간헐적 실패가 정상 결과로 기록된다.

## Boundaries

- 설계 요청에서는 저장소 파일과 외부 설정을 수정하지 않고 요청한 범위에서 멈춘다.
- 구현 요청에서는 브랜치 보호 규칙, 시크릿, 외부 러너·클라우드 권한, 호스트 전역 설정을 직접 변경하지 않고 수동 설정 항목으로 분리한다.
- 정적·부분 검증만으로 통합이나 런타임 동작을 보장한다고 주장하지 않는다. 확인하지 못한 외부 설정·런타임·타 플랫폼 호환성은 미검증으로 표시한다.

## References

설계하거나 변경할 대상의 자료만 읽는다. 여러 대상을 함께 바꾸면 해당 자료를 조합한다. 기존 명령을 호출만 하면 그 명령의 구현 자료는 생략한다.

- [Tasks](references/tasks.md) — 명령 인터페이스를 설계·정리하거나 입출력, 의존 관계, 재실행 동작을 정할 때 읽는다.
- [Git Hooks](references/git-hooks.md) — Git 이벤트별 검사 범위와 파일 처리 방식을 정할 때 읽는다.
- [CI](references/ci.md) — 실행 조건, 작업 배치, 필수 검사 판정이나 권한을 정할 때 읽는다.

자료가 없으면 저장소의 기존 설정과 도구 문서를 확인한다. 필수 검사나 권한에 미치는 영향을 확인할 수 없으면 해당 변경을 보류하고 이유를 알린다.
