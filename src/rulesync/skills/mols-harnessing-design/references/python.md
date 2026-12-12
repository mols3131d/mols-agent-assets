# Python Harnessing Design

- **Type analysis.** 타입 검사 범위는 untyped function, 동적 타입, 외부 stub의 완전성, import 해석에 따라 달라진다. 타입 관계에 대한 검사와 annotation 존재 여부에 대한 검사는 서로 다른 보장을 제공한다.
- **Import and symbol analysis.** 모듈 의존성은 import graph로, 공개 API 경계와 금지 API는 경로 또는 해석된 symbol로 판별할 수 있다. `__all__`과 re-export 자체는 접근 제한이 아니다. alias, 상대 import, re-export 및 동적 바인딩이 판정에 미치는 영향을 고려한다.
- **Runtime enforcement.** 타입 표기는 런타임 제약이 아니며 `assert`는 최적화 실행에서 제거될 수 있다. 실제 차단이 필요한 계약은 해당 실행 경로에서 유지되는 메커니즘을 선택한다. 동적 코드에서 정적 검사로 보장할 수 없는 범위를 구분한다.
- **Environment coverage.** 타입·import 분석은 Python 버전, 모듈 탐색 경로, 의존성 및 stub 환경에 영향을 받는다. 배포물의 계약을 검사할 때는 소스 트리에서의 import 성공과 설치된 배포물에서의 성공을 구분한다.
