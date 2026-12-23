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

실행 경로·결과 원인·기대 동작 누락 이유 설명한다.

## Boundaries

- 결함 판정·수정이나 진단 개선도 요청받으면 복원 결과·남은 의문 해당 작업에 넘긴다.
- 조사 범위·실행 제한 지킨다. 소스·설정 변경하거나 계측 추가하지 않는다.

## Playbook

1. 설명할 결과 정하고 실행 ID·입력·코드 버전·적용 설정 등으로 대상 실행 식별한다. 동일 실행 여부 불분명한 기록 합치지 않는다.
2. 관련 기록(결과·예외, 상태 변화, 산출물, 이력, 로그·트레이스)부터 읽는다. 해당 버전 코드·테스트로 후보 경로 좁히고 당시 기록으로 실제 경로 확인한다.
3. 결과 낳은 판단·입력 역추적해 원인 후보 구별할 근거 찾는다. 답 충분하면 재실행하지 않는다.
4. 재현 필요하고 허용될 때만 최소 규모 기존 테스트나 명령 쓴다. 외부 호출·공유 상태 변경·비용 등 부작용 통제 불가하면 건너뛴다. 재현 결과는 해당 조건의 관찰일 뿐 원래 실행의 누락 근거 대신하지 않는다.

## Causality

- **분기** — 선택 이유는 판정에 쓴 입력·상태·설정이나 기록된 사유로 확인한다. 기대 작업 빠졌다면 선행 조건·중단 지점 살핀다. 누락·샘플링 가능하면 로그 부재만으로 미실행 단정하지 않는다.
- **상태** — 요청·수행·반영 구분한다. 쓰기 반영 여부는 해당 실행의 상태 변화, 커밋·롤백 기록, 산출물로 확인한다.
- **재시도·fallback** — 작업별로 각 전환 촉발한 시도·결과와 최종 결과 낸 시도 추적한다. 중간 실패·전체 결과 구분한다.
- **비동기·배치** — 실행 이력이나 메시지·항목별 연결로 발행·소비와 분기·합류 추적한다. 동일 배치·트레이스 소속이나 시각 근접만으로 인과 단정하지 않는다. 항목별 결과·전체 결과 구분한다.

## Result

관찰·추론 구분해 답하고 근거 기록이나 코드 위치를 민감한 값 없이 제시한다. 원인 불명확하면 확인 범위·부족한 근거 밝히고 멈춘다.
