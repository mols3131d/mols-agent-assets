---
name: mols-harnessing-implement
description: >-
  Implement an agreed mechanical harness or paved path in the target project.
  Use for architecture constraints, type or schema guards, linters, scripts, generators, runtime controls, and integration with existing verification entry points. Not for redesigning the protected contract.
compatibility: Requires skill mols-harnessing
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Harnessing Implementation

작업에 착수하기 전에 `mols-harnessing`을 로드한다. 이미 로드했다면 재사용한다. 로드할 수 없으면 의존성 누락을 명시한다.

## Goal

결정된 하네싱을 프로젝트의 실제 작업 경로에 최소 변경으로 구현한다.

## Playbook

1. 보호할 계약, 설계된 적용 범위와 강도, 기존 하네스 및 실행 진입점을 확인한다. 구현에 필요한 기술적 선택은 기존 계약을 보존하는 범위에서 결정한다.
2. 네이티브 기능과 기존 검증 로직을 재사용한다. 필요할 때만 커스텀 구현을 추가하고, 같은 제약의 정본을 로컬·CI 등 여러 실행 경로에 중복하지 않는다.
3. 의도한 적용 지점에 연결한다. 변경된 파일만 검사하는 방식이 관계 위반을 놓칠 수 있다면 관련 의존성과 소비자를 분석한다. 새 영역도 기존 범위 규칙에 맞게 적용되는지 확인한다.
4. 위반을 검출하거나 차단하는 경우 계약, 관련 위치와 필요한 수정 방향을 진단으로 제공한다. 올바른 경로를 제공하는 도구라면 결과를 재현할 수 있고 기존 흐름에서 발견·사용하기 쉽게 구성한다.
5. 의도한 효과에 맞는 대표 사례를 검증하고 실제 진입점에서 작동하는지 확인한다. 수행하지 못한 검증을 구분한다.

하네싱을 명목으로 관련 없는 리팩토링이나 새로운 설계 계약을 도입하지 않는다.
