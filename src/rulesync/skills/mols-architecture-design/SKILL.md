---
name: mols-architecture-design
description: >-
  Design new software architecture or define a target architecture for redesign.
  Use for system or subsystem boundaries, ownership, interfaces, dependency and
  data flow decisions, and architectural trade-offs. Not for behavior-preserving
  structural refactoring, code-local cleanup, or standalone reviews.
compatibility: Requires skill mols-architecture-principles
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Architecture Design

설계 작업에 착수하기 전에 `mols-architecture-principles`를 로드한다. 이미 로드한 원칙은 재사용한다. 로드할 수 없으면 의존성 누락을 명시한다.

## Goal

요구사항과 품질 목표를 만족하며 구현·검증으로 이어질 수 있는 구조와 주요 설계 결정을 도출한다.

## Design Strategy

- **Identify drivers:** 기능 요구, 중요한 품질 속성, 불변식, 외부 계약과 기술·운영 제약을 파악한다. 설계를 좌우하는 미확정 요구는 가정과 구분하고 확인이 필요한 결정으로 남긴다. 기존 시스템의 재설계라면 실제 구조와 보존해야 할 제약도 확인한다.
- **Compare viable alternatives:** 실질적으로 다른 대안이 있을 때 현재 구조 유지나 더 단순한 선택을 포함해 비교한다. 대표적인 사용·변경·실패 시나리오에서 품질 목표, 위험, 도입 및 운영 비용을 평가하고 선택 근거를 남긴다.
- **Define structure:** 주요 구성 요소의 책임·소유권·경계·공개 계약과 의존 방향을 결정한다. 중요한 동작의 조합 지점, 제어·데이터 흐름, 상태 전이와 실패 처리를 추적해 설계가 실제 요구와 불변식을 만족하는지 확인한다.
- **Resolve risks:** 설계를 바꿀 수 있는 불확실성에 집중해 기존 코드·계약 분석, 작은 실험 또는 프로토타입 등 적합한 근거를 확보한다. 위험한 결정을 추측으로 확정하거나 실험 결과를 전체 설계의 보증으로 확대하지 않는다.
- **Prepare realization:** 중요한 경계와 계약의 검증 방식, 남은 결정과 제약을 명확히 한다. 기존 시스템에서 전환해야 한다면 호환성·데이터 이행·배포 순서 및 되돌리기 어려운 변경을 고려한다.

각 관점은 실제 설계에 필요한 깊이로 다룬다. 설계를 이해하고 구현할 수 있을 만큼 구조, 결정 근거, 중요한 상충 관계와 검증 방법을 전달한다.

## Boundaries

- 기본적으로 설계 결과를 제공한다. 구현이나 기존 계약 변경은 요청으로 허용된 범위에서만 수행한다.
- 근거 없이 미래 요구를 확정하거나 기존 제약을 완화하지 않는다.
