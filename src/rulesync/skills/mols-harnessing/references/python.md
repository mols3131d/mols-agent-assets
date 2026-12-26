# Python Harnessing

- untyped 함수, 동적 type, 외부 stub 완전성, import 해석 설정별로 실제 type 검사 범위를 확인한다.
- type 관계 검사와 annotation 유무 검사의 보장 범위를 구분한다.
- 모듈 의존성은 import graph로, 공개 API 경계·금지 API는 path 또는 해석된 symbol로 판별한다.
- `__all__`과 re-export만으로는 접근을 막지 못한다.
- import·symbol 판정에 alias, 상대 import, re-export, 동적 바인딩의 영향을 반영한다.
- runtime 차단이 필수면 실행 경로에서 유효한 수단으로 계약을 강제한다. type annotation이나 최적화로 제거될 수 있는 `assert`에 의존하지 않는다.
- 동적 코드에서 정적 검사만으로 보장할 수 없는 범위를 구분한다.
- type·import 분석 조건(Python 버전, 모듈 탐색 path, 의존성, stub 환경)을 대상 환경에 맞춘다.
- 배포물 계약 검사 시 source tree와 설치된 배포물의 import 성공 여부를 구분한다.
