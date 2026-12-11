# Rust Harnessing

Rust의 타입·소유권·가시성·crate 경계를 먼저 활용한다. 의도된 계약을 보호할 수 있다면 커스텀 린터보다 네이티브 제약을 우선한다.

## Static Enforcement

- 공개 API는 필요한 범위에만 노출한다. private module, `pub(super)`, `pub(crate)`, 명시적 re-export 또는 crate 경계로 실제 접근 권한을 제한한다.
- Workspace 공통 린트는 `[workspace.lints]`에 두고 멤버별 `[lints] workspace = true` 적용을 확인한다. 단일 crate는 `[lints]`를 사용한다.
- Clippy의 `restriction` 전체를 활성화하지 않는다. 개별 lint의 검출 범위, 정상 사례, 오탐 및 toolchain 지원을 확인한다.
- 린트 억제는 근거와 범위를 확인한다. 불필요해진 `#[expect]`는 `unfulfilled_lint_expectations`로 검출할 수 있다. 근거 필수화만으로 예외의 타당성까지 보장되지는 않는다.
- `disallowed_methods`, `disallowed_types`, `disallowed_macros`와 `clippy.toml`로 명시된 금지 API를 제한할 수 있다.

## Lint Candidates

다음은 프로젝트 계약에 따라 선택할 예시다. 기존 설정과 병합하며 모든 항목을 일괄 도입하지 않는다.

```toml
[workspace.lints.rust]
unused_must_use = "deny"
unsafe_op_in_unsafe_fn = "deny"
unfulfilled_lint_expectations = "deny"

[workspace.lints.clippy]
allow_attributes_without_reason = "deny"
allow_attributes = "warn"
let_underscore_must_use = "deny"
undocumented_unsafe_blocks = "deny"
todo = "deny"
unimplemented = "deny"
dbg_macro = "deny"
```

| Contract | Additional lint or setting |
| --- | --- |
| Safe-only crate | `unsafe_code = "forbid"` |
| Reviewed unsafe exceptions | `unsafe_code = "deny"`, `undocumented_unsafe_blocks` |
| No recoverable failures as panics | `unwrap_used`, `expect_used`, `panic`, `indexing_slicing`, `string_slice` |
| Numeric integrity | `arithmetic_side_effects`, `cast_possible_truncation`, `cast_possible_wrap`, `cast_sign_loss` |
| Project-specific API restrictions | `disallowed_methods`, `disallowed_types`, `disallowed_macros` |

- 엄격한 패닉·산술·형변환 규칙은 필요한 영역에 적용한다. 테스트 assertion, 증명된 인덱싱, 의도된 산술·변환은 허용한다. `clippy.toml`의 test 예외가 integration test, example, benchmark 전체를 포괄한다고 가정하지 않는다.
- `[profile.release]`의 `overflow-checks = true`는 오버플로를 패닉으로 드러내는 런타임 안전망이다. checked arithmetic 또는 오류 전파를 대체하지 않는다.
- 린트는 모든 실패 은폐, 패닉, unsafe soundness 위반을 검출하지 못한다. 문자열 검색이나 사용 횟수 제한을 의미적 검증으로 취급하지 않는다.

## Verification

| Need | Mechanism |
| --- | --- |
| Fast feedback and acceptance | `cargo check`, `cargo fmt --all -- --check`, `cargo clippy`, `cargo test` |
| Unused dependencies and disconnected modules | [cargo-shear](https://github.com/Boshen/cargo-shear) |
| Dependency policies | [cargo-deny](https://github.com/EmbarkStudios/cargo-deny) |
| Test execution | [cargo-nextest](https://nexte.st/) (doctests separately) |
| Feature combinations | [cargo-hack](https://github.com/taiki-e/cargo-hack) |
| Published API compatibility | [cargo-semver-checks](https://github.com/obi1kenobi/cargo-semver-checks) |
| Behavioral invariants | [proptest](https://github.com/proptest-rs/proptest), differential tests |
| Test effectiveness | [cargo-mutants](https://mutants.rs/) |
| Unsafe and concurrent code | [Miri](https://github.com/rust-lang/miri), [Loom](https://github.com/tokio-rs/loom) |
| Input robustness | [cargo-fuzz](https://github.com/rust-fuzz/cargo-fuzz) |

- 기존 실행 진입점을 재사용한다. 빠른 개발 검증과 PR 게이트, 비용이 큰 특화 검증을 분리한다.
- 필요한 workspace member, target, feature, platform, profile을 검증한다. `--all-features`는 함께 활성화할 수 있는 feature에 사용한다. `--locked`는 lockfile을 유지하는 프로젝트에 적용한다.
- `-D warnings`는 경고까지 오류로 승격한다. 관찰용 lint는 의도된 강제 수준을 유지하도록 별도 실행 경로를 고려한다.

## References

- [Clippy Lints](https://rust-lang.github.io/rust-clippy/master/index.html)
- [Clippy Configuration](https://doc.rust-lang.org/stable/clippy/lint_configuration.html)
- [Cargo Workspace Lints](https://doc.rust-lang.org/cargo/reference/workspaces.html#the-lints-table)
- [Rust Hardening](https://github.com/ytakano/rust_skills/tree/main/skills/rust-hardening)
- [Rust Anything](https://github.com/erkamyaman/rust-anything)
