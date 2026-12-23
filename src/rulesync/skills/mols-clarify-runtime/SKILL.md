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

실행 경로와 결과의 원인, 기대한 동작이 빠진 이유를 설명한다.

## Boundaries

- 결함 판정·수정이나 진단 개선도 요청받으면 복원 결과와 남은 의문을 해당 작업에 넘긴다.
- 조사 범위와 실행 제한을 지킨다. 소스·설정을 바꾸거나 계측을 추가하지 않는다.

## Playbook

1. 설명할 결과를 정하고 실행 ID·입력·코드 버전·적용 설정 등으로 대상 실행을 식별한다. 같은 실행인지 불분명한 기록은 합치지 않는다.
2. 관련 기록(결과·예외, 상태 변화, 산출물, 이력, 로그·트레이스)부터 읽는다. 해당 버전의 코드·테스트로 후보 경로를 좁히고 당시 기록으로 실제 경로를 확인한다.
3. 결과를 낳은 판단과 입력을 역추적해 원인 후보를 구별할 근거를 찾는다. 답이 충분하면 재실행하지 않는다.
4. 재현이 필요하고 허용될 때만 가장 작은 기존 테스트나 명령을 쓴다. 외부 호출·공유 상태 변경·비용 등 부작용을 통제할 수 없으면 건너뛴다. 재현 결과는 그 조건에서의 관찰일 뿐 원래 실행의 누락된 근거를 대신하지 않는다.

## Causality

- **분기** — 선택 이유는 판정에 쓰인 입력·상태·설정이나 기록된 사유로 확인한다. 기대한 작업이 빠졌다면 선행 조건과 중단 지점을 살핀다. 누락·샘플링 가능성이 있으면 로그 부재만으로 미실행을 단정하지 않는다.
- **상태** — 요청·수행·반영을 구분한다. 쓰기 반영 여부는 해당 실행의 상태 변화, 커밋·롤백 기록, 산출물로 확인한다.
- **재시도·fallback** — 작업별로 각 전환을 촉발한 시도와 결과, 최종 결과를 낸 시도를 추적한다. 중간 실패와 전체 결과를 구분한다.
- **비동기·배치** — 실행 이력이나 메시지·항목별 연결로 발행·소비와 분기·합류를 추적한다. 같은 배치·트레이스에 속하거나 시각이 가깝다는 이유만으로 인과를 단정하지 않는다. 항목별 결과와 전체 결과를 구분한다.

## Result

관찰과 추론을 구분해 답하고 근거 기록이나 코드 위치를 민감한 값 없이 제시한다. 원인이 불명확하면 확인 범위와 부족한 근거를 밝히고 멈춘다.
