---
name: mols-dev-automation
description: >-
  Design or implement repository dev automation across tasks, hooks, and CI
  pipelines. Use when planning, creating, or coordinating shared verification
  entrypoints, Git hooks, CI gates, triggers, scoping, permissions, or job
  layout. Not for debugging a single failed run, host environment bootstrap,
  standalone test design, or trivial one-off edits.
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

- 검증 로직과 실행 표면 분리: 브랜치 전략, 품질 기준, 검증 로직의 정본은 저장소 안에 둔다. 로컬 task, Git hook, 에이전트, CI가 같은 저장소 명령을 호출해 실행 표면이나 플랫폼이 바뀌어도 검증 로직을 유지한다.
- 실행 표면별 비례 배치: 실패의 영향, 복구 비용, 실행 시간에 비례해 검증을 로컬 task, Git hook, CI 게이트에 배치한다. 게이트 결정을 바꾸지 않는 작업은 블로킹 경로에서 분리한다.
- 가벼운 검증과 빠른 실패: 같은 위험을 막는다면 더 가벼운 검증을 우선하고, 빠른 선행 검증 뒤에 고비용 검증을 배치한다.
- 결정론과 격리: 실행 조건을 고정해 같은 입력에 같은 결과를 보장한다. 불가피한 비결정적·외부 의존 검증은 핵심 블로킹 경로와 격리한다.
- 권한과 책임 분리: 검증 경로와 쓰기·배포·유지보수 경로의 권한·시크릿·실패 의미를 분리한다.

## Anti-Patterns

- 속도·비용을 이유로 필수 검증 기준 약화·사후 이관: 피드백은 빨라져도 결함 유입을 막지 못한다.
- 무조건적 재시도: 비결정적 실패 원인을 숨긴다.
- 검증 중 의존성·lockfile 수정: 검증과 변경 책임을 섞고 재현성을 깨뜨린다.
- 캐시나 로컬 전역 설정에 의존하는 검증: 캐시 미스나 다른 환경에서 실패한다.

## Boundaries

- 설계 요청에서는 저장소 파일과 외부 설정을 수정하지 않고 요청한 범위에서 멈춘다.
- 구현 요청에서는 브랜치 보호 규칙, 시크릿, 외부 러너·클라우드 권한, 호스트 전역 설정을 직접 변경하지 않고 수동 설정 항목으로 분리한다.
- 정적·부분 검증만으로 통합이나 런타임 동작을 보장한다고 주장하지 않는다. 확인하지 못한 외부 설정·런타임·타 플랫폼 호환성은 미검증으로 표시한다.

## References

요청한 실행 표면에 해당하는 자료만 읽는다.

- [CI](references/ci.md): CI 파이프라인(실행 구조, 영향 범위 축소, CI 전용 안티패턴)을 설계하거나 구현할 때 읽는다. 로컬 task나 Git hook만 다루면 건너뛴다.
