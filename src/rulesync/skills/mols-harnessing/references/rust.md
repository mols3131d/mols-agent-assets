# Rust Harnessing

- 컴파일 단계의 구조적 제약으로 type·ownership·가시성을 우선 검토한다.
- 선언 위치와 접근자 모듈의 관계가 가시성을 결정한다. re-export는 다른 접근 경로를 막지 않는다. 모듈 가시성으로 표현할 수 없는 접근 경계는 crate 경계와 비교한다.
- 컴파일러 기본 진단과 lint의 보장을 구분한다.
- lint 수준별 경고·실패·지역 완화 가능성을 반영한다.
- 불필요해진 일부 lint 예외를 드러내려면 lint expectation(`#[expect]`)을 활용한다.
- `unsafe` 사용 제한과 `unsafe` 코드의 soundness 검증 효과를 구분한다.
- workspace 설정이 모든 member에 자동 상속된다고 가정하지 않는다.
- 조건부 컴파일(`cfg`), target, feature, profile별로 검사 코드와 동작이 달라지므로 계약이 지원하는 조합을 검사 범위로 정한다.
- 접근·type 제약은 의도한 호출자 위치에서 compile-pass와 compile-fail로 검증한다.
- 컴파일 성공이나 실행 경로의 undefined behavior 미검출만으로 전체 동작이나 soundness를 단정하지 않는다.
