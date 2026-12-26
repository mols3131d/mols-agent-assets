---
name: mols-clarify-runtime
description: >-
  Explain a specific run from existing runtime evidence without editing code.
  Trace executed or skipped paths, state changes, failures, retries, fallbacks,
  and async causality. Excludes correctness judgments, fixes, instrumentation,
  and monitoring.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
---

# Mols Clarify Runtime

## Goal

실행 경로, 결과의 원인, 기대 동작이 빠진 이유를 설명한다.

## Boundaries

- 결함 판정·수정이나 진단 개선도 요청받으면 복원 결과와 남은 의문을 해당 작업에 넘긴다.
- 조사 범위·실행 제한을 지킨다. 소스·설정 변경과 계측 추가는 금지한다.

## Playbook

1. 설명할 결과를 정한다. 실행 ID·입력·코드 버전·적용 설정 등으로 대상을 특정한다. 같은 실행임을 확인한 기록만 합친다.
2. 관련 기록(결과·예외, 상태 변화, 산출물, 이력, 로그·트레이스)부터 본다. 해당 버전의 코드·테스트로 후보를 좁힌다. 당시 기록으로 실제 경로를 확인한다.
3. 판단과 입력을 역추적해 원인을 가릴 근거를 찾는다. 답이 충분하면 재실행하지 않는다.
4. 필요하고 허용될 때만 최소 규모의 기존 테스트나 명령으로 재현한다. 외부 호출·공유 상태 변경·비용 등을 통제할 수 없으면 생략한다. 재현 결과는 그 조건의 관찰일 뿐 원래 실행의 누락 근거를 대신하지 못한다.

## Causality

- **분기** — 판정에 쓴 입력·상태·설정이나 기록된 사유로 선택 이유를 확인한다. 기대 작업 누락 시 선행 조건·중단 지점을 본다. 누락·샘플링 여지가 있으면 로그 부재만으로 미실행을 단정하지 않는다.
- **상태** — 요청·수행·반영을 구분한다. 해당 실행의 상태 변화, 커밋·롤백 기록, 산출물로 쓰기 반영 여부를 확인한다.
- **재시도·fallback** — 작업별로 각 전환을 일으킨 시도·결과와 최종 결과를 낸 시도를 추적한다. 중간 실패와 전체 결과를 구분한다.
- **비동기·배치** — 실행 이력이나 메시지·항목별 연결로 발행·소비와 분기·합류를 추적한다. 같은 배치·트레이스나 가까운 시각만으로 인과를 단정하지 않는다. 항목별 결과와 전체 결과를 구분한다.

## Result

관찰과 추론을 구분한다. 민감한 값 없이 근거 기록이나 코드 위치를 제시한다. 원인이 불명확하면 확인 범위와 부족한 근거를 밝히고 멈춘다.
