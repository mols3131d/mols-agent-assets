# Asset Design Playbook

설계 중에는 런타임 Eval 실행과 러너 구축을 금지한다.

## 1. Problem and Ownership

- 호출자, 문제, 범위와 비목표를 정한다.
- 대상 환경의 기능·제약을 확인한다. 범용 자산은 작성 저장소의 도구·경로에 의존하지 않는다.
- 기존 자산의 책임이면 [Transformation](transformation.md)으로 전환한다.

## 2. Behavior Contract

- 파일 구조보다 먼저 사례별 기대 결과와 중단 조건을 정한다.
- 핵심 요구나 런타임 전제가 모호하면 이에 의존하는 결정만 보류한다.
- 자산을 작성하거나 설계안 저장을 요청받으면 [Development Docs](../dev-docs.md)에 따라 계약 문서화 여부를 정한다.

## 3. Responsibility and Structure

- 적용 시점, 독립 호출, 실행 격리 요구가 다를 때만 책임을 나눈다.
- 사례별로 누가 언제 무엇을 읽고 판단하는지 대조한다. 인접 자산과 겹치는 책임과 불필요한 분할을 줄인다.

## 4. Delivery

- 설계만 요청 — 행동 계약, 책임 배분·구조, 분기별 자료, 대안별 장단점과 미결 사항을 보고하고 멈춘다.
- 작성 요청 — 확정한 설계대로 정본을 쓴다. 문장·선택 기준을 다듬으면 [Refinement](refinement.md)를 적용한다.
