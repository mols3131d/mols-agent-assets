# Python Harnessing

Python의 타입 표기는 런타임 검증이 아니다. 정적 타입 검사, 패키지 경계, 입력 검증 및 동작 테스트를 보호할 계약에 맞게 조합한다.

## Static Enforcement

- Ruff와 기존 타입 검사기를 재사용한다. 새로 선택할 때는 ty를 고려한다. 실제 지원 Python 버전, import 환경, 검사 대상 및 도구 버전을 일치시킨다.
- Ruff의 `extend-select`로 필요한 규칙을 추가한다. 기존 `select`가 대체한 기본 규칙을 확인한다. `force-exclude = true`는 명시적으로 전달된 파일에도 제외 정책을 적용한다. 자동 수정은 안전한 fix로 제한한다.
- 린트·타입 검사 억제, `Any`, `cast`, 동적 import, 검사 제외 및 baseline 변경으로 진단을 우회하지 않도록 필요한 제약을 선택한다. 예외는 범위와 근거를 명시한다.

## Lint and Type Check Candidates

다음은 계약별 후보이며 전체 규칙의 일괄 적용을 요구하지 않는다. 사용 중인 버전의 기본값과 지원 여부를 확인한다.

| Contract | Mechanism |
| --- | --- |
| Suppression hygiene | Ruff `PGH003`, `PGH004`, `RUF100`, `RUF102`, `RUF103`, `RUF104`; ty `blanket-ignore-comment`, `unused-ignore-comment`, `invalid-ignore-comment` |
| Typed function boundaries | Ruff `ANN`; 필요한 경우 `unfixable = ["ANN"]` |
| Preserve static type checking | Ruff `TID251` + `lint.flake8-tidy-imports.banned-api`로 `typing.no_type_check` 제한 |
| Reduce dynamic type leakage | ty `missing-type-argument`, `unsound-assignment`, `unsound-return`, `unsound-yield` |
| Explicit override contracts | ty `missing-override-decorator` |
| Explicit imports | Ruff `F403`, `F405`; 프로젝트별 금지 API는 `TID251` |

- ty를 단독 타입 검사기로 사용하는 프로젝트는 `[tool.ty.analysis]`의 `respect-type-ignore-comments = false`로 일반 `# type: ignore`를 비활성화할 수 있다. `# ty: ignore[rule]`까지 차단하는 것은 아니다.
- 엄격한 타입 규칙은 필요한 정적 타입 경계에 적용한다. `Any`, `cast`, annotation 개수만으로 타입 안전성을 판단하지 않는다. 외부 라이브러리, 동적 프레임워크, 생성 코드의 정상 사용을 허용한다.

## Architecture and Verification

- `__init__.py`의 명시적 re-export와 `__all__`은 공개 API를 표현하지만 내부 모듈 접근을 차단하지 않는다. 컴포넌트 간 import 경계가 필요하면 [Tach](https://docs.gauge.sh/usage/interfaces/)의 module dependency와 interface 규칙을 사용한다. `tach check`로 허용된 공개 import와 금지된 내부 import를 검증하며, `tach sync`로 기존 경계를 무단 확장하지 않는다. 동적 import는 별도 판단한다.
- 외부 입력의 shape와 도메인 불변식은 실제 런타임 검증으로 보호한다. 정적 annotation, `TypedDict`, `cast`는 검증을 대신하지 않는다.
- 기존 실행 진입점에서 `ruff format --check`, `ruff check`, `ty check`(또는 기존 검사기), 테스트를 수행할 수 있게 한다. 공개 패키지 계약은 필요에 따라 빌드·설치 후 import 테스트로 검증하고, 복잡한 입력 불변식에는 [Hypothesis](https://hypothesis.readthedocs.io/)를 고려한다.

## References

- [Ruff Rules](https://docs.astral.sh/ruff/rules/)
- [Ruff Settings](https://docs.astral.sh/ruff/settings/)
- [ty Rules](https://docs.astral.sh/ty/reference/rules/)
- [ty Configuration](https://docs.astral.sh/ty/reference/configuration/)
- [ty Suppression](https://docs.astral.sh/ty/suppression/)
- [Tach](https://docs.gauge.sh/getting-started/introduction/)
