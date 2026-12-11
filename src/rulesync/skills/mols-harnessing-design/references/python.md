# Python Harnessing

- **Static typing.** 중요한 타입 경계에서 annotation 누락, 불완전한 generic 및 검사되지 않은 동적 타입의 전파를 탐지할 수 있는 검사를 고려한다. 검사기가 untyped function의 본문과 의존성 타입을 어디까지 분석하는지 확인한다. 의도된 `Any`와 `cast`는 허용하며 사용 자체를 결함으로 취급하지 않는다.
- **Suppression.** 광범위하거나 불필요한 검사 억제, 타입 검사 비활성화, 진단을 숨기는 검사 범위 변경을 구분할 수 있는 수단을 선택한다. 프레임워크, 생성 코드, 외부 라이브러리에 필요한 예외는 보존한다.
- **Import boundaries.** `__init__.py`의 re-export와 `__all__`은 공개 API의 의도를 표현할 수 있지만 내부 모듈 접근을 막지는 않는다. 공개 interface, 허용된 의존성, 순환 의존성 등의 계약을 실제 import 관계로 검사한다. 상대·절대 import, alias, 동적 import에 대한 검출 범위를 확인한다.
- **Runtime invariants.** annotation, `TypedDict`, `cast`는 값의 런타임 적합성을 보장하지 않는다. 신뢰 경계에서 검증한 값이나 생성 경로를 제한한 타입으로 불변식을 보호한다. 이미 보장된 내부 불변식을 중복 검사하지 않는다.
- **Execution and packaging.** 검사 환경의 Python 버전, 의존성, import 해석을 지원 실행 환경과 일치시킨다. 패키징 및 공개 API가 계약에 포함되면 설치된 배포물의 import와 실행 경로를 검증한다.

## References

- [Python Typing Specification](https://typing.python.org/en/latest/spec/index.html)
- [Python Modules](https://docs.python.org/3/tutorial/modules.html)
- [Ruff Rules](https://docs.astral.sh/ruff/rules/)
- [ty Rules](https://docs.astral.sh/ty/reference/rules/)
- [Tach Interfaces](https://docs.gauge.sh/usage/interfaces/)
