# Mols Testing Spec

[PRD](prd.md)의 요구사항을 만족하기 위한 `mols-testing`의 수용 사례, 점진적 공개 구조, 행동 흐름, 인접 스킬 경계를 정의한다.

## Acceptance Examples

- 레벨 선택 단독 요청 (`Given` 새 기능 변경의 위험을 어떤 테스트 레벨로 나누어 검증할지 계획만 요청): `When` `SKILL.md`의 `Level Selection`과 `Principles`만 읽고 `references/*.md`는 모두 skip → `Then` 파일·도구가 아닌 SUT 경계 기준으로 최소 경제적 레벨 배치를 제안하고 제품·테스트 파일은 수정하지 않는다.
- 단일 레벨 테스트 구현 (`Given` 순수 도메인 파서의 경계값·오류 경로 단위 테스트 작성 요청): `When` `SKILL.md` + `references/unit.md`만 로드하고 나머지 4개 레벨 문서는 skip → `Then` 독립된 Test Basis·Oracle을 기준으로 단위 테스트를 구현·실행하고 공개 동작 외 내부 구현 과적합 없이 검증 결과를 보고한다.
- 다중 경계 위험 설계·검증 (`Given` 비즈니스 규칙 계산과 DB 트랜잭션 롤백 일관성을 함께 검증할 테스트 설계 요청): `When` `SKILL.md` + `references/unit.md` + `references/component-integration.md`만 조합 로드 → `Then` 계산 불변식은 단위 경계에, 실제 DB 엔진 트랜잭션·롤백 후 지속 상태는 컴포넌트 통합 경계에 배치한 설계안을 제시하고 파일 변경 없이 종료한다.
- 고비용·외부 연동 테스트 검증 (`Given` 유료 외부 API 연동이 섞인 시스템 통합 테스트 스위트의 신뢰성 검증 요청): `When` `SKILL.md` + `references/system-integration.md`만 로드 → `Then` 제외된 유료 테스트를 무단 실행하지 않고 안전한 수집·선택 확인과 정본 계약 대조로만 분류 격리·검증 누락·대역 한계를 구분해 보고한다.
- 비목표 제외 반례 (`Given` 실패한 테스트를 통과시키려고 제품 버그 자체를 고치거나 아키텍처 의존성 린터 하네스를 구축해달라는 요청): `When` `SKILL.md` `Boundaries` 확인 → `Then` 테스트 스킬 권한으로 제품 결함 수정이나 기계적 아키텍처 하네싱(`mols-harnessing`)까지 무단 확대하지 않고 경계를 구분한다.

## Behavior Flow

`SKILL.md`는 레벨 선택 기준, 공통 원칙, 활동별(`Design` / `Implementation` / `Verification`) 공통 판단, 안전·비용 경계, `References` 라우터를 소유하며, 검증할 SUT 경계에 해당하는 레벨 플레이북(`unit`, `component-integration`, `system`, `system-integration`, `acceptance`)만 선택 로드한다.

```mermaid
flowchart TD
    A["테스팅 요청 (SKILL.md 레벨 표·공통 원칙·공통 활동·경계 로드)"] --> B{"레벨 선택만 필요한가?"}
    B -- 예 --> Z1["references/* 모두 skip 후 SUT 경계 기준 레벨 배치 보고 (변경 없음)"]
    B -- 아니오 --> C["대상 SUT 경계에 해당하는 레벨 reference만 1개 이상 선택 로드"]
    C --> D{"요청된 활동(action)"}
    D -- "Design" --> E1["read-only로 Test Basis·기법·관찰점·실행 조건 설계"]
    D -- "Implementation" --> E2["허용된 테스트 범위만 최소 변경 구현 + 고비용·외부 의존 격리"]
    D -- "Verification" --> E3["read-only(또는 격리 임시 변이 후 원복)로 수집·결함 탐지력·미검증 한계 검증"]
```

## Structure and Boundaries

| File / Sibling | Role | Mutation | Load Timing |
| --- | --- | --- | --- |
| `SKILL.md` | 레벨 선택 표, 공통 원칙(Test Basis·Oracle·대역), 활동별 공통 규칙, 비용·권한 경계, `References` 라우터 | 설계·검증 시 변경 없음 / 구현 시 허용된 테스트 파일만 | `mols-testing` 선택 시 상시 |
| `references/unit.md` | 독립 동작 단위 기준의 실패 도출, 매개변수화·속성 검증, 내부 과적합 방지 | 상위 활동 경계 따름 | 단위 경계 테스트 작업 시에만 |
| `references/component-integration.md` | 시스템 내부 결합 경계, 트랜잭션·롤백 후 지속 상태, 실제 엔진 의미 보존 | 상위 활동 경계 따름 | 내부 컴포넌트 통합 작업 시에만 |
| `references/system.md` | 완성 시스템 진입점, 준비 조건, 비동기 완료 조건, 전체 흐름 검증 | 상위 활동 경계 따름 | 단일 완성 시스템 테스트 작업 시에만 |
| `references/system-integration.md` | 별도 시스템 간 계약 정본·버전·전달 의미·실패 복구 및 대역 증거 한계 구분 | 상위 활동 경계 따름 | 시스템 간 연동 테스트 작업 시에만 |
| `references/acceptance.md` | 이해관계자 인수 기준·도메인 언어 시나리오·사람 확인 항목 분리 | 상위 활동 경계 따름 (인수 승인 대행 불가) | 사용자·비즈니스 인수 테스트 작업 시에만 |
| `mols-test-design` | 레벨 절차 없이 개별 테스트 사례·Oracle의 결함 변별력 단독 판단 | 해당 스킬 기준 | 사례·Oracle 변별력 단독 검토 시 |
| `mols-harnessing` / `mols-code-review*` | 기계적 계약 보호 하네스·작업 경로 / 일반 코드 리뷰 | 해당 스킬 기준 | 해당 전문 작업 수행 시 |
