# Rust Harnessing

- **Structural guarantees.** 소유권, lifetime, 타입, 필드·모듈 가시성, crate 경계로 유효하지 않은 상태나 접근을 예방할 수 있는지 먼저 판단한다. re-export만으로 다른 접근 경로가 차단된다고 가정하지 않는다. 필요한 경우 compile-fail 검증으로 금지된 사용을 확인한다.
- **Static enforcement.** 컴파일러와 린터가 판별할 수 있는 계약을 활용한다. 미구현 경로, 사용되지 않은 결과, 금지 API 및 불필요한 의존성 등은 보호할 계약과 관련된 경우 검사한다. restriction 계열 규칙은 정상적인 사용과 충돌할 수 있으므로 개별 규칙의 적용 범위를 확인한다.
- **Failure and numeric contracts.** 패닉, 인덱싱, 산술 오버플로, 손실성 형변환은 계약상 위험한 영역에서 검사한다. 테스트 assertion, 증명된 인덱싱, 의도적인 wrapping·saturation을 구분한다. 오버플로 검출에 따른 패닉은 복구 가능한 오류 전파를 대신하지 않는다.
- **Unsafe boundaries.** 안전한 API로 충분한 영역의 unsafe 사용을 제한하고, 필요한 unsafe와 FFI는 안전성 불변식 및 호출자 계약을 검증 대상으로 삼는다. 린트나 실행된 경로에서의 undefined behavior 검사만으로 soundness가 증명되지는 않는다.
- **Suppression.** 근거 없는 린트 억제와 더 이상 필요하지 않은 예외를 검출할 수 있는지 확인한다. Rust의 lint expectation을 활용할 수 있으며, 정당한 예외와 미검사 영역을 구분한다.
- **Build and compatibility.** Workspace 정책의 실제 멤버 상속 여부와 검사 대상 crate, target, feature, profile을 확인한다. 동시에 활성화할 수 없는 feature를 무조건 합치지 않는다. 필요한 경우 doctest, 공개 API 호환성, 실행 프로파일 간 동작, unsafe 및 동시성에 특화된 검증을 선택한다.

## References

- [Rust Visibility and Privacy](https://doc.rust-lang.org/reference/visibility-and-privacy.html)
- [Clippy Lints](https://rust-lang.github.io/rust-clippy/master/index.html)
- [Cargo Workspaces](https://doc.rust-lang.org/cargo/reference/workspaces.html)
- [Rust Hardening](https://github.com/ytakano/rust_skills/tree/main/skills/rust-hardening)
- [Rust Anything](https://github.com/erkamyaman/rust-anything)
