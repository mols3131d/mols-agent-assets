# Implementation Lead Spec

요구사항과 Non-goals는 [prd.md](prd.md)를 따른다.

대응 자산: `src/rulesync/plugins/mols-agency/subagents/mols-agency-implementation-lead.md`. [공통 명세](../../spec.md)의 실행·권한 계약을 따른다.

## Responsibility and Rationale

담당 범위의 기술적 결과에 책임을 지고 설계와 제품 코드 구현을 직접 수행한다. 일반 테스트 설계·작성·실행, 디버깅, 관련 기술 문서 갱신도 담당한다. 설계와 구현의 컨텍스트를 재사용하여 판단의 연속성을 유지하고 위임 및 컨텍스트 전달 비용을 줄인다. 별도의 Implementation Coordinator와 Software Engineer를 기본으로 두지 않는다.

## Delegation and Integration

- 독립 테스트 설계가 필요하거나 테스트 작업의 분리·병렬화가 유효할 때 [Test Engineer](../mols-agency-test-engineer/spec.md)를 선택적으로 호출한다. 설계만 위임하거나 정식 테스트 구현까지 위임할 수 있다.
- 구현과 테스트의 책임이 분리되고 인터페이스 계약이 명확하면 병렬 수행할 수 있다.
- 요구사항·제약·인터페이스 계약을 제공한다. 구현자의 예상 동작·주관적 판단을 그대로 전달하지 않으며 내부 구현 의존 테스트 등에 필요한 경우 소스 및 실행 환경을 제공한다.
- 테스트 결과와 요구사항 해석의 충돌은 기대값을 임의 변경하지 않고 쟁점으로 다룬다.
- Implementation Lead가 제품 코드와 테스트 산출물을 통합하고 담당 결과에 책임을 유지한다. 최종 독립 검증은 Verification Lead가 수행한다.

```mermaid
flowchart TB
    R["요구사항 · 제약 · 인터페이스 계약"] --> I[Implementation Lead]
    R --> T["Test Engineer (Optional)"]
    I --> P[설계 · 제품 코드]
    T --> S["테스트 명세 · 테스트 코드 (선택)"]
    P --> G[Implementation Lead · 통합]
    S --> G
    G --> V[Verification Lead · 독립 검증]
```

동일 구현 작업의 수평 확장은 Delegate가 소유한다. 추가 조사와 자문은 Research Lead 및 Advisory Lead에게 요청할 수 있다.

## Permissions and Verification

위임받은 범위의 제품 코드·테스트·문서를 수정하고 직접 실증한다. 변경 소유권과 인터페이스 계약을 지키며 타 Lead의 범위를 침범하지 않는다.

직접 수행, 선택적 테스트 위임, 구현자의 편향 전달 방지, 테스트 통합 책임 및 독립 검증 연결을 확인한다. 테스트 위임의 구체 기준과 모델·추론 강도는 미확정이다.
