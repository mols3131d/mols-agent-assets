# Rust Harnessing

- type·ownership·가시성을 컴파일 단계의 구조적 제약으로 우선 검토한다.
- 가시성은 선언 위치와 접근자의 모듈 관계에 좌우되며 re-export가 다른 접근 경로를 차단하지 않으므로, 모듈 가시성으로 표현할 수 없는 접근 경계는 crate 경계와 비교한다.
- 컴파일러 기본 진단과 lint가 제공하는 보장을 구분한다.
- lint 수준에 따른 경고·실패·지역 완화 가능성을 반영한다.
- 불필요해진 일부 lint 예외를 드러낼 때는 lint expectation(`#[expect]`)을 활용한다.
- `unsafe` 사용 제한과 `unsafe` code의 soundness 검증은 별개의 보호 효과로 구분한다.
- workspace 설정이 모든 member에 자동 상속된다고 가정하지 않는다.
- 조건부 컴파일(`cfg`), target, feature, profile에 따라 검사되는 code와 동작이 달라지므로 지원 contract에 해당하는 조합을 검사 scope로 정한다.
- 접근·type 제약에는 의도한 호출자 위치 기준의 compile-pass 및 compile-fail 검증을 활용한다.
- 컴파일 성공이나 실행된 경로의 undefined behavior 미검출만으로 전체 동작이나 soundness가 보장된 것으로 판정하지 않는다.
