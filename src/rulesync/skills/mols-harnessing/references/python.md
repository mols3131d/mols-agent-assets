# Python Harnessing

- untyped 함수, 동적 type, 외부 stub 완전성, import 해석 설정별 실제 type 검사 범위 확인한다.
- type 관계 검사와 annotation 존재 검사의 보장 범위 구분한다.
- 모듈 의존성은 import graph로, 공개 API 경계·금지 API는 path 또는 해석된 symbol로 판별한다.
- `__all__`과 re-export 자체를 접근 차단 수단으로 취급하지 않는다.
- import·symbol 판정 시 alias, 상대 import, re-export, 동적 바인딩 영향 반영한다.
- runtime 차단 필수 contract는 type annotation이나 최적화 시 제거 가능한 `assert`에 의존하지 않고 해당 실행 경로에서 유지되는 mechanism으로 강제한다.
- 동적 code에서 정적 검사만으로 보장 불가능한 범위 구분한다.
- type·import 분석 조건(Python 버전, 모듈 탐색 path, 의존성, stub 환경)을 대상 환경에 맞춘다.
- 배포물 contract 검사 시 source tree와 설치된 배포물 각각의 import 성공 여부 구분한다.
