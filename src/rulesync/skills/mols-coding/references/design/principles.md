# Design Principles

## Responsibilities and Coupling

- 대표적인 호출에서 누가 판단하고 상태를 바꾸며 실패를 처리하는지 추적한다. 호출자마다 같은 내부 상태를 읽어 같은 순서로 갱신한다면 그 전이를 상태 소유자에게 맡긴다.
- 코드가 비슷한 두 규칙 중 하나만 바뀌는 사례를 대입한다. 함께 바뀌어야 하는 업무 규칙은 한곳에 둔다. 코드를 합친 뒤 호출자별 플래그와 예외가 늘면 독립적인 정책을 분리한다.
- 호출 순서가 어긋나면 잘못된 상태가 되는지 확인한다. 항상 함께 수행해야 하는 단계는 한 연산으로 묶고, 중간 상태도 유효하다면 다음 단계에 필요한 값을 결과로 드러낸다.

## Interfaces and Composition

- 소비자가 알아야 하는 입력·결과·오류·부수 효과를 기준으로 인터페이스를 정한다. 구현체 수만으로 인터페이스를 추가하거나 제거하지 않는다. 호출자가 저장 방식이나 초기화 절차까지 알아야 한다면 그 지식을 감출 경계를 검토한다.
- 고정된 동작은 값과 직접 호출로 표현한다. 독립적으로 바뀌는 동작은 함수나 객체로 합성하고, 허용되지 않는 조합은 조립 지점에서 차단한다.
- 추상화 전후에 같은 변경을 대입한다. 내부 분기가 바뀔 때마다 호출자도 수정해야 한다면 호출자가 대신 내리는 결정을 찾는다.
- 두 모듈이 서로를 호출한다면 어떤 판단이나 데이터가 되돌아오는지 확인한다. 필요한 값만 인자로 받거나 호출 순서를 조합자가 맡으면 의존 순환을 없앨 수 있다.

## Specialized References

현재 설계 쟁점에 해당하는 자료를 함께 읽는다.

- [Modeling](modeling.md) — 상태 표현·전이와 파생 값
- [Contracts and Compatibility](contracts.md) — 동작 보존·공개 API·데이터 호환성
- [OOP](oop.md)
- [AOP](aop.md)
- [FP](fp.md) — Functional Core, Imperative Shell · Algebraic Effects
- [DDD](ddd.md) — 도메인 의미·일관성 경계
- [Data-Oriented Design](dod.md) — 데이터 배치·ECS
- [Dataflow](dataflow.md) — 증분 계산·Reactive Programming
- [Concurrency](concurrency.md) — Structured Concurrency · Actor Model
