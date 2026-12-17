# Python Harnessing

- untyped 함수, 동적 type, 외부 stub 완전성, import 해석 설정에 따라 달라지는 type 검사 실제 범위를 확인한다.
- type 관계 검사와 단순 annotation 존재 여부 검사가 제공하는 보장을 구분한다.
- 모듈 의존성은 import graph로, 공개 API 경계와 금지 API는 path 또는 해석된 symbol로 판별한다.
- `__all__`과 re-export 자체는 접근 차단 수단으로 취급하지 않는다.
- import·symbol 판정 시 alias, 상대 import, re-export, 동적 바인딩이 미치는 영향을 반영한다.
- 실제 runtime 차단이 필요한 contract는 type annotation이나 최적화 실행에서 제거될 수 있는 `assert`에 의존하지 않고, 해당 실행 경로에서 유지되는 mechanism으로 강제한다.
- 동적 code에서 정적 검사만으로 보장할 수 없는 범위를 구분한다.
- type·import 분석 조건(Python 버전, 모듈 탐색 path, 의존성, stub 환경)을 대상 환경에 맞춘다.
- 배포물 contract를 검사할 때는 source tree 기준 import 성공과 설치된 배포물 기준 성공을 구분한다.
