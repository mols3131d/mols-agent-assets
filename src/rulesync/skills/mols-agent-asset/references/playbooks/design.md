# Asset Design Playbook

설계 중 런타임 Eval 실행하거나 러너 구축하지 마라.

## 1. Problem and Ownership

- 호출자, 해결할 문제, 작업 범위와 비목표 정하라.
- 대상 환경 기능과 제약 확인하라. 범용 자산은 작성 저장소 도구나 경로에 의존하지 않게 하라.
- 기존 자산 책임이면 [Transformation](transformation.md)으로 전환하라.

## 2. Behavior Contract

- 파일 구조 정하기 전 사례별 기대 결과와 중단 조건 정하라.
- 핵심 요구나 런타임 전제 불명확하면 의존하는 결정만 보류하라.
- 자산 작성하거나 설계안 저장 요청받으면 [Development Docs](../dev-docs.md)에 따라 계약 문서화 여부 결정하라.

## 3. Responsibility and Structure

- 적용 시점, 독립 호출, 실행 격리 요구 다를 때만 책임 나눠라.
- 사례별 누가 언제 어떤 정보 읽고 결정하는지 대조하라. 인접 자산과 겹치는 책임이나 실익 없는 분할 줄여라.

## 4. Delivery

- 설계만 요청받으면 행동 계약, 책임 배분과 구조, 분기별 자료, 대안 장단점과 미결 사항 보고하고 멈춰라.
- 작성 요청받으면 확정한 설계 따라 정본 작성하라. 문장이나 선택 기준 다듬을 때 [Refinement](refinement.md) 이어서 적용하라.
