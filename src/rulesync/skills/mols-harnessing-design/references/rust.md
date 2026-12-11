# Rust Harnessing Design

이미 정해진 계약에 대응하는 메커니즘만 선택한다.

- **Compile-time prevention.** 유효하지 않은 상태·호출·접근을 타입, ownership, 필드·모듈 가시성으로 표현할 수 있으면 컴파일 단계의 구조적 제약을 설계한다. 모듈 가시성만으로 필요한 경계를 표현하기 어렵다면 crate 경계와 비교한다. 의도한 호출자 위치에서 허용된 사용은 컴파일되고 금지된 사용은 해당 제약으로 실패하는지 검증한다.
- **Compiler diagnostics.** 구조적으로 예방하지 못하는 계약은 컴파일러 진단, lint, 의미 분석의 검출 범위를 비교한다. API 제한에는 해석된 symbol을 사용하고, 억제 가능 여부와 lint expectation의 적용 범위를 고려한다. 소스 패턴 검사로 동작 계약 전체를 강제했다고 판단하지 않는다.
- **Unsafe enforcement.** unsafe 금지가 계약이면 컴파일러 제약의 적용 단위와 지역 예외 허용 여부를 선택한다. unsafe 사용이 허용된 경우에는 별도의 안전성 검증을 설계한다. lint 통과와 실행 경로의 undefined behavior 검사는 soundness 보장과 구분한다.
- **Behavioral verification.** 오류 전파, 수치 연산, 동시성 등 정적 분석만으로 판별하기 어려운 계약은 실제 관찰 결과나 불변식을 기준으로 검사한다. 컴파일러가 구분하지 못하는 정상·위반 사례에 대해 실행 검증을 설계한다.
- **Build coverage.** workspace 정책이 각 crate에 실제 적용되는지 확인하고 계약에 해당하는 target, feature, profile 조합을 검사 범위로 정한다. 하나의 빌드 성공을 전체 조합의 검증으로 간주하지 않는다. 공개 API 호환성이 계약이면 해당 API를 사용하는 소비자 관점의 검증을 포함한다.
