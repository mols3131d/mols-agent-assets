---
name: mols-ci
description: >-
  Design or implement CI pipelines balancing reliability, feedback speed, and
  cost. Use when planning, creating, or restructuring CI gates, triggers,
  change-impact scoping, permissions, caching, or job layout. Not for debugging
  a single failed run, local-only harnesses, standalone test design, or trivial
  one-off workflow edits.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

## Principles

- 검증 로직과 CI 분리: 브랜치 전략, 품질 기준, 검증 로직의 정본은 저장소 안에 둔다. 로컬·에이전트·CI가 같은 저장소 명령을 호출하고, CI는 기존 명령과 프로바이더를 연결해 플랫폼이 바뀌어도 검증 로직을 유지한다.
- 게이트 비례 배치: 실패의 영향과 복구 비용에 비례해 게이트를 배치한다. 게이트 결정을 바꾸지 않는 작업은 블로킹 경로에서 분리한다.
- 실행 구조와 빠른 실패: 같은 위험을 막는다면 더 가벼운 검증을 우선한다. 독립 검증은 병렬로 실행하고, 산출물 의존·고비용 검증은 빠른 선행 검증 뒤에 순차 배치한다. 짧은 검증은 하나의 job으로 묶는다.
- 결정론과 격리: 실행 조건을 고정해 같은 입력에 같은 결과를 보장한다. 불가피한 비결정적·외부 의존 검증은 블로킹 경로와 격리한다.
- 안전한 범위 축소: 변경 영향에 따라 실행 범위를 좁힌다. 영향이 불확실하면 검증을 건너뛰지 않고 범위를 넓힌다.
- 권한과 책임 분리: 검증 경로와 쓰기·배포·유지보수 경로의 권한·시크릿·실패 의미를 분리한다.

## Anti-Patterns

- 속도·비용을 이유로 필수 검증 기준 약화·사후 이관: 피드백은 빨라져도 결함 유입을 막지 못한다.
- 포크 PR 같은 비신뢰 트리거에 시크릿·쓰기 권한 노출: 외부 코드 실행으로 시크릿 유출과 무단 변경 위험이 생긴다.
- 무조건적 재시도: 비결정적 실패 원인을 숨긴다.
- 무분별한 `continue-on-error`: 실패 신호의 신뢰성을 낮춘다.
- 근거 없는 매트릭스·캐시·커스텀 라우터: 실행 비용과 유지보수 부담을 늘린다.
- 검증 중 의존성·lockfile 수정: 검증과 변경 책임을 섞고 재현성을 깨뜨린다.
- 캐시나 로컬 전역 설정에 의존하는 검증: 캐시 미스나 다른 환경에서 실패한다.

## Boundaries

- 설계 요청에서는 저장소 파일과 외부 CI 설정을 수정하지 않고 요청한 범위에서 멈춘다.
- 구현 요청에서는 브랜치 보호 규칙, 시크릿, 외부 러너·클라우드 권한을 직접 변경하지 않고 수동 설정 항목으로 분리한다.
- 정적·부분 검증만으로 통합이나 런타임 동작을 보장한다고 주장하지 않는다. 확인하지 못한 외부 설정·런타임·타 플랫폼 호환성은 미검증으로 표시한다.
