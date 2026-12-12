# Rust Harnessing Design

- **Compiler boundaries.** 타입·ownership·가시성은 컴파일 단계의 제약을 제공한다. 가시성은 선언 위치와 접근자의 모듈 관계에 따라 달라지며 re-export가 다른 접근 경로를 차단하지는 않는다. 필요한 접근 경계를 모듈 가시성으로 표현할 수 없다면 crate 경계와 비교한다.
- **Lint enforcement.** 컴파일러 진단과 lint가 제공하는 보장을 구분한다. lint 수준에 따라 경고·실패·지역적 완화 가능성이 달라지며 lint expectation은 불필요해진 일부 예외를 드러낼 수 있다. unsafe 사용의 제한과 unsafe 코드의 soundness 검증은 별개의 보호 효과다.
- **Build coverage.** Workspace 설정이 모든 멤버에 자동 상속된다고 가정하지 않는다. 조건부 컴파일, target, feature, profile에 따라 검사되는 코드와 동작이 달라지므로 지원 계약에 해당하는 조합을 검사 범위로 정한다.
- **Verification.** 접근·타입 제약에는 의도한 호출자 위치에서의 compile-pass 및 compile-fail 검증을 활용할 수 있다. 컴파일 성공이나 실행된 경로의 undefined behavior 검출만으로 전체 동작이나 soundness를 보장할 수 없다.
