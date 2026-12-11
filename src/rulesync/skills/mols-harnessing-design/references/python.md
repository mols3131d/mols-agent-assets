# Python Harnessing Design

이미 정해진 계약에 대응하는 메커니즘만 선택한다.

- **Type analysis.** 타입 계약은 annotation의 존재가 아니라 실제 타입 관계를 검사하는 방식으로 설계한다. 동적 타입과 미분석 함수·의존성으로 인한 검사 사각지대를 확인하여 검사 범위를 정한다. 의도된 동적 경계까지 제한할 필요는 없다.
- **Import analysis.** 의존성 계약은 모듈 그래프 검사, 공개 API 계약은 import 경로 또는 symbol 단위 검사로 설계한다. `__all__`과 re-export는 접근 제한이 아니다. import 해석에 alias·상대 경로·re-export가 미치는 영향을 고려하고, 동적 import가 관련되면 정적 검사의 한계를 별도로 다룬다.
- **Semantic linting.** 특정 API나 코드 구조를 제한하는 계약은 이름 해석·AST 기반 검사로 표현할 수 있는지 판단한다. 같은 이름의 다른 symbol과 간접 참조를 구분해야 한다면 문자열 검사로 대체하지 않는다.
- **Runtime enforcement.** 값의 유효성이나 실제 접근을 보장하는 계약은 annotation만으로 강제할 수 없다. 검증된 생성 경로 또는 부수 효과 이전의 경계에 검사를 배치하고, 우회 가능한 진입점과 실제 차단 시점을 확인한다.
- **Verification environment.** 배포물이나 entrypoint가 보호 대상이면 소스 트리에서의 성공 대신 격리된 환경에 설치한 배포물을 검사한다. 타입·import 검사의 해석 환경과 지원 런타임이 다르면 그 차이를 설계 범위에 반영한다.
